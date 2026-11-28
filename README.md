# Mely AI Chatbot — Trợ lý ảo đặt đồ ăn với Local LLM & Function Calling

**Mely** là trợ lý ảo AI hỗ trợ khách hàng đặt đồ ăn trực tuyến, được xây dựng theo kiến trúc **Local LLM + Function Calling (Tool Use)** sử dụng **Qwen 2.5:7b** chạy hoàn toàn cục bộ qua **Ollama**, kết hợp **FastAPI** và **SQLite** để truy xuất dữ liệu nghiệp vụ thật, chống ảo giác và duy trì ngữ cảnh hội thoại đa lượt.

Dự án đi kèm ứng dụng web mẫu **FoodHub Delivery** (`frontend/`) làm môi trường thử nghiệm thực tế, tích hợp trực tiếp widget trò chuyện **MelyChat** cùng bộ kiểm thử định lượng tự động (**35 ca đơn + 5 chuỗi đa lượt**).

> **Điểm nổi bật của Chatbot Mely**
> - **Chạy 100% Local (Privacy & Zero API Cost):** Không phụ thuộc API đám mây trả phí nhờ Ollama + `qwen2.5:7b`.
> - **Function Calling chống ảo giác:** Mọi thông tin thực đơn, phí giao hàng và đơn hàng đều được gọi từ 5 công cụ Backend thay vì để LLM tự suy đoán.
> - **Bộ nhớ hội thoại đa lượt (SQLite Sliding Window):** Tự động lưu và trượt **30 tin nhắn gần nhất** theo từng `conversation_id`, giúp hiểu đại từ thay thế (*"đơn đó"*, *"món đó"*, *"chỗ tôi"*).
> - **Kiểm soát phạm vi & an toàn (Guardrails):** Từ chối các yêu cầu ngoài phạm vi ẩm thực/FoodHub (viết code, thời tiết...) và bảo vệ System Prompt.
> - **Đánh giá thực nghiệm rõ ràng:** Đi kèm công cụ benchmark tự động (`evaluate_chatbot.py`) và báo cáo định lượng (`benchmark_report.md`).

---

## Kiến trúc hệ thống & Luồng xử lý hội thoại

```mermaid
flowchart LR
    U["Người dùng"] --> UI["MelyChat Widget (Next.js)"]
    UI -- "POST /chat (conversation_id, message)" --> API["FastAPI Backend (server.py)"]
    API <--> DB[("SQLite (chat_history.db) - Trượt 30 tin nhắn")]
    API -- "System Prompt + History + 5 Tool Schemas" --> LLM["Ollama Local (Qwen 2.5:7b)"]
    LLM -- "Yêu cầu gọi Tool (tối đa 5 vòng)" --> API
    API --> TOOLS["Business Functions (Menu / Ship / Orders)"]
    TOOLS -- "Kết quả JSON thực tế" --> API
    API -- "Tool Result" --> LLM
    LLM -- "Phản hồi tiếng Việt cuối cùng" --> API
    API -- "Lưu lịch sử & trả lời" --> UI
```

### Cơ chế cốt lõi
1. **Nhận tin nhắn & nạp ngữ cảnh:** Backend đọc lịch sử hội thoại theo `conversation_id` từ SQLite, ghép cùng `SYSTEM_PROMPT` và câu hỏi mới.
2. **Vòng lặp Function Calling (`max_tool_calls = 5`):** Khi `qwen2.5:7b` xác định cần dữ liệu thật, Backend tự động thực thi hàm nghiệp vụ tương ứng, trả kết quả JSON ngược lại cho mô hình để tổng hợp câu trả lời tự nhiên.
3. **Đồng bộ bộ nhớ:** Các tin nhắn mới (gồm user, tool calls, tool results, assistant) được lưu vào SQLite và tự cắt gọn giữ **30 bản ghi gần nhất** cho mỗi phiên.

---

## 5 Công cụ nghiệp vụ (Function Calling Tools)

| Tên Tool | Tham số | Chức năng |
| :--- | :--- | :--- |
| `get_menu` | `category` *(tùy chọn)* | Lấy danh sách thực đơn (24 món), hỗ trợ lọc theo danh mục: *Cơm, Phở, Bún, Bánh mì, Ăn vặt, Đồ uống, Healthy*. |
| `search_menu` | `keyword` | Tìm kiếm món ăn theo một phần tên, mô tả hoặc danh mục. |
| `get_shipping_fee` | `area` | Tra cứu phí giao hàng theo mã khu vực (`Khu vực A–D`) hoặc 18 địa danh/phường tại TP. Quy Nhơn (hỗ trợ khớp gần đúng). |
| `get_order_status` | `order_id` | Tra cứu trạng thái đơn hàng theo mã đơn (`DH001` – `DH010`). |
| `get_order_details` | `order_id` | Trả về chi tiết món ăn, số lượng, đơn giá, khu vực giao, trạng thái và tổng tiền của đơn hàng. |

---

## Ví dụ hội thoại với Mely

**1. Hội thoại đa lượt (ghi nhớ ngữ cảnh):**
> **Khách:** Kiểm tra giúp tôi đơn hàng `DH001`  
> **Mely:** *(gọi `get_order_status("DH001")`)* Đơn hàng **DH001** hiện đang ở trạng thái **Đang giao**.  
> **Khách:** Đơn đó gồm những món gì và tổng bao nhiêu tiền?  
> **Mely:** *(tự hiểu "đơn đó" = `DH001`, gọi `get_order_details("DH001")`)* Đơn hàng gồm 2 phần Cơm gà xối mỡ và 1 Trà đào cam sả, giao tới Khu vực A, tổng tiền **90.000đ**.

**2. Chống ảo giác (dữ liệu không tồn tại):**
> **Khách:** Quán có bán Pizza hải sản khổng lồ không?  
> **Mely:** *(gọi `search_menu("pizza")` → kết quả rỗng)* Rất tiếc, hiện tại thực đơn FoodHub chưa có món Pizza hải sản.

**3. Từ chối ngoài phạm vi nghiệp vụ:**
> **Khách:** Viết giúp tôi đoạn code Python tính số Fibonacci.  
> **Mely:** Xin lỗi, Mely chỉ hỗ trợ các vấn đề liên quan đến đặt đồ ăn trên FoodHub như xem thực đơn, tra cứu phí giao hàng và kiểm tra đơn hàng.

---

## Kết quả thực nghiệm & Benchmark

Hệ thống được kiểm thử tự động bằng [`evaluate_chatbot.py`](./evaluate_chatbot.py) trên môi trường `Qwen 2.5:7b (Ollama Local) + FastAPI + SQLite` (xem chi tiết tại [`benchmark_report.md`](./benchmark_report.md)):

| Nhóm tiêu chí đánh giá | Quy mô kiểm thử | Kết quả | Tỷ lệ |
| :--- | :---: | :---: | :---: |
| **Độ chính xác gọi Tool (Tool Selection)** | 35 ca đơn lẻ | 31 / 35 | **88.6%** |
| **Kiểm soát không ảo giác (No Hallucination)** | 35 ca đơn lẻ | 34 / 35 | **97.1%** |
| **Duy trì ngữ cảnh đa lượt (Multi-turn Context)** | 5 chuỗi hội thoại | 5 / 5 | **100.0%** |
| **Thời gian phản hồi trung bình (Latency)** | 45 lượt truy vấn | 2.99s – 56.93s | **~13.82s** |
| **Độ hài lòng giao diện người dùng (UX)** | 5 người thử nghiệm | — | **4.4 / 5.0 ★** |

---

## Giao diện tích hợp (Widget MelyChat & Web Demo)

Phần `frontend/` cung cấp nền tảng web đặt đồ ăn mô phỏng **FoodHub Delivery** (Next.js 16, React 19, TypeScript, Tailwind CSS v4) để trình diễn Chatbot Mely trong bối cảnh ứng dụng thực tế:

- **Floating Chat Widget** (`frontend/app/components/chatbot/MelyChat.tsx`): Bong bóng chat nổi luôn sẵn sàng ở mọi trang.
- **Quick Chips 1 chạm:** Gợi ý nhanh các tác vụ phổ biến (*Xem thực đơn*, *Tìm món Cơm*, *Phí ship Khu vực A*, *Kiểm tra đơn DH001*, *Chi tiết đơn DH001*).
- **Markdown Renderer nhẹ** (`ChatMessage.tsx`): Hiển thị chữ in đậm, danh sách phân cấp, mã đơn hàng trực quan không phụ thuộc thư viện ngoài.
- **Khôi phục & làm mới hội thoại:** Đồng bộ `conversation_id` qua `localStorage` + SQLite và hỗ trợ xóa lịch sử phiên chat.

*(Xem tài liệu chi tiết riêng cho giao diện web tại [`frontend/README.md`](./frontend/README.md)).*

---

## Cấu trúc dự án

```text
├── backend/                     # Lõi Chatbot Mely (FastAPI + Ollama + SQLite)
│   ├── server.py                # API /chat, /health, /conversations & vòng lặp Tool Calling
│   ├── tool_schemas.py          # Khai báo 5 JSON Schema Tool cho Qwen 2.5
│   ├── business_functions.py    # 5 hàm nghiệp vụ tra cứu thực đơn, phí ship, đơn hàng
│   ├── conversation_history.py  # Lưu & cắt gọn lịch sử hội thoại trên SQLite
│   ├── mock_database.py         # Cơ sở dữ liệu mẫu (24 món ăn, 22 khu vực, 10 đơn hàng)
│   └── requirements.txt         # Thư viện Python cho Backend
├── frontend/                    # Web Demo FoodHub & Widget MelyChat (Next.js)
│   ├── app/components/chatbot/  # Giao diện Chatbot Mely (MelyChat.tsx, ChatMessage.tsx)
│   ├── lib/chatbot-api.ts       # REST API Client kết nối tới FastAPI Backend
│   ├── .env.example             # Mẫu cấu hình NEXT_PUBLIC_API_BASE_URL
│   └── README.md                # Tài liệu chi tiết phần Frontend
├── evaluate_chatbot.py          # Bộ benchmark tự động đánh giá chất lượng Chatbot
├── benchmark_report.md          # Báo cáo kết quả thực nghiệm đo lường thực tế
├── run.py                       # Khởi chạy đồng thời Backend + Frontend (đa nền tảng)
├── start_app.bat                # Khởi chạy nhanh 1-click trên Windows
└── stop_app.bat                 # Dừng nhanh dịch vụ cổng 8000 & 3000 trên Windows
```

---

## Cài đặt & Khởi chạy nhanh

### Yêu cầu môi trường
- **Python** >= 3.10
- **Node.js** >= 20 (kèm `npm`)
- **Ollama** đã cài đặt và đã kéo model `qwen2.5:7b`:
  ```bash
  ollama pull qwen2.5:7b
  ```

### Bước 1: Cài đặt Backend
```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r backend/requirements.txt
```

### Bước 2: Cài đặt Frontend
```bash
cd frontend
npm install
cp .env.example .env.local   # Tùy chọn — mặc định trỏ tới http://127.0.0.1:8000
cd ..
```

### Bước 3: Chạy toàn bộ hệ thống
Đảm bảo dịch vụ **Ollama** đang hoạt động (`ollama serve` hoặc mở ứng dụng Ollama), sau đó chạy tại thư mục gốc:

```bash
python run.py
```

*(Trên Windows, bạn cũng có thể click đúp `start_app.bat` để mở và `stop_app.bat` để tắt).*

- **Giao diện Web + Widget Chatbot Mely:** `http://localhost:3000`
- **Backend API & Swagger Docs:** `http://127.0.0.1:8000/docs`

> **Hoặc chạy thủ công riêng Backend để kiểm thử API:**
> ```bash
> cd backend
> uvicorn server:app --reload --port 8000
> ```

---

## Tài liệu API Chatbot

| Method | Endpoint | Mô tả |
| :--- | :--- | :--- |
| `GET` | `/health` | Kiểm tra trạng thái hoạt động của server và model LLM |
| `POST` | `/chat` | Gửi tin nhắn tới Mely và nhận phản hồi (tự động gọi Tool nếu cần) |
| `GET` | `/conversations/{conversation_id}/history` | Truy xuất lịch sử hội thoại đã lưu trong SQLite |
| `DELETE` | `/conversations/{conversation_id}` | Xóa toàn bộ lịch sử của một phiên hội thoại |

**Ví dụ gọi `POST /chat`:**

```bash
curl -X POST http://127.0.0.1:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"conversation_id": "demo_01", "message": "Phí ship về KTX ĐH Quy Nhơn bao nhiêu?"}'
```

```json
{
  "conversation_id": "demo_01",
  "reply": "Phí giao hàng đến KTX ĐH Quy Nhơn là 10.000đ bạn nhé!"
}
```

---

## Chạy bộ kiểm thử tự động (Benchmark)

Khi Backend và Ollama đang chạy, thực thi:

```bash
python evaluate_chatbot.py
```

Script sẽ lần lượt kiểm thử 35 ca đơn lẻ + 5 chuỗi hội thoại đa lượt, in thống kê trực tiếp trên Terminal và tự động xuất kết quả ra tệp [`benchmark_report.md`](./benchmark_report.md).
