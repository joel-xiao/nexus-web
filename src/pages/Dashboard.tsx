import { useEffect } from 'react';
import { Card, Row, Col, Statistic, Tag, Empty } from 'antd';
import { 
  CheckCircleOutlined, 
  CloseCircleOutlined,
  ApiOutlined,
  BranchesOutlined,
  FlagOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import { useAppStore } from '../store';
import { getAdapterStatusLabel } from '../utils';
import './Dashboard.css';

export default function Dashboard() {
  const { 
    healthStatus, 
    checkHealth, 
    adapters, 
    routingRules, 
    flags, 
    prompts,
    fetchAdapters,
    fetchRoutingRules,
    fetchFlags,
    fetchPrompts,
  } = useAppStore();

  useEffect(() => {
    console.log('Dashboard useEffect 触发');
    checkHealth();
    fetchAdapters();
    fetchRoutingRules();
    fetchFlags();
    fetchPrompts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次

  // 添加调试日志
  console.log('Dashboard 数据:', {
    adapters: adapters.length,
    routingRules: routingRules.length,
    flags: flags.length,
    prompts: prompts.length,
  });

  const enabledAdapters = adapters.filter(a => a.enabled).length;
  const totalRules = routingRules.length;
  const enabledFlags = flags.filter(f => f.status === 'enabled').length;

  const statCards = [
    {
      title: '系统状态',
      value: healthStatus === 'healthy' ? '正常' : '异常',
      icon: healthStatus === 'healthy' ? 
        <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 32 }} /> :
        <CloseCircleOutlined style={{ color: '#ff4d4f', fontSize: 32 }} />,
      color: healthStatus === 'healthy' ? '#52c41a' : '#ff4d4f',
      gradient: healthStatus === 'healthy' 
        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: '适配器',
      value: adapters.length,
      suffix: enabledAdapters > 0 ? `启用` : '',
      icon: <ApiOutlined style={{ fontSize: 32 }} />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: '路由规则',
      value: totalRules,
      icon: <BranchesOutlined style={{ fontSize: 32 }} />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: '功能标志',
      value: flags.length,
      suffix: enabledFlags > 0 ? `${enabledFlags} 启用` : '',
      icon: <FlagOutlined style={{ fontSize: 32 }} />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">系统概览</h1>
        <p className="dashboard-subtitle">实时监控和管理您的 LLM 网关系统</p>
      </div>

      <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
        {statCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="stat-card" style={{ background: card.gradient }}>
              <div className="stat-content">
                <div className="stat-icon">{card.icon}</div>
                <div className="stat-info">
                  <Statistic
                    title={<span className="stat-title">{card.title}</span>}
                    value={card.value}
                    suffix={card.suffix}
                    valueStyle={{ 
                      color: '#fff',
                      fontSize: 28,
                      fontWeight: 700,
                    }}
                  />
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card 
            className="list-card"
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ApiOutlined style={{ color: '#1890ff' }} />
                <span>适配器列表</span>
              </div>
            }
          >
            {adapters.length === 0 ? (
              <Empty description="暂无适配器" />
            ) : (
              <div className="adapter-list">
                {adapters.map((adapter) => (
                  <div key={adapter.name} className="adapter-item">
                    <div className="adapter-info">
                      <div className="adapter-name">{adapter.name}</div>
                      {adapter.model && (
                        <div className="adapter-model">{adapter.model}</div>
                      )}
                    </div>
                    <Tag 
                      color={adapter.enabled ? 'success' : 'error'}
                      style={{ borderRadius: 12 }}
                    >
                      {adapter.enabled ? '✓ ' : '✗ '}{getAdapterStatusLabel(adapter.enabled)}
                    </Tag>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="list-card"
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <RocketOutlined style={{ color: '#1890ff' }} />
                <span>提示词模板</span>
              </div>
            }
          >
            {prompts.length === 0 ? (
              <Empty description="暂无提示词" />
            ) : (
              <div className="prompt-list">
                {prompts.map((prompt) => (
                  <div key={prompt.name} className="prompt-item">
                    <div className="prompt-name">{prompt.name}</div>
                    <div className="prompt-content">
                      {prompt.content.substring(0, 80)}
                      {prompt.content.length > 80 && '...'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}

