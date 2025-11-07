import { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Space,
  Popconfirm,
  message,
  Card,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { useAppStore } from '../store';
import { nexusApi } from '../api/client';
import type { Prompt, CreatePromptRequest } from '../types';

const { TextArea } = Input;

export default function Prompts() {
  const { prompts, loadingPrompts, fetchPrompts } = useAppStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [previewContent, setPreviewContent] = useState('');
  const [form] = Form.useForm();

  useEffect(() => {
    fetchPrompts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次 

  const handleAdd = () => {
    setEditingPrompt(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: Prompt) => {
    setEditingPrompt(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleDelete = async (name: string) => {
    try {
      await nexusApi.deletePrompt(name);
      message.success('删除成功');
      fetchPrompts();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '删除失败';
      message.error(errorMessage);
    }
  };

  const handlePreview = (record: Prompt) => {
    setPreviewContent(record.content);
    setPreviewVisible(true);
  };

  const handleSubmit = async (values: CreatePromptRequest) => {
    try {
      await nexusApi.reloadPrompt(values);
      message.success(editingPrompt ? '更新成功' : '创建成功');
      setModalVisible(false);
      form.resetFields();
      fetchPrompts();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '操作失败';
      message.error(errorMessage);
    }
  };

  const columns = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '内容预览',
      dataIndex: 'content',
      key: 'content',
      render: (text: string) => (
        <div style={{ maxWidth: 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {text}
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Prompt) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handlePreview(record)}
          >
            预览
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个提示词吗？"
            onConfirm={() => handleDelete(record.name)}
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <h2>提示词管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          创建提示词
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={Array.isArray(prompts) ? prompts : []}
        rowKey="name"
        loading={loadingPrompts}
      />

      <Modal
        title={editingPrompt ? '编辑提示词' : '创建提示词'}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="名称"
            rules={[{ required: true, message: '请输入提示词名称' }]}
          >
            <Input disabled={!!editingPrompt} />
          </Form.Item>
          <Form.Item
            name="content"
            label="内容（支持 Handlebars 语法）"
            rules={[{ required: true, message: '请输入提示词内容' }]}
          >
            <TextArea rows={10} placeholder="例如: 你好，{{name}}！今天天气{{weather}}。" />
          </Form.Item>
          <div style={{ fontSize: 12, color: '#999', marginTop: -8 }}>
            提示：使用 {'{{variable}}'} 语法来定义变量，例如 {'{{name}}'}、{'{{context}}'}
          </div>
        </Form>
      </Modal>

      <Modal
        title="提示词预览"
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={null}
        width={800}
      >
        <Card>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {previewContent}
          </pre>
        </Card>
      </Modal>
    </div>
  );
}

