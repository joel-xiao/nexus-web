import { useState } from 'react';
import { Card, Button, Space, message, Upload, Typography } from 'antd';
import { UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import { configServiceInstance } from '../services';
import { formatApiError } from '../utils';

const { Title, Paragraph } = Typography;

export default function Config() {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await configServiceInstance.exportToFile();
      message.success('导出成功');
    } catch (error) {
      message.error(formatApiError(error));
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async (file: File) => {
    setLoading(true);
    try {
      await configServiceInstance.importFromFile(file);
      message.success('导入成功');
      // 刷新页面以更新数据
      window.location.reload();
    } catch (error) {
      message.error(formatApiError(error));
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

