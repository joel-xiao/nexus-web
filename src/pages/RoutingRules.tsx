import { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Popconfirm,
  Tag,
  message,
  Card,
  Switch,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useAppStore } from '../store';
import { nexusApi } from '../api/client';
import { getRoutingStrategyLabel } from '../utils';
import type { RoutingRule, CreateRoutingRuleRequest, RoutingRuleModel } from '../types';

const { Option } = Select;

export default function RoutingRules() {
  const { routingRules, loadingRules, fetchRoutingRules, adapters } = useAppStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRule, setEditingRule] = useState<RoutingRule | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchRoutingRules();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次

  const handleAdd = () => {
    setEditingRule(null);
    form.resetFields();
    form.setFieldsValue({
      models: [{ model_name: '', adapter_name: '', weight: 1, enabled: true }],
    });
    setModalVisible(true);
  };

  const handleEdit = (record: RoutingRule) => {
    setEditingRule(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleDelete = async (name: string) => {
    try {
      await nexusApi.deleteRoutingRule(name);
      message.success('删除成功');
      fetchRoutingRules();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '删除失败';
      message.error(errorMessage);
    }
  };

  const handleSubmit = async (values: CreateRoutingRuleRequest) => {
    try {
      if (editingRule) {
        // API 服务层会自动处理 name 字段
        const { name: _unused, ...updateData } = values;
        void _unused;
        await nexusApi.updateRoutingRule(editingRule.name, updateData);
        message.success('更新成功');
      } else {
        await nexusApi.createRoutingRule(values);
        message.success('创建成功');
      }
      setModalVisible(false);
      form.resetFields();
      fetchRoutingRules();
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
      title: '策略',
      dataIndex: 'strategy',
      key: 'strategy',
      render: (strategy: string) => (
        <Tag color="blue">
          {getRoutingStrategyLabel(strategy)}
        </Tag>
      ),
    },
    {
      title: '模型数量',
      dataIndex: 'models',
      key: 'models',
      render: (models: RoutingRuleModel[]) => models.length,
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: number) => priority ?? '-',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: RoutingRule) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个路由规则吗？"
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
        <h2>路由规则管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          创建路由规则
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={Array.isArray(routingRules) ? routingRules : []}
        rowKey="name"
        loading={loadingRules}
      />

      <Modal
        title={editingRule ? '编辑路由规则' : '创建路由规则'}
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
            rules={[{ required: true, message: '请输入规则名称' }]}
          >
            <Input disabled={!!editingRule} />
          </Form.Item>
          <Form.Item
            name="strategy"
            label="路由策略"
            rules={[{ required: true, message: '请选择路由策略' }]}
          >
            <Select>
              <Option value="round_robin">轮询 (Round Robin)</Option>
              <Option value="random">随机 (Random)</Option>
              <Option value="weighted">加权 (Weighted)</Option>
              <Option value="least_connections">最少连接 (Least Connections)</Option>
              <Option value="user_based">基于用户 (User Based)</Option>
              <Option value="hash_based">哈希 (Hash Based)</Option>
            </Select>
          </Form.Item>
          <Form.Item name="priority" label="优先级">
            <InputNumber min={0} placeholder="数字越小优先级越高" />
          </Form.Item>
          <Form.List name="models">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card key={key} size="small" style={{ marginBottom: 8 }}>
                    <Space style={{ width: '100%' }} align="baseline">
                      <Form.Item
                        {...restField}
                        name={[name, 'model_name']}
                        label="模型名称"
                        rules={[{ required: true }]}
                        style={{ flex: 1 }}
                      >
                        <Input placeholder="模型名称" />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'adapter_name']}
                        label="适配器"
                        rules={[{ required: true }]}
                        style={{ flex: 1 }}
                      >
                        <Select placeholder="选择适配器">
                          {adapters.map((adapter) => (
                            <Option key={adapter.name} value={adapter.name}>
                              {adapter.name}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'weight']}
                        label="权重"
                        rules={[{ required: true }]}
                        style={{ width: 100 }}
                      >
                        <InputNumber min={1} />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'enabled']}
                        label="启用"
                        valuePropName="checked"
                        initialValue={true}
                      >
                        <Switch />
                      </Form.Item>
                      <Button onClick={() => remove(name)} danger>
                        删除
                      </Button>
                    </Space>
                  </Card>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  添加模型
                </Button>
              </>
            )}
          </Form.List>
        </Form>
      </Modal>
    </div>
  );
}

