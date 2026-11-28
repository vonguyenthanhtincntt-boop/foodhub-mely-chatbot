# FoodHub Delivery & Chatbot Mely - Frontend Web

Giao diện Web đặt đồ ăn trực tuyến **FoodHub Delivery** (TP. Quy Nhơn, Bình Định) được xây dựng bằng **Next.js + React + TypeScript + Tailwind CSS**, tích hợp hoàn chỉnh trợ lý ảo AI **Chatbot Mely** (kết nối Backend FastAPI & Local LLM Qwen 2.5:7b qua Ollama).

---

## 🛠️ Công Nghệ Sử Dụng

- **Framework**: [Next.js](https://nextjs.org/) 16 (App Router)
- **Library**: [React](https://react.dev/) 19
- **Ngôn ngữ**: [TypeScript](https://www.typescriptlang.org/) 5
- **Định dạng giao diện**: [Tailwind CSS](https://tailwindcss.com/) v4 & CSS Variables (ShopeeFood Design System)
- **Quản lý trạng thái (State)**: React Context (`AppContext.tsx`) & React Hooks
- **Tích hợp AI Chatbot**: RESTful Fetch API (`lib/chatbot-api.ts`) + Bộ phân tích Markdown nhẹ (Zero-dependency)
- **Tài nguyên đồ họa**: 18 bản vẽ vector Figma Master (`/public/screens_svg/`)

---

## 📁 Cấu Trúc Thư Mục (`frontend/`)

```text
frontend/
├── app/
│   ├── layout.tsx                     # Root Layout với Google Font Inter & AppProvider
│   ├── page.tsx                       # Single Page App Controller điều phối 8 Views & Chatbot Mely
│   ├── globals.css                    # Tailwind CSS & Hệ thống biến màu ShopeeFood
│   └── components/
│       ├── Header.tsx                 # Header chuẩn ShopeeFood (Logo, Địa chỉ, Tìm kiếm, Giỏ hàng)
│       ├── SubNav.tsx                 # Thanh điều hướng 7 phân hệ chính + Pill gộp voucher
│       ├── Footer.tsx                 # Footer liên hệ Quy Nhơn, đối tác & cổng thanh toán
│       ├── Toast.tsx                  # Thông báo nổi động (Notification Toast)
│       ├── OptionsModal.tsx           # Modal tùy chọn món ăn (Mức cay, Nước chấm, Ghi chú)
│       ├── ReviewModal.tsx            # Modal đánh giá 5 sao & nhận +200 Xu
│       ├── FigmaDrawer.tsx            # Ngăn kéo đối chiếu 18 màn hình Figma vector gốc
│       ├── chatbot/                   # Phân hệ Trợ lý ảo Chatbot Mely
│       │   ├── MelyChat.tsx           # Floating Widget Chat (Quick Chips, Làm mới, Auto-scroll, SQLite Sync)
│       │   └── ChatMessage.tsx        # Bong bóng tin nhắn tích hợp Markdown Renderer & Avatar
│       └── views/
│           ├── HomeView.tsx           # Trang chủ (Hero banner, 8 Danh mục, Flash Sale, Quán ngon)
│           ├── MerchantView.tsx       # Trang Quán Cơm Tấm Sài Gòn 39 & Giỏ hàng cố định (Sticky Cart)
│           ├── CheckoutView.tsx       # Trang Thanh toán & Gộp voucher 3 tầng (Smart Stacking)
│           ├── TrackingView.tsx       # Bản đồ mô phỏng GPS trực tiếp & Theo dõi Shipper
│           ├── OrdersView.tsx         # Quản lý đơn hàng 5 Tabs (Đang đến, Hoàn thành, Deal, Đánh giá, Hủy)
│           ├── SearchView.tsx         # Tìm kiếm món ăn & Xu hướng ẩm thực kèm bộ lọc
│           ├── ProfileView.tsx        # Hồ sơ người dùng & Quản lý ví điện tử MoMo/Viettel
│           └── VouchersView.tsx       # Kho voucher & Thuật toán Smart Stacking
│
├── context/
│   └── AppContext.tsx                 # Reactive State: Giỏ hàng, User, Đơn hàng, Voucher, Modals
├── data/
│   └── mockData.ts                    # Dữ liệu mẫu giao diện chuẩn hóa TypeScript
├── lib/
│   └── chatbot-api.ts                 # API Client kết nối Backend FastAPI (/chat, /conversations)
├── types/
│   └── index.ts                       # Định nghĩa kiểu dữ liệu (TypeScript Interfaces)
├── public/
│   ├── screens_svg/                   # 18 tệp vector SVG trích xuất từ Figma
│   └── figma_v1_all_18_screens_master.svg
├── .env.local                         # Biến môi trường kết nối API Backend
├── run_dev.bat / run_build.bat        # Script khởi chạy nhanh riêng phần Frontend trên Windows
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## ⚙️ Cấu Hình Môi Trường

Tạo hoặc kiểm tra tệp `.env.local` trong thư mục `frontend/`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

*(Đảm bảo Backend FastAPI đang chạy tại cổng `8000` và dịch vụ Ollama đã bật để Chatbot Mely hoạt động).*

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Ứng Dụng

### Cách 1: Chạy toàn bộ hệ thống (Frontend + Backend + Ollama) cùng lúc
Tại thư mục gốc `Chatbot_demo/`:
- **Click đúp** vào tệp `start_app.bat` (Windows), hoặc
- Chạy lệnh trong Terminal:
  ```bash
  python run.py
  ```

### Cách 2: Chỉ chạy riêng phần Frontend
```bash
cd frontend
npm install
npm run dev
```
Truy cập ứng dụng tại: **`http://localhost:3000`**

### Kiểm tra TypeScript & Build Production
```bash
cd frontend
npm run build
```

---

## 🌟 Các Tính Năng Chính

### 1. Trợ Lý Ảo AI — Chatbot Mely
- **Floating Chat Widget**: Bong bóng chat nổi góc phải dưới màn hình, tích hợp liền mạch vào toàn bộ ứng dụng.
- **Tư vấn & Tra cứu dữ liệu thật**: Hỗ trợ xem thực đơn theo danh mục, tìm món ăn, tra cứu phí giao hàng theo các khu vực/phường tại TP. Quy Nhơn, kiểm tra trạng thái và chi tiết đơn hàng thông qua FastAPI + Qwen 2.5:7b.
- **Định dạng Markdown trực quan**: Tự động hiển thị chữ in đậm (`**...**`), danh sách đa cấp thụt lề (`•` / `◦`), mã đơn hàng và avatar trợ lý.
- **Trải nghiệm tiện lợi (UX)**: Thanh nút gợi ý nhanh **Quick Chips** 1 chạm, tự động cuộn xuống tin nhắn mới nhất, lưu & khôi phục lịch sử hội thoại qua `localStorage` + SQLite, và nút **🗑️ Làm mới** để xóa phiên trò chuyện cũ.

### 2. Nền Tảng Đặt Đồ Ăn Trực Tuyến (FoodHub Delivery)
- **Header & Tìm Kiếm Động**: Gợi ý từ khóa hot Quy Nhơn, hiển thị địa chỉ KTX ĐH Quy Nhơn, badge số lượng giỏ hàng tức thời.
- **Flash Sale Đếm Ngược**: Đồng hồ đếm ngược từng giây và thanh tiến trình số lượng đã bán.
- **Giỏ Hàng Cố Định (Sticky Cart)**: Thêm/bớt số lượng món, tính tổng tiền tự động, thanh tiến độ Freeship, gợi ý upsell.
- **Gộp Voucher Thông Minh (Smart Stacking 3 Tầng)**: Tự động gộp Voucher Freeship + Voucher Quán + Xu FoodPay.
- **Mô Phỏng GPS Live Tracking**: Bản đồ vector đường Nguyễn Huệ – Lê Duẩn, tài xế di chuyển, mã PIN và tiến trình 4 bước.
- **Đánh Giá & Nhận Xu**: Modal chấm điểm 5 sao, tip cho tài xế, cộng +200 Xu vào ví kèm hiệu ứng pháo hoa Confetti.
- **Đối Chiếu 18 Màn Hình Figma**: Ngăn kéo trượt mở từ góc trái dưới hiển thị 18 bản vẽ vector gốc.
