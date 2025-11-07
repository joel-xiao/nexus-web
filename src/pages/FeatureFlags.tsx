import { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Space,
  Popconfirm,
  Tag,
  message,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useAppStore } from '../store';
import { nexusApi } from '../api/client';
import { getFeatureFlagStatusLabel, getFeatureFlagStatusColor } from '../utils';
import type { FeatureFlag, CreateFeatureFlagRequest } from '../types';

const { Option } = Select;
const { TextArea } = Input;

export default function FeatureFlags() {
  const { flags, loadingFlags, fetchFlags } = useAppStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingFlag, setEditingFlag] = useState<FeatureFlag | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchFlags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次

  const handleAdd = () => {
    setEditingFlag(null);
    form.resetFields();
    form.setFieldsValue({ status: 'disabled', percentage: 0 });
    setModalVisible(true);
  };

  const handleEdit = (record: FeatureFlag) => {
    setEditingFlag(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleDelete = async (name: string) => {
    try {
      await nexusApi.deleteFlag(name);
      message.success('删除成功');
      fetchFlags();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '删除失败';
      message.error(errorMessage);
    }
  };

  const handleSubmit = async (values: CreateFeatureFlagRequest) => {
    try {
      if (editingFlag) {
        // API 服务层会自动处理 name 字段
        const { name: _unused, ...updateData } = values;
        void _unused;
        await nexusApi.updateFlag(editingFlag.name, updateData);
        message.success('更新成功');
      } else {
        await nexusApi.createFlag(values);
        message.success('创建成功');
      }
      setModalVisible(false);
      form.resetFields();
      fetchFlags();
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
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: FeatureFlag) => {
        const label = status === 'gradual' && record.percentage !== undefined
          ? `${getFeatureFlagStatusLabel(status)} (${record.percentage}%)`
          : getFeatureFlagStatusLabel(status);
        return (
          <Tag color={getFeatureFlagStatusColor(status)}>
            {label}
          </Tag>
        );
      },
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      render: (text: string) => text || '-',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: FeatureFlag) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个功能标志吗？"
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
        <h2>功能标志管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          创建功能标志
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={Array.isArray(flags) ? flags : []}
        rowKey="name"
        loading={loadingFlags}
      />

      <Modal
        title={editingFlag ? '编辑功能标志' : '创建功能标志'}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="名称"
            rules={[{ required: true, message: '请输入功能标志名称' }]}
          >
            <Input disabled={!!editingFlag} />
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select>
              <Option value="enabled">启用</Option>
              <Option value="disabled">禁用</Option>
              <Option value="gradual">渐进式发布</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="percentage"
            label="百分比（仅用于渐进式发布）"
            dependencies={['status']}
          >
            {({ getFieldValue }) => {
              const status = getFieldValue('status');
              return status === 'gradual' ? (
                <InputNumber min={0} max={100} style={{ width: '100%' }} />
              ) : null;
            }}
          </Form.Item>
          <Form.Item name="description" label="描述">
            <TextArea rows={3} placeholder="功能标志的描述信息" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

