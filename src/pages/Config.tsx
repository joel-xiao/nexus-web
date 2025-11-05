import { useState } from 'react';
import { Card, Button, Space, message, Upload, Typography } from 'antd';
import { UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import { nexusApi } from '../api/client';
import type { ConfigExport } from '../types';

const { Title, Paragraph } = Typography;

export default function Config() {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const config = await nexusApi.exportConfig();
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nexus-config-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error: any) {
      message.error(error.message || '导出失败');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async (file: File) => {
    setLoading(true);
    try {
      const text = await file.text();
      const config: ConfigExport = JSON.parse(text);
      await nexusApi.importConfig(config);
      message.success('导入成功');
      // 刷新页面以更新数据
      window.location.reload();
    } catch (error: any) {
      message.error(error.message || '导入失败');
    } finally {
      setLoading(false);
    }
  };

  const uploadProps = {
    beforeUpload: (file: File) => {
      handleImport(file);
      return false; // 阻止自动上传
    },
    accept: '.json',
    showUploadList: false,
  };

  return (
    <div>
      <Title level={2}>配置管理</Title>
      <Paragraph>
        您可以导出当前的所有配置（适配器、路由规则、功能标志、提示词），也可以导入配置文件进行恢复。
      </Paragraph>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card title="配置导出">
          <Paragraph>导出当前所有配置到 JSON 文件</Paragraph>
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={handleExport}
            loading={loading}
          >
            导出配置
          </Button>
        </Card>

        <Card title="配置导入">
          <Paragraph>从 JSON 文件导入配置（将覆盖现有配置）</Paragraph>
          <Upload {...uploadProps}>
            <Button
              icon={<UploadOutlined />}
              loading={loading}
            >
              选择文件并导入
            </Button>
          </Upload>
        </Card>
      </Space>
    </div>
  );
}

