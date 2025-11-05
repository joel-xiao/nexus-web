import { Layout as AntLayout, Menu, theme, Badge } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  MessageOutlined,
  ApiOutlined,
  BranchesOutlined,
  FlagOutlined,
  FileTextOutlined,
  SettingOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { useEffect } from 'react';
import { useAppStore } from '../store';
import './Layout.css';

const { Header, Content, Sider } = AntLayout;

const menuItems = [
  {
    key: '/',
    icon: <DashboardOutlined />,
    label: '仪表盘',
  },
  {
    key: '/chat',
    icon: <MessageOutlined />,
    label: '聊天界面',
  },
  {
    key: '/adapters',
    icon: <ApiOutlined />,
    label: '适配器管理',
  },
  {
    key: '/routing',
    icon: <BranchesOutlined />,
    label: '路由规则',
  },
  {
    key: '/flags',
    icon: <FlagOutlined />,
    label: '功能标志',
  },
  {
    key: '/prompts',
    icon: <FileTextOutlined />,
    label: '提示词管理',
  },
  {
    key: '/config',
    icon: <SettingOutlined />,
    label: '配置管理',
  },
];

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { checkHealth, healthStatus } = useAppStore();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // 每30秒检查一次
    return () => clearInterval(interval);
  }, [checkHealth]);

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <AntLayout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Sider 
        width={240} 
        theme="light"
        style={{
          boxShadow: '2px 0 8px rgba(0,0,0,0.06)',
          background: '#fff',
        }}
      >
        <div className="logo-container">
          <div className="logo-icon">
            <ThunderboltOutlined style={{ fontSize: 24, color: '#1890ff' }} />
          </div>
          <div className="logo-text">
            <div className="logo-title">Nexus</div>
            <div className="logo-subtitle">多模型 LLM 网关</div>
          </div>
        </div>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{
            border: 'none',
            background: 'transparent',
          }}
        />
      </Sider>
      <AntLayout>
        <Header 
          style={{ 
            padding: '0 32px', 
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            zIndex: 10,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 600, color: '#262626' }}>
            {menuItems.find(item => item.key === location.pathname)?.label || '仪表盘'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Badge 
              status={healthStatus === 'healthy' ? 'success' : 'error'} 
              text={healthStatus === 'healthy' ? '系统正常' : '系统异常'}
              style={{ color: '#8c8c8c' }}
            />
          </div>
        </Header>
        <Content 
          style={{ 
            margin: '24px', 
            padding: 0,
            minHeight: 'calc(100vh - 112px)',
          }}
        >
          <div style={{ 
            background: colorBgContainer, 
            borderRadius: borderRadiusLG,
            padding: 24,
            minHeight: '100%',
          }}>
            <Outlet />
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  );
}

