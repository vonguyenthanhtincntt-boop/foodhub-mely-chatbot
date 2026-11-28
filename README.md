# FoodHub Delivery & Chatbot Mely

Ứng dụng web đặt đồ ăn trực tuyến **FoodHub Delivery** (TP. Quy Nhơn) tích hợp trợ lý ảo AI **Chatbot Mely** hỗ trợ Function Calling (Tool Use) với mô hình ngôn ngữ cục bộ **Qwen 2.5:7b** chạy trên **Ollama**, kết hợp Backend **FastAPI + SQLite** và Frontend **Next.js 16 + React 19 + TypeScript + Tailwind CSS**.

---

## Kiến trúc & Công nghệ

- **Frontend (`frontend/`)**: Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4.
- **Backend (`backend/`)**: FastAPI, Uvicorn, Pydantic, Ollama Python SDK, SQLite (`chat_history.db` tự khởi tạo khi chạy).
- **AI / LLM**: [Ollama](https://ollama.com/) chạy model cục bộ `qwen2.5:7b` với 5 công cụ nghiệp vụ:
  - `get_menu`: Xem danh sách thực đơn (có thể lọc theo danh mục).
  - `search_menu`: Tìm kiếm món ăn theo từ khóa.
  - `get_shipping_fee`: Tra cứu phí giao hàng theo khu vực / phường tại TP. Quy Nhơn.
  - `get_order_status`: Tra cứu trạng thái đơn hàng theo mã đơn (ví dụ `DH001` – `DH010`).
  - `get_order_details`: Tra cứu chi tiết món ăn, khu vực giao và tổng tiền của đơn hàng.

---

## Cấu trúc thư mục

```text
Chatbot_demo/
├── backend/
│   ├── server.py                # FastAPI server & vòng lặp Function Calling với Ollama
│   ├── business_functions.py    # 5 hàm nghiệp vụ tra cứu thực đơn, phí ship, đơn hàng
│   ├── tool_schemas.py          # Khai báo schema Tool cho Qwen 2.5
│   ├── mock_database.py         # Dữ liệu mẫu FoodHub Quy Nhơn
│   ├── conversation_history.py  # Lưu lịch sử hội thoại bằng SQLite (trượt 30 tin nhắn)
│   └── requirements.txt         # Thư viện Python cho Backend
├── frontend/
│   ├── app/                     # Next.js App Router, giao diện FoodHub & widget MelyChat
│   ├── context/                 # Quản lý state ứng dụng (AppContext)
│   ├── data/                    # Dữ liệu giao diện mẫu
│   ├── lib/chatbot-api.ts       # API client gọi Backend FastAPI
│   ├── .env.example             # Mẫu cấu hình biến môi trường Frontend
│   └── README.md                # Tài liệu chi tiết riêng cho phần Frontend
├── run.py                       # Khởi chạy đồng thời Backend + Frontend (đa nền tảng)
├── start_app.bat                # Script khởi chạy nhanh 1-click trên Windows
├── stop_app.bat                 # Script dừng dịch vụ trên cổng 8000 & 3000 (Windows)
├── evaluate_chatbot.py          # Bộ kiểm thử tự động (35 ca đơn + 5 chuỗi đa lượt)
└── benchmark_report.md          # Báo cáo kết quả thực nghiệm đo lường Chatbot Mely
```

---

## Yêu cầu hệ thống

- **Python** 3.10 trở lên
- **Node.js** 20 trở lên (kèm `npm`)
- **Ollama** đã cài đặt và đã tải sẵn model `qwen2.5:7b`:
  ```bash
  ollama pull qwen2.5:7b
  ```

---

## Hướng dẫn cài đặt

### 1. Cài đặt Backend (Python)

Nên tạo môi trường ảo trước khi cài thư viện:

```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r backend/requirements.txt
```

### 2. Cài đặt Frontend (Next.js)

```bash
cd frontend
npm install
```

Tạo tệp biến môi trường từ tệp mẫu (tùy chọn — mặc định fallback về `http://127.0.0.1:8000`):

```bash
# Windows PowerShell / macOS / Linux:
cp .env.example .env.local
```

---

## Cách chạy ứng dụng

Đảm bảo dịch vụ **Ollama** đang chạy (`ollama serve` hoặc mở ứng dụng Ollama).

### Cách 1: Chạy toàn bộ hệ thống bằng 1 lệnh (khuyến nghị)

Tại thư mục gốc dự án:

```bash
python run.py
```

Hoặc trên **Windows**, có thể click đúp vào `start_app.bat` (dùng `stop_app.bat` để dừng).

- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://127.0.0.1:8000` (Swagger Docs: `http://127.0.0.1:8000/docs`)

### Cách 2: Chạy thủ công từng thành phần

**Terminal 1 — Backend:**
```bash
cd backend
uvicorn server:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

---

## Các Endpoint chính của Backend

| Method | Endpoint | Mô tả |
| :--- | :--- | :--- |
| `GET` | `/health` | Kiểm tra trạng thái server và model đang dùng |
| `POST` | `/chat` | Gửi tin nhắn tới Chatbot Mely (`{ conversation_id, message }`) |
| `GET` | `/conversations/{conversation_id}/history` | Lấy lịch sử hội thoại đã lưu trong SQLite |
| `DELETE` | `/conversations/{conversation_id}` | Xóa lịch sử của một phiên hội thoại |

---

## Kiểm thử & Đánh giá Chatbot

Khi Backend và Ollama đang chạy, thực thi bộ kiểm thử tự động:

```bash
python evaluate_chatbot.py
```

Kết quả định lượng sẽ được in ra Terminal và cập nhật vào tệp `benchmark_report.md`.
