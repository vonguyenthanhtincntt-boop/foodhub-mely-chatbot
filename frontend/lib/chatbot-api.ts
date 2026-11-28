
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000';

export interface ChatRequest {
  conversation_id: string;
  message: string;
}

export interface ChatResponse {
  conversation_id: string;
  reply: string;
}

export async function sendMessage(
  request: ChatRequest
): Promise<ChatResponse> {
  if (!API_BASE_URL) {
    throw new Error(
      'Chưa cấu hình NEXT_PUBLIC_API_BASE_URL.'
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/chat`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    }
  );

  if (!response.ok) {
    let errorMessage = 'Không thể gửi tin nhắn đến Mely.';

    try {
      const errorData = await response.json();
      errorMessage =
        errorData.detail || errorMessage;
    } catch {
      // Giữ thông báo lỗi mặc định.
    }

    throw new Error(errorMessage);
  }

  const data: ChatResponse = await response.json();

  return data;
}



export interface HistoryMessage {
  role: string;
  content: string;
}

export interface ConversationHistoryResponse {
  conversation_id: string;
  messages: HistoryMessage[];
  total_messages: number;
}

export async function getConversationHistory(
  conversationId: string
): Promise<ConversationHistoryResponse> {
  if (!API_BASE_URL) {
    throw new Error(
      'Chưa cấu hình NEXT_PUBLIC_API_BASE_URL.'
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/conversations/${encodeURIComponent(
      conversationId
    )}/history`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      'Không thể tải lịch sử hội thoại từ Backend.'
    );
  }

  const data: ConversationHistoryResponse =
    await response.json();

  return data;
}

export async function deleteConversationHistory(
  conversationId: string
): Promise<{ conversation_id: string; message: string }> {
  if (!API_BASE_URL) {
    throw new Error(
      'Chưa cấu hình NEXT_PUBLIC_API_BASE_URL.'
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/conversations/${encodeURIComponent(
      conversationId
    )}`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      'Không thể xóa lịch sử hội thoại từ Backend.'
    );
  }

  const data = await response.json();

  return data;
}

