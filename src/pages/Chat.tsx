import { useState, useEffect, useRef } from 'react';
import { Input, Button, Avatar, Select, Space, Spin, message, Badge } from 'antd';
import { SendOutlined, UserOutlined, RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { useInvoke } from '../hooks/useInvoke';
import { useAppStore } from '../store';
import './Chat.css';

const { TextArea } = Input;

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  adapter?: string;
  timestamp: Date;
}

export default function Chat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedAdapter, setSelectedAdapter] = useState<string | undefined>();
  const [userId, setUserId] = useState<string>('');
  const { invoke, loading, error } = useInvoke();
  const { adapters, fetchAdapters } = useAppStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchAdapters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在组件挂载时执行一次

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    const result = await invoke({
      input: userMessage.content,
      adapter: selectedAdapter,
      user_id: userId || undefined,
    });

    if (result) {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.result,
        adapter: result.adapter_used,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }
  };

  const enabledAdapters = adapters.filter(a => a.enabled);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-left">
          <ThunderboltOutlined style={{ fontSize: 20, color: '#1890ff', marginRight: 8 }} />
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>AI 聊天助手</h2>
        </div>
        <Space>
          <Select
            style={{ width: 200 }}
            placeholder="选择适配器（可选）"
            allowClear
            value={selectedAdapter}
            onChange={setSelectedAdapter}
          >
            {enabledAdapters.map((adapter) => (
              <Select.Option key={adapter.name} value={adapter.name}>
                {adapter.name} {adapter.model && `(${adapter.model})`}
              </Select.Option>
            ))}
          </Select>
          <Input
            placeholder="用户ID（可选）"
            style={{ width: 150 }}
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </Space>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <RobotOutlined style={{ fontSize: 64, color: '#d9d9d9', marginBottom: 16 }} />
            <p style={{ color: '#8c8c8c', fontSize: 16 }}>开始对话吧！输入消息与 AI 助手交流</p>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-item ${msg.role === 'user' ? 'message-user' : 'message-assistant'}`}
              >
                <div className="message-avatar">
                  <Avatar
                    size={40}
                    icon={msg.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
                    style={{
                      backgroundColor: msg.role === 'user' 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                        : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    }}
                  >
                    {msg.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
                  </Avatar>
                </div>
                <div className="message-content">
                  <div className="message-header">
                    <span className="message-role">{msg.role === 'user' ? '您' : 'AI 助手'}</span>
                    {msg.adapter && (
                      <Badge 
                        count={msg.adapter} 
                        style={{ backgroundColor: '#1890ff', marginLeft: 8 }}
                      />
                    )}
                  </div>
                  <div className="message-text">{msg.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="message-item message-assistant">
                <div className="message-avatar">
                  <Avatar size={40} icon={<RobotOutlined />} />
                </div>
                <div className="message-content">
                  <Spin size="small" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          <TextArea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPressEnter={(e) => {
              if (e.shiftKey) return;
              e.preventDefault();
              handleSend();
            }}
            placeholder="输入消息... (Shift+Enter 换行，Enter 发送)"
            autoSize={{ minRows: 2, maxRows: 6 }}
            className="chat-textarea"
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSend}
            loading={loading}
            disabled={!input.trim()}
            className="chat-send-button"
            size="large"
          >
            发送
          </Button>
        </div>
      </div>
    </div>
  );
}

