'use client';

import React from 'react';

export interface ChatMessageData {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatMessageProps {
  message: ChatMessageData;
}

/**
 * Xử lý định dạng Markdown nội dòng (Inline):
 * - In đậm: **từ cần in đậm**
 * - In nghiêng: *từ in nghiêng*
 * - Khối mã code ngắn: `mã`
 * - Đường dẫn: [tiêu đề](url)
 */
function renderFormattedInline(text: string, isUser: boolean): React.ReactNode {
  const regex = /(\*\*[^*]+?\*\*|\*[^*]+?\*|`[^`]+?`|\[[^\]]+?\]\([^)]+?\))/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (!part) return null;

    // 1. In đậm: **text**
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong
          key={index}
          style={{
            fontWeight: 700,
            color: isUser ? '#ffffff' : '#111827',
          }}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }

    // 2. In nghiêng: *text*
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <em
          key={index}
          style={{
            fontStyle: 'italic',
            color: isUser ? '#fef3c7' : '#374151',
          }}
        >
          {part.slice(1, -1)}
        </em>
      );
    }

    // 3. Khối code: `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={index}
          style={{
            backgroundColor: isUser ? 'rgba(255, 255, 255, 0.25)' : '#f3f4f6',
            color: isUser ? '#ffffff' : '#b91c1c',
            padding: '2px 5px',
            borderRadius: '4px',
            fontSize: '12px',
            fontFamily: 'monospace',
            fontWeight: 600,
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // 4. Link: [label](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: isUser ? '#ffffff' : '#ee4d2d',
            textDecoration: 'underline',
            fontWeight: 500,
          }}
        >
          {linkMatch[1]}
        </a>
      );
    }

    return part;
  });
}

/**
 * Phân tích và hiển thị nội dung Markdown cấp độ dòng:
 * Hỗ trợ: Danh sách đầu dòng (-), danh sách con lùi dòng, danh sách đánh số (1.), tiêu đề (#), và đoạn văn.
 */
function renderMarkdownContent(content: string, isUser: boolean): React.ReactNode {
  if (!content) return null;

  const lines = content.split('\n');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      {lines.map((line, index) => {
        const bulletMatch = line.match(/^(\s*)[-*•]\s+(.*)$/);
        const numMatch = line.match(/^(\s*)(\d+)\.\s+(.*)$/);
        const headerMatch = line.match(/^(\s*)(#{1,3})\s+(.*)$/);

        // 1. Tiêu đề: #, ##, ###
        if (headerMatch) {
          const level = headerMatch[2].length;
          const fontSize = level === 1 ? '15px' : level === 2 ? '14px' : '13.5px';
          return (
            <div
              key={index}
              style={{
                fontSize,
                fontWeight: 700,
                color: isUser ? '#ffffff' : '#111827',
                marginTop: index === 0 ? '0px' : '6px',
                marginBottom: '2px',
              }}
            >
              {renderFormattedInline(headerMatch[3], isUser)}
            </div>
          );
        }

        // 2. Danh sách đầu dòng: - item hoặc   - sub-item
        if (bulletMatch) {
          const isSub = bulletMatch[1].length >= 2;
          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '6px',
                marginLeft: isSub ? '16px' : '2px',
                marginTop: '1px',
                marginBottom: '1px',
              }}
            >
              <span
                style={{
                  color: isUser ? '#ffffff' : isSub ? '#9ca3af' : '#ee4d2d',
                  fontSize: isSub ? '10px' : '12px',
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                {isSub ? '◦' : '•'}
              </span>
              <div style={{ flex: 1, lineHeight: 1.5 }}>
                {renderFormattedInline(bulletMatch[2], isUser)}
              </div>
            </div>
          );
        }

        // 3. Danh sách đánh số: 1. item
        if (numMatch) {
          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '6px',
                marginLeft: '2px',
                marginTop: '1px',
                marginBottom: '1px',
              }}
            >
              <span
                style={{
                  color: isUser ? '#ffffff' : '#ee4d2d',
                  fontSize: '12px',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {numMatch[2]}.
              </span>
              <div style={{ flex: 1, lineHeight: 1.5 }}>
                {renderFormattedInline(numMatch[3], isUser)}
              </div>
            </div>
          );
        }

        // 4. Dòng trống (ngắt đoạn)
        if (!line.trim()) {
          return <div key={index} style={{ height: '6px' }} />;
        }

        // 5. Dòng văn bản bình thường
        return (
          <div key={index} style={{ lineHeight: 1.5 }}>
            {renderFormattedInline(line, isUser)}
          </div>
        );
      })}
    </div>
  );
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        alignItems: 'flex-start',
        marginBottom: '12px',
      }}
    >
      {/* Avatar của Chatbot */}
      {!isUser && (
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: '#fee2e2',
            color: '#ee4d2d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            flexShrink: 0,
            marginRight: '8px',
            marginTop: '2px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          }}
          title="Trợ lý Mely"
        >
          🍲
        </div>
      )}

      {/* Bong bóng tin nhắn */}
      <div
        style={{
          maxWidth: '82%',
          padding: '10px 14px',
          borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
          backgroundColor: isUser ? '#ee4d2d' : '#ffffff',
          color: isUser ? '#ffffff' : '#1f2937',
          fontSize: '13.5px',
          lineHeight: 1.5,
          overflowWrap: 'anywhere',
          border: isUser ? 'none' : '1px solid #e5e7eb',
          boxShadow: isUser
            ? '0 2px 8px rgba(238, 77, 45, 0.25)'
            : '0 2px 6px rgba(0, 0, 0, 0.04)',
        }}
      >
        {renderMarkdownContent(message.content, isUser)}
      </div>
    </div>
  );
}
