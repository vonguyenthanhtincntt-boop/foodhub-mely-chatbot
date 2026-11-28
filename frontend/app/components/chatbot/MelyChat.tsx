'use client';

import React, { useEffect, useState, useRef } from 'react';
import ChatMessage, { ChatMessageData } from './ChatMessage';
import {
  sendMessage,
  getConversationHistory,
  deleteConversationHistory,
} from '@/lib/chatbot-api';

interface QuickChip {
  id: string;
  label: string;
  query: string;
}

const QUICK_CHIPS: QuickChip[] = [
  { id: 'menu', label: '📋 Xem thực đơn', query: 'Xem thực đơn quán có những món gì?' },
  { id: 'com', label: '🍚 Tìm món Cơm', query: 'Quán có những món cơm nào?' },
  { id: 'ship', label: '🛵 Phí ship Khu vực A', query: 'Phí ship đến Khu vực A là bao nhiêu?' },
  { id: 'order', label: '📦 Kiểm tra đơn DH001', query: 'Tra cứu trạng thái đơn hàng DH001' },
  { id: 'detail', label: '🧾 Chi tiết đơn DH001', query: 'Chi tiết đơn hàng DH001 gồm những gì?' },
];

export default function MelyChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [isClearing, setIsClearing] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessageData[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Xin chào! 👋 Tôi là Mely, trợ lý ảo của FoodHub. Tôi có thể giúp gì cho bạn?',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Tự động cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Khởi tạo conversation_id và nạp lịch sử từ Backend
  useEffect(() => {
    let isMounted = true;

    const initializeConversation = async () => {
      let savedId = localStorage.getItem('mely_conversation_id');

      if (!savedId) {
        savedId = `session_${crypto.randomUUID()}`;
        localStorage.setItem('mely_conversation_id', savedId);
      }

      if (!isMounted) return;

      setConversationId(savedId);
      setIsHistoryLoading(true);

      try {
        const historyResponse = await getConversationHistory(savedId);

        if (!isMounted) return;

        const restoredMessages: ChatMessageData[] = historyResponse.messages
          .filter(
            (message) =>
              (message.role === 'user' || message.role === 'assistant') &&
              typeof message.content === 'string' &&
              message.content.trim() !== ''
          )
          .map((message, index) => ({
            id: `history-${savedId}-${index}`,
            role: message.role as 'user' | 'assistant',
            content: message.content,
          }));

        if (restoredMessages.length > 0) {
          setMessages(restoredMessages);
        }
      } catch (error) {
        console.error('Không thể tải lịch sử hội thoại:', error);
      } finally {
        if (isMounted) {
          setIsHistoryLoading(false);
        }
      }
    };

    initializeConversation();

    return () => {
      isMounted = false;
    };
  }, []);

  // Hàm cốt lõi gửi câu hỏi tới AI
  const sendQuery = async (queryText: string) => {
    const content = queryText.trim();

    if (!content || isLoading || isHistoryLoading || isClearing || !conversationId) {
      return;
    }

    const userMessage: ChatMessageData = {
      id: `user-${crypto.randomUUID()}`,
      role: 'user',
      content,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendMessage({
        conversation_id: conversationId,
        message: content,
      });

      const assistantMessage: ChatMessageData = {
        id: `assistant-${crypto.randomUUID()}`,
        role: 'assistant',
        content: response.reply || 'Mely chưa có phản hồi cho câu hỏi này.',
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Đã xảy ra lỗi khi kết nối với Mely.';

      const assistantMessage: ChatMessageData = {
        id: `error-${crypto.randomUUID()}`,
        role: 'assistant',
        content: `⚠️ ${errorMessage}`,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit từ form input
  const handleSendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendQuery(input);
  };

  // Xóa toàn bộ lịch sử trò chuyện & bắt đầu phiên mới
  const handleClearHistory = async () => {
    if (!conversationId || isClearing || isLoading) return;

    const confirmed = window.confirm(
      'Bạn có chắc muốn xóa lịch sử trò chuyện này và bắt đầu phiên mới không?'
    );
    if (!confirmed) return;

    setIsClearing(true);

    try {
      await deleteConversationHistory(conversationId);
    } catch (error) {
      console.warn('Lỗi khi xóa lịch sử trên backend, tiếp tục khởi tạo phiên mới:', error);
    } finally {
      // Khởi tạo session ID mới
      const newSessionId = `session_${crypto.randomUUID()}`;
      localStorage.setItem('mely_conversation_id', newSessionId);
      setConversationId(newSessionId);

      // Reset tin nhắn về câu chào mặc định
      setMessages([
        {
          id: `welcome-${Date.now()}`,
          role: 'assistant',
          content: 'Xin chào! 👋 Tôi là Mely, trợ lý ảo của FoodHub. Tôi có thể giúp gì cho bạn?',
        },
      ]);
      setIsClearing(false);
    }
  };

  return (
    <>
      {/* Nút tròn mở Chatbot */}
      <button
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? 'Đóng Chatbot Mely' : 'Mở Chatbot Mely'}
        style={{
          position: 'fixed',
          right: '24px',
          bottom: '24px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: 'none',
          backgroundColor: '#ee4d2d',
          color: '#ffffff',
          fontSize: '26px',
          cursor: 'pointer',
          boxShadow: '0 4px 14px rgba(238, 77, 45, 0.4)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Cửa sổ hội thoại Chatbot */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '96px',
            width: '370px',
            maxWidth: 'calc(100vw - 32px)',
            height: '530px',
            maxHeight: 'calc(100vh - 120px)',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.18)',
            overflow: 'hidden',
            zIndex: 999,
            border: '1px solid #f0f0f0',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '14px 16px',
              backgroundColor: '#ee4d2d',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>Mely - Trợ lý FoodHub</span>
                <span
                  style={{
                    fontSize: '10px',
                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                    padding: '2px 6px',
                    borderRadius: '10px',
                    fontWeight: 500,
                  }}
                >
                  AI Agent
                </span>
              </div>

              <div style={{ fontSize: '12px', marginTop: '3px', opacity: 0.9 }}>
                {isClearing
                  ? 'Đang xóa lịch sử...'
                  : isHistoryLoading
                  ? 'Đang tải lịch sử hội thoại...'
                  : isLoading
                  ? 'Mely đang xử lý yêu cầu...'
                  : 'Luôn sẵn sàng hỗ trợ bạn'}
              </div>
            </div>

            {/* Nút Xóa / Làm mới lịch sử cuộc trò chuyện */}
            <button
              onClick={handleClearHistory}
              disabled={isClearing || isLoading || isHistoryLoading}
              title="Xóa lịch sử và bắt đầu hội thoại mới"
              aria-label="Xóa lịch sử trò chuyện"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '8px',
                color: '#ffffff',
                padding: '6px 10px',
                fontSize: '12px',
                cursor: isClearing || isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'background 0.2s',
                fontWeight: 600,
              }}
              onMouseEnter={(e) => {
                if (!isClearing && !isLoading) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.35)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <span>🗑️</span>
              <span>Làm mới</span>
            </button>
          </div>

          {/* Khung nội dung tin nhắn */}
          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              backgroundColor: '#fafafa',
            }}
          >
            {isHistoryLoading && (
              <div
                style={{
                  color: '#888888',
                  fontSize: '13px',
                  marginBottom: '12px',
                  fontStyle: 'italic',
                }}
              >
                Đang khôi phục cuộc trò chuyện...
              </div>
            )}

            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {isLoading && (
              <div
                style={{
                  color: '#ee4d2d',
                  fontSize: '13px',
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 500,
                }}
              >
                <span>⚡ Mely đang suy nghĩ...</span>
              </div>
            )}

            {/* Điểm neo để tự động cuộn xuống cuối */}
            <div ref={messagesEndRef} />
          </div>

          {/* Thanh Gợi Ý Nhanh (Quick Chips) */}
          <div
            style={{
              padding: '8px 12px',
              backgroundColor: '#ffffff',
              borderTop: '1px solid #f0f0f0',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              scrollbarWidth: 'none',
            }}
          >
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => sendQuery(chip.query)}
                disabled={isLoading || isHistoryLoading || isClearing || !conversationId}
                style={{
                  padding: '5px 11px',
                  fontSize: '12px',
                  borderRadius: '16px',
                  border: '1px solid #e5e7eb',
                  backgroundColor: '#f9fafb',
                  color: '#374151',
                  cursor: isLoading || isHistoryLoading ? 'not-allowed' : 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
                  flexShrink: 0,
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  if (!isLoading && !isHistoryLoading) {
                    e.currentTarget.style.backgroundColor = '#fff1ee';
                    e.currentTarget.style.borderColor = '#ee4d2d';
                    e.currentTarget.style.color = '#ee4d2d';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.color = '#374151';
                }}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Ô nhập tin nhắn */}
          <form
            onSubmit={handleSendMessage}
            style={{
              display: 'flex',
              gap: '8px',
              padding: '12px',
              borderTop: '1px solid #eeeeee',
              backgroundColor: '#ffffff',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={
                conversationId
                  ? 'Nhập tin nhắn hoặc chọn gợi ý...'
                  : 'Đang khởi tạo hội thoại...'
              }
              disabled={
                !conversationId ||
                isLoading ||
                isHistoryLoading ||
                isClearing
              }
              style={{
                flex: 1,
                minWidth: 0,
                padding: '10px 14px',
                border: '1px solid #dddddd',
                borderRadius: '20px',
                outline: 'none',
                fontSize: '14px',
                backgroundColor: '#ffffff',
              }}
            />

            <button
              type="submit"
              disabled={
                !input.trim() ||
                isLoading ||
                isHistoryLoading ||
                isClearing ||
                !conversationId
              }
              style={{
                padding: '0 18px',
                border: 'none',
                borderRadius: '20px',
                backgroundColor:
                  input.trim() && !isLoading ? '#ee4d2d' : '#cccccc',
                color: '#ffffff',
                cursor:
                  input.trim() && !isLoading ? 'pointer' : 'not-allowed',
                fontWeight: 600,
                fontSize: '14px',
                transition: 'background-color 0.2s',
              }}
            >
              {isLoading ? '...' : 'Gửi'}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
