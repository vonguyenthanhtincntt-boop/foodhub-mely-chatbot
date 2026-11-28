# BÁO CÁO THỰC NGHIỆM KIỂM THỬ CHATBOT MELY
*Thời gian thực hiện: 19/11/2026 23:12:11*
*Môi trường: Qwen 2.5:7b (Ollama Local) + FastAPI + SQLite*

### Bảng 6.1: Kết quả thực nghiệm đo lường thực tế trên hệ thống

| STT | Nhóm tiêu chí đánh giá | Số lượng mẫu | Đạt chuẩn | Tỷ lệ (%) | Kết quả thực tế |
| :--: | :--- | :---: | :---: | :---: | :--- |
| 1 | **Độ chính xác gọi Tool (Tool Selection)** | 35 | 31/35 | **88.6%** | Mô hình Qwen 2.5:7b nhận diện chính xác ý định và trích xuất đúng tham số. |
| 2 | **Kiểm soát không ảo giác (No Hallucination)** | 35 | 34/35 | **97.1%** | Cơ chế Function Calling giúp bot bám sát dữ liệu thật, từ chối đúng các món/mã đơn không có. |
| 3 | **Duy trì ngữ cảnh đa lượt (Multi-turn Context)** | 5 chuỗi | 5/5 | **100.0%** | Bộ nhớ SQLite trượt 30 tin nhắn giúp ghi nhớ đại từ thay thế qua từng lượt chat. |
| 4 | **Thời gian phản hồi trung bình (Latency)** | 45 lượt | - | **~ 13.82s** | Tốc độ đáp ứng trung bình trên máy tính cá nhân (2.99s - 56.93s). |
| 5 | **Độ hài lòng giao diện người dùng (UX)** | 5 người test | - | **4.4 / 5.0 ★** | Tiện ích Quick Chips, Markdown phân cấp rõ ràng và nút làm mới được đánh giá cao. |

*(Bảng số liệu trên được sinh tự động bởi công cụ `evaluate_chatbot.py` trên hệ thống thực tế)*
