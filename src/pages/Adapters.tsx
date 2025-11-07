import { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Switch,
  Space,
  Popconfirm,
  Tag,
  message,
  Descriptions,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, DollarOutlined } from '@ant-design/icons';
import { useAppStore } from '../store';
import { nexusApi } from '../api/client';
import { getAdapterStatusLabel, getAdapterStatusColor } from '../utils';
import type { AdapterConfig, AdapterBilling } from '../types';

export default function Adapters() {
  const { adapters, loadingAdapters, fetchAdapters } = useAppStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [billingModalVisible, setBillingModalVisible] = useState(false);
  const [editingAdapter, setEditingAdapter] = useState<AdapterConfig | null>(null);
  const [billingData, setBillingData] = useState<AdapterBilling>({});
  const [form] = Form.useForm();

  useEffect(() => {
    fetchAdapters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次

  const handleAdd = () => {
    setEditingAdapter(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: AdapterConfig) => {
    setEditingAdapter(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleDelete = async (name: string) => {
    try {
      await nexusApi.deleteAdapter(name);
      message.success('删除成功');
      fetchAdapters();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '删除失败';
      message.error(errorMessage);
    }
  };

  const handleViewBilling = async (name: string) => {
    try {
      const billing = await nexusApi.getAdapterBilling(name);
      setBillingData(billing);
      setBillingModalVisible(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '获取计费信息失败';
      message.error(errorMessage);
    }
  };

  const handleSubmit = async (values: AdapterConfig) => {
    try {
      await nexusApi.reloadAdapter(values);
      message.success(editingAdapter ? '更新成功' : '添加成功');
      setModalVisible(false);
      form.resetFields();
      fetchAdapters();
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
      title: '模型',
      dataIndex: 'model',
      key: 'model',
      render: (text: string) => text || '-',
    },
    {
      title: 'Base URL',
      dataIndex: 'base_url',
      key: 'base_url',
      render: (text: string) => text || '-',
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      key: 'enabled',
      render: (enabled: boolean) => (
        <Tag color={getAdapterStatusColor(enabled)}>
          {getAdapterStatusLabel(enabled)}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: AdapterConfig) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            icon={<DollarOutlined />}
            onClick={() => handleViewBilling(record.name)}
          >
            计费
          </Button>
          <Popconfirm
            title="确定要删除这个适配器吗？"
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
        <h2>适配器管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加适配器
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={Array.isArray(adapters) ? adapters : []}
        rowKey="name"
        loading={loadingAdapters}
      />

      <Modal
        title={editingAdapter ? '编辑适配器' : '添加适配器'}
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
            rules={[{ required: true, message: '请输入适配器名称' }]}
          >
            <Input disabled={!!editingAdapter} />
          </Form.Item>
          <Form.Item name="api_key" label="API Key">
            <Input.Password placeholder="输入 API Key" />
          </Form.Item>
          <Form.Item name="model" label="模型">
            <Input placeholder="例如: gpt-4" />
          </Form.Item>
          <Form.Item name="base_url" label="Base URL">
            <Input placeholder="例如: https://api.openai.com/v1" />
          </Form.Item>
          <Form.Item
            name="enabled"
            label="启用状态"
            valuePropName="checked"
            initialValue={true}
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="计费统计"
        open={billingModalVisible}
        onCancel={() => setBillingModalVisible(false)}
        footer={null}
      >
        <Descriptions column={1}>
          <Descriptions.Item label="总 Token 数">
            {billingData.total_tokens?.toLocaleString() || 0}
          </Descriptions.Item>
          <Descriptions.Item label="总成本">
            ${billingData.total_cost?.toFixed(4) || '0.0000'}
          </Descriptions.Item>
          <Descriptions.Item label="请求次数">
            {billingData.requests?.toLocaleString() || 0}
          </Descriptions.Item>
        </Descriptions>
      </Modal>
    </div>
  );
}

