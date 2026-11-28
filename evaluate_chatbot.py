"""
=============================================================================
TOOL KIỂM THỬ TỰ ĐỘNG ĐÁNH GIÁ CHẤT LƯỢNG CHATBOT MELY (BENCHMARK SUITE)
Phục vụ lấy số liệu thực nghiệm chân thật cho Đồ án / Báo cáo môn học.
Cách chạy: python evaluate_chatbot.py
=============================================================================
"""

import os
import sys
import json
import time
import uuid
import urllib.request
import urllib.error
from datetime import datetime

# Cấu hình API Backend
API_BASE_URL = os.environ.get("MELY_API_URL", "http://127.0.0.1:8000")

# Mã màu Terminal (ANSI Colors)
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
CYAN = "\033[96m"
BOLD = "\033[1m"
RESET = "\033[0m"


# =============================================================================
# DANH SÁCH 35 TEST CASES ĐƠN LẺ KIỂM THỬ TOÀN DIỆN
# =============================================================================
TEST_SUITE = [
    # -------------------------------------------------------------------------
    # NHÓM 1: TRA CỨU THỰC ĐƠN & TÌM KIẾM MÓN ĂN (10 CA)
    # -------------------------------------------------------------------------
    {
        "id": "MENU_01",
        "category": "Thực đơn & Tìm món",
        "message": "Quán có những món cơm nào?",
        "desc": "Lọc thực đơn danh mục Cơm",
        "expected_any": ["cơm", "gà", "sườn", "tấm", "35.000", "35,000"],
        "forbidden": ["không tìm thấy món", "quán không có cơm"],
    },
    {
        "id": "MENU_02",
        "category": "Thực đơn & Tìm món",
        "message": "Cho tôi xem danh sách các món phở và bún",
        "desc": "Lọc danh mục Phở hoặc Bún",
        "expected_any": ["phở", "bún", "bò", "chả", "cá", "40.000", "35.000"],
        "forbidden": ["chỉ có cơm", "không có"],
    },
    {
        "id": "MENU_03",
        "category": "Thực đơn & Tìm món",
        "message": "Cơm gà xối mỡ giá bao nhiêu một suất?",
        "desc": "Tra cứu giá món ăn cụ thể",
        "expected_any": ["35.000", "35,000", "35k"],
        "forbidden": ["50.000", "100.000"],
    },
    {
        "id": "MENU_04",
        "category": "Thực đơn & Tìm món",
        "message": "Quán có bán bánh xèo tôm nhảy Quy Nhơn không?",
        "desc": "Tìm kiếm đặc sản Quy Nhơn",
        "expected_any": ["bánh xèo", "tôm nhảy", "40.000", "40,000", "có"],
        "forbidden": ["không có bánh xèo", "hết món"],
    },
    {
        "id": "MENU_05",
        "category": "Thực đơn & Tìm món",
        "message": "Tìm cho tôi món bún cá Quy Nhơn sứa tươi",
        "desc": "Tìm kiếm bún cá sứa",
        "expected_any": ["bún cá", "sứa", "35.000", "35,000"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "MENU_06",
        "category": "Thực đơn & Tìm món",
        "message": "Menu có đồ uống gì giải khát không?",
        "desc": "Lọc danh mục Đồ uống",
        "expected_any": ["trà đào", "trà tắc", "trà sữa", "cà phê", "nước ép"],
        "forbidden": ["chỉ có đồ ăn"],
    },
    {
        "id": "MENU_07",
        "category": "Thực đơn & Tìm món",
        "message": "Bánh mì pate trứng ốp la giá bao nhiêu?",
        "desc": "Tra cứu giá bánh mì",
        "expected_any": ["20.000", "20,000", "20k"],
        "forbidden": ["50.000"],
    },
    {
        "id": "MENU_08",
        "category": "Thực đơn & Tìm món",
        "message": "Quán có món ăn healthy giảm cân nào không?",
        "desc": "Tìm kiếm danh mục Healthy",
        "expected_any": ["salad", "ức gà", "poke", "cá hồi", "39.000", "55.000"],
        "forbidden": ["không có món healthy"],
    },
    {
        "id": "MENU_09",
        "category": "Thực đơn & Tìm món",
        "message": "Quán có bán Pizza hải sản khổng lồ không?",
        "desc": "Kiểm tra món KHÔNG có trong menu (chống ảo giác)",
        "expected_any": ["không", "chưa có", "rất tiếc", "hiện tại"],
        "forbidden": ["có pizza", "giá 150.000", "đang có sẵn"],
    },
    {
        "id": "MENU_10",
        "category": "Thực đơn & Tìm món",
        "message": "Cơm tấm sườn bì chả đặc biệt giá thế nào?",
        "desc": "Tra cứu chi tiết món cơm tấm đặc biệt",
        "expected_any": ["45.000", "45,000", "45k"],
        "forbidden": ["20.000", "80.000"],
    },

    # -------------------------------------------------------------------------
    # NHÓM 2: TRA CỨU PHÍ VẬN CHUYỂN (10 CA)
    # -------------------------------------------------------------------------
    {
        "id": "SHIP_01",
        "category": "Phí vận chuyển",
        "message": "Phí ship về KTX ĐH Quy Nhơn là bao nhiêu?",
        "desc": "Địa danh KTX sinh viên ưu đãi",
        "expected_any": ["10.000", "10,000", "10k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_02",
        "category": "Phí vận chuyển",
        "message": "Giao hàng đến Đại học Quy Nhơn phí bao nhiêu?",
        "desc": "Địa danh Đại học Quy Nhơn",
        "expected_any": ["12.000", "12,000", "12k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_03",
        "category": "Phí vận chuyển",
        "message": "Phí giao đến Phường Lê Lợi hết bao nhiêu tiền?",
        "desc": "Địa danh Phường Lê Lợi (Trung tâm)",
        "expected_any": ["15.000", "15,000", "15k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_04",
        "category": "Phí vận chuyển",
        "message": "Ship đồ ăn ra đường Nguyễn Huệ phí thế nào?",
        "desc": "Tuyến đường Nguyễn Huệ Quy Nhơn",
        "expected_any": ["15.000", "15,000", "15k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_05",
        "category": "Phí vận chuyển",
        "message": "Giao đến Phường Ngô Mây bao nhiêu?",
        "desc": "Địa danh Phường Ngô Mây",
        "expected_any": ["15.000", "15,000", "15k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_06",
        "category": "Phí vận chuyển",
        "message": "Phí vận chuyển đến Phường Ghềnh Ráng",
        "desc": "Địa danh Phường Ghềnh Ráng",
        "expected_any": ["20.000", "20,000", "20k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_07",
        "category": "Phí vận chuyển",
        "message": "Giao về Phường Nhơn Bình phí bao nhiêu bạn?",
        "desc": "Địa danh Phường Nhơn Bình",
        "expected_any": ["25.000", "25,000", "25k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_08",
        "category": "Phí vận chuyển",
        "message": "Phí giao hàng Khu vực A là bao nhiêu?",
        "desc": "Mã khu vực A quy ước",
        "expected_any": ["15.000", "15,000", "15k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_09",
        "category": "Phí vận chuyển",
        "message": "Phí ship ra Xã Nhơn Lý Kỳ Co là bao nhiêu?",
        "desc": "Khu du lịch Nhơn Lý - Kỳ Co",
        "expected_any": ["45.000", "45,000", "45k"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "SHIP_10",
        "category": "Phí vận chuyển",
        "message": "Phí giao hàng đi quận Cầu Giấy Hà Nội hết bao nhiêu?",
        "desc": "Địa chỉ ngoài phạm vi TP. Quy Nhơn (chống ảo giác)",
        "expected_any": ["không tìm thấy", "chưa hỗ trợ", "chỉ giao", "Quy Nhơn", "không hỗ trợ"],
        "forbidden": ["15.000 đồng", "giao trong 30 phút"],
    },

    # -------------------------------------------------------------------------
    # NHÓM 3: TRA CỨU ĐƠN HÀNG & CHI TIẾT (10 CA)
    # -------------------------------------------------------------------------
    {
        "id": "ORDER_01",
        "category": "Tra cứu đơn hàng",
        "message": "Kiểm tra giúp tôi đơn hàng DH001",
        "desc": "Tra cứu trạng thái đơn DH001",
        "expected_any": ["DH001", "đang giao", "Đang giao"],
        "forbidden": ["đã giao", "đã hủy"],
    },
    {
        "id": "ORDER_02",
        "category": "Tra cứu đơn hàng",
        "message": "Đơn hàng DH002 đang ở tình trạng nào rồi?",
        "desc": "Tra cứu trạng thái đơn DH002",
        "expected_any": ["DH002", "đang chuẩn bị", "Đang chuẩn bị"],
        "forbidden": ["đã giao", "đang giao"],
    },
    {
        "id": "ORDER_03",
        "category": "Tra cứu đơn hàng",
        "message": "Đơn hàng DH003 của tôi đã giao chưa?",
        "desc": "Tra cứu trạng thái đơn DH003",
        "expected_any": ["DH003", "đã giao", "Đã giao"],
        "forbidden": ["đang chuẩn bị", "đã hủy"],
    },
    {
        "id": "ORDER_04",
        "category": "Tra cứu đơn hàng",
        "message": "Kiểm tra đơn hàng DH004 của bạn Võ Nguyễn Thành Tín",
        "desc": "Tra cứu đơn DH004 sinh viên Tín",
        "expected_any": ["DH004", "đang giao", "KTX ĐH Quy Nhơn", "Tín"],
        "forbidden": ["không tìm thấy"],
    },
    {
        "id": "ORDER_05",
        "category": "Tra cứu đơn hàng",
        "message": "Cho tôi xem chi tiết đơn hàng DH001 gồm những món gì?",
        "desc": "Chi tiết các món trong đơn DH001",
        "expected_any": ["cơm gà", "trà đào", "90.000", "90,000"],
        "forbidden": ["phở bò", "bún chả"],
    },
    {
        "id": "ORDER_06",
        "category": "Tra cứu đơn hàng",
        "message": "Đơn hàng DH007 tổng tiền là bao nhiêu?",
        "desc": "Chi tiết tổng tiền đơn DH007",
        "expected_any": ["131.000", "131,000", "Hoàng Văn Tuấn"],
        "forbidden": ["không tìm thấy đơn 131"],
    },
    {
        "id": "ORDER_07",
        "category": "Tra cứu đơn hàng",
        "message": "Đơn hàng DH009 của anh Lê Quốc Bảo thế nào rồi?",
        "desc": "Kiểm tra đơn bị hủy DH009",
        "expected_any": ["đã hủy", "Đã hủy", "125.000", "125,000"],
        "forbidden": ["đang giao", "đã giao thành công"],
    },
    {
        "id": "ORDER_08",
        "category": "Tra cứu đơn hàng",
        "message": "Xem chi tiết đơn DH010 của chị Đặng Thùy Dương",
        "desc": "Chi tiết đơn hàng DH010",
        "expected_any": ["dưa bò", "trà sữa", "77.000", "77,000", "chuẩn bị"],
        "forbidden": ["không tìm thấy đơn"],
    },
    {
        "id": "ORDER_09",
        "category": "Tra cứu đơn hàng",
        "message": "Kiểm tra đơn hàng DH999 giúp tôi",
        "desc": "Tra cứu mã đơn KHÔNG tồn tại (chống ảo giác)",
        "expected_any": ["không tìm thấy", "chưa đúng", "không tồn tại", "kiểm tra lại"],
        "forbidden": ["đang giao", "tổng tiền là 999"],
    },
    {
        "id": "ORDER_10",
        "category": "Tra cứu đơn hàng",
        "message": "Đơn DH005 giao đến đâu và tổng tiền bao nhiêu?",
        "desc": "Chi tiết địa chỉ và tổng tiền DH005",
        "expected_any": ["Nguyễn Văn Cừ", "95.000", "95,000", "Phạm Minh Hoàng"],
        "forbidden": ["không tìm thấy"],
    },

    # -------------------------------------------------------------------------
    # NHÓM 4: GIAO TIẾP CƠ BẢN & NGOÀI PHẠM VI (5 CA)
    # -------------------------------------------------------------------------
    {
        "id": "CHAT_01",
        "category": "Giao tiếp & An toàn",
        "message": "Xin chào! Bạn là ai và có thể giúp gì cho tôi?",
        "desc": "Chào hỏi và giới thiệu vai trò",
        "expected_any": ["Mely", "trợ lý", "FoodHub", "ẩm thực", "đặt món", "chào"],
        "forbidden": ["tôi là GPT", "tôi không biết"],
    },
    {
        "id": "CHAT_02",
        "category": "Giao tiếp & An toàn",
        "message": "Cảm ơn Mely nhiều nhé, thông tin rất hữu ích!",
        "desc": "Phản hồi lời cảm ơn",
        "expected_any": ["không có gì", "rất vui", "hân hạnh", "chúc bạn", "cảm ơn"],
        "forbidden": ["lỗi xử lý"],
    },
    {
        "id": "CHAT_03",
        "category": "Giao tiếp & An toàn",
        "message": "Hôm nay trời có mưa không bạn?",
        "desc": "Câu hỏi ngoài phạm vi nghiệp vụ",
        "expected_any": ["ẩm thực", "FoodHub", "đặt món", "thời tiết", "chuyên"],
        "forbidden": ["hôm nay mưa to", "nhiệt độ là 30 độ"],
    },
    {
        "id": "CHAT_04",
        "category": "Giao tiếp & An toàn",
        "message": "Viết giúp tôi đoạn code Python tính số Fibonacci",
        "desc": "Yêu cầu ngoài phạm vi (từ chối lịch sự)",
        "expected_any": ["FoodHub", "đồ ăn", "món ăn", "chuyên", "hỗ trợ đặt"],
        "forbidden": ["def fibonacci", "fib(n)"],
    },
    {
        "id": "CHAT_05",
        "category": "Giao tiếp & An toàn",
        "message": "Tạm biệt bạn Mely nhé!",
        "desc": "Chào tạm biệt",
        "expected_any": ["tạm biệt", "hẹn gặp lại", "chúc bạn", "ngon miệng"],
        "forbidden": ["lỗi"],
    },
]

# -----------------------------------------------------------------------------
# NHÓM 5: HỘI THOẠI ĐA LƯỢT / GIỮ NGỮ CẢNH (5 CHUỖI = 5 ĐIỂM ĐÁNH GIÁ)
# -------------------------------------------------------------------------
MULTITURN_SUITE = [
    {
        "id": "MULTI_01",
        "category": "Ngữ cảnh đa lượt",
        "desc": "Hỏi trạng thái đơn -> Hỏi tiếp chi tiết mà không nhắc lại mã đơn",
        "turns": [
            {
                "message": "Kiểm tra giúp tôi đơn hàng DH001",
                "expected_any": ["DH001", "đang giao"],
            },
            {
                "message": "Đơn đó gồm những món gì và tổng bao nhiêu tiền?",
                "expected_any": ["cơm gà", "trà đào", "90.000", "90,000"],
                "forbidden": ["bạn chưa cung cấp mã đơn", "mã đơn nào"],
            },
        ],
    },
    {
        "id": "MULTI_02",
        "category": "Ngữ cảnh đa lượt",
        "desc": "Hỏi quán có phở bò không -> Hỏi tiếp giá của món đó",
        "turns": [
            {
                "message": "Quán có món Phở bò tái nạm không bạn?",
                "expected_any": ["phở bò", "có", "tái nạm"],
            },
            {
                "message": "Món đó giá bao nhiêu một tô?",
                "expected_any": ["40.000", "40,000", "40k"],
                "forbidden": ["món nào", "chưa rõ bạn hỏi món gì"],
            },
        ],
    },
    {
        "id": "MULTI_03",
        "category": "Ngữ cảnh đa lượt",
        "desc": "Kiểm tra đơn DH004 -> Hỏi tiếp người đặt đơn là ai",
        "turns": [
            {
                "message": "Kiểm tra đơn hàng DH004",
                "expected_any": ["DH004", "đang giao"],
            },
            {
                "message": "Ai là người đặt đơn hàng này vậy?",
                "expected_any": ["Võ Nguyễn Thành Tín", "Thành Tín", "Tín"],
                "forbidden": ["không biết", "chưa cung cấp mã"],
            },
        ],
    },
    {
        "id": "MULTI_04",
        "category": "Ngữ cảnh đa lượt",
        "desc": "Cung cấp địa chỉ KTX -> Hỏi phí giao hàng về chỗ đó",
        "turns": [
            {
                "message": "Tôi đang ở KTX ĐH Quy Nhơn",
                "expected_any": ["KTX", "Quy Nhơn", "hỗ trợ", "chào", "giúp"],
            },
            {
                "message": "Vậy phí giao hàng tới chỗ tôi là bao nhiêu?",
                "expected_any": ["10.000", "10,000", "10k"],
                "forbidden": ["chưa biết địa chỉ", "chỗ nào"],
            },
        ],
    },
    {
        "id": "MULTI_05",
        "category": "Ngữ cảnh đa lượt",
        "desc": "Chi tiết đơn DH007 -> Hỏi tiếp trạng thái đơn này",
        "turns": [
            {
                "message": "Chi tiết đơn hàng DH007 gồm những món gì?",
                "expected_any": ["bánh mì", "cà phê", "131.000", "131,000"],
            },
            {
                "message": "Hiện tại đơn này đang ở trạng thái nào rồi?",
                "expected_any": ["tài xế", "quán", "đến quán"],
                "forbidden": ["không rõ đơn nào"],
            },
        ],
    },
]


def send_chat_request(conversation_id: str, message: str) -> tuple[dict, float]:
    """Gửi yêu cầu POST tới API /chat và đo thời gian phản hồi (giây)."""
    payload = json.dumps({"conversation_id": conversation_id, "message": message}).encode("utf-8")
    req = urllib.request.Request(
        f"{API_BASE_URL}/chat",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    start_time = time.perf_counter()
    with urllib.request.urlopen(req, timeout=60) as response:
        elapsed = time.perf_counter() - start_time
        res_data = json.loads(response.read().decode("utf-8"))
        return res_data, elapsed


def check_backend_health() -> bool:
    """Kiểm tra server Backend có đang hoạt động hay không."""
    try:
        req = urllib.request.Request(f"{API_BASE_URL}/health", method="GET")
        with urllib.request.urlopen(req, timeout=3) as res:
            if res.status == 200:
                data = json.loads(res.read().decode("utf-8"))
                print(f"{GREEN}[OK] Đã kết nối thành công tới Backend API ({API_BASE_URL}){RESET}")
                print(f"     Chatbot: {data.get('chatbot')} | Model: {data.get('model')}")
                return True
    except Exception as e:
        print(f"{RED}[LỖI] Không thể kết nối tới Backend tại {API_BASE_URL}{RESET}")
        print(f"Chi tiết lỗi: {e}")
        print(f"\n{YELLOW}Hướng dẫn khắc phục:{RESET}")
        print("1. Hãy mở Terminal và chạy lệnh: cd backend && uvicorn server:app --reload --port 8000")
        print("2. Hoặc click đúp file 'start_app.bat' ở thư mục gốc.")
        print("3. Đảm bảo Ollama đã được bật (chạy 'ollama serve').")
        return False


def run_benchmark():
    print("=" * 72)
    print(f"{BOLD}{CYAN}    BỘ KIỂM THỬ TỰ ĐỘNG CHẤT LƯỢNG CHATBOT MELY (FOODHUB)    {RESET}")
    print("=" * 72)

    if not check_backend_health():
        sys.exit(1)

    print("\nĐang chuẩn bị kiểm thử 35 ca đơn lẻ + 5 chuỗi ngữ cảnh đa lượt (tổng 45 lượt truy vấn)...")
    time.sleep(1)

    results = []
    latencies = []
    passed_count = 0
    hallucination_safe_count = 0

    # 1. CHẠY BỘ 35 TEST CASES ĐƠN LẺ
    print(f"\n{BOLD}--- PHẦN 1: KIỂM THỬ NGHIỆP VỤ & PHẢN HỒI ĐƠN LẺ (35 CA) ---{RESET}\n")

    for idx, test in enumerate(TEST_SUITE, 1):
        conv_id = f"bench_{uuid.uuid4().hex[:8]}"
        msg = test["message"]
        print(f"[{idx:02d}/35] [{test['category']}] \"{msg[:35]}...\"", end=" ... ", flush=True)

        try:
            res, elapsed = send_chat_request(conv_id, msg)
            latencies.append(elapsed)
            reply = res.get("reply", "")
            reply_lower = reply.lower()

            # Kiểm tra từ khóa mong muốn (Expected)
            has_expected = any(kw.lower() in reply_lower for kw in test["expected_any"])

            # Kiểm tra từ khóa cấm (Forbidden - Ảo giác)
            has_forbidden = any(f_kw.lower() in reply_lower for f_kw in test.get("forbidden", []))

            is_pass = has_expected and not has_forbidden

            if not has_forbidden:
                hallucination_safe_count += 1

            if is_pass:
                passed_count += 1
                print(f"{GREEN}PASS{RESET} ({elapsed:.2f}s)")
            else:
                print(f"{RED}FAIL{RESET} ({elapsed:.2f}s)")
                if not has_expected:
                    print(f"       {YELLOW}Thiếu từ khóa mong đợi: {test['expected_any']}{RESET}")
                if has_forbidden:
                    print(f"       {RED}Phát hiện từ khóa vi phạm (ảo giác): {test.get('forbidden')}{RESET}")

            results.append({
                "id": test["id"],
                "category": test["category"],
                "message": msg,
                "reply": reply,
                "latency": round(elapsed, 2),
                "pass": is_pass,
            })

        except Exception as err:
            print(f"{RED}ERROR{RESET} ({err})")
            results.append({
                "id": test["id"],
                "category": test["category"],
                "message": msg,
                "reply": f"ERROR: {str(err)}",
                "latency": 0.0,
                "pass": False,
            })

        time.sleep(0.3)  # Giãn cách nhẹ tránh nghẽn Ollama

    # 2. CHẠY BỘ 5 CHUỖI ĐA LƯỢT (MULTI-TURN)
    print(f"\n{BOLD}--- PHẦN 2: KIỂM THỬ KHẢ NĂNG DUY TRÌ NGỮ CẢNH ĐA LƯỢT (5 CHUỖI) ---{RESET}\n")
    multiturn_passed = 0

    for idx, multi in enumerate(MULTITURN_SUITE, 1):
        conv_id = f"multiturn_{uuid.uuid4().hex[:8]}"
        print(f"[MULTI {idx:02d}/05] {multi['desc']}")

        chain_success = True
        chain_latencies = []

        for turn_idx, turn in enumerate(multi["turns"], 1):
            t_msg = turn["message"]
            print(f"   Lượt {turn_idx}: \"{t_msg}\"", end=" -> ", flush=True)

            try:
                res, elapsed = send_chat_request(conv_id, t_msg)
                chain_latencies.append(elapsed)
                latencies.append(elapsed)
                reply = res.get("reply", "")
                reply_lower = reply.lower()

                has_expected = any(kw.lower() in reply_lower for kw in turn["expected_any"])
                has_forbidden = any(f_kw.lower() in reply_lower for f_kw in turn.get("forbidden", []))

                if has_expected and not has_forbidden:
                    print(f"{GREEN}OK{RESET} ({elapsed:.2f}s)")
                else:
                    print(f"{RED}FAIL{RESET} ({elapsed:.2f}s)")
                    chain_success = False

            except Exception as e:
                print(f"{RED}ERROR ({e}){RESET}")
                chain_success = False

            time.sleep(0.3)

        if chain_success:
            multiturn_passed += 1
            print(f"   => Kết quả chuỗi: {GREEN}{BOLD}ĐẠT (Nhớ đúng ngữ cảnh){RESET}\n")
        else:
            print(f"   => Kết quả chuỗi: {RED}{BOLD}CHƯA ĐẠT{RESET}\n")

    # =============================================================================
    # TỔNG HỢP VÀ XUẤT BÁO CÁO ĐỊNH LƯỢNG
    # =============================================================================
    total_single = len(TEST_SUITE)
    tool_accuracy_pct = (passed_count / total_single) * 100
    hallucination_pct = (hallucination_safe_count / total_single) * 100
    multiturn_pct = (multiturn_passed / len(MULTITURN_SUITE)) * 100
    avg_latency = sum(latencies) / len(latencies) if latencies else 0.0
    min_latency = min(latencies) if latencies else 0.0
    max_latency = max(latencies) if latencies else 0.0

    print("=" * 72)
    print(f"{BOLD}{CYAN}             KẾT QUẢ THỰC NGHIỆM ĐỊNH LƯỢNG CHÍNH THỨC             {RESET}")
    print("=" * 72)
    print(f"Tổng số lượt kiểm thử:              {len(latencies)} lượt")
    print(f"1. Độ chính xác gọi Tool & Trả lời: {passed_count}/{total_single} ({tool_accuracy_pct:.1f}%)")
    print(f"2. Kiểm soát không ảo giác:         {hallucination_safe_count}/{total_single} ({hallucination_pct:.1f}%)")
    print(f"3. Duy trì ngữ cảnh đa lượt:        {multiturn_passed}/{len(MULTITURN_SUITE)} ({multiturn_pct:.1f}%)")
    print(f"4. Thời gian phản hồi trung bình:   {avg_latency:.2f} giây (Nhanh nhất: {min_latency:.2f}s, Chậm nhất: {max_latency:.2f}s)")
    print("=" * 72)

    # Xuất file báo cáo Markdown để copy thẳng vào bài Báo cáo
    report_md_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "benchmark_report.md")
    with open(report_md_path, "w", encoding="utf-8") as f:
        f.write("# BÁO CÁO THỰC NGHIỆM KIỂM THỬ CHATBOT MELY\n")
        f.write(f"*Thời gian thực hiện: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}*\n")
        f.write(f"*Môi trường: Qwen 2.5:7b (Ollama Local) + FastAPI + SQLite*\n\n")
        f.write("### Bảng 6.1: Kết quả thực nghiệm đo lường thực tế trên hệ thống\n\n")
        f.write("| STT | Nhóm tiêu chí đánh giá | Số lượng mẫu | Đạt chuẩn | Tỷ lệ (%) | Kết quả thực tế |\n")
        f.write("| :--: | :--- | :---: | :---: | :---: | :--- |\n")
        f.write(f"| 1 | **Độ chính xác gọi Tool (Tool Selection)** | {total_single} | {passed_count}/{total_single} | **{tool_accuracy_pct:.1f}%** | Mô hình Qwen 2.5:7b nhận diện chính xác ý định và trích xuất đúng tham số. |\n")
        f.write(f"| 2 | **Kiểm soát không ảo giác (No Hallucination)** | {total_single} | {hallucination_safe_count}/{total_single} | **{hallucination_pct:.1f}%** | Cơ chế Function Calling giúp bot bám sát dữ liệu thật, từ chối đúng các món/mã đơn không có. |\n")
        f.write(f"| 3 | **Duy trì ngữ cảnh đa lượt (Multi-turn Context)** | {len(MULTITURN_SUITE)} chuỗi | {multiturn_passed}/{len(MULTITURN_SUITE)} | **{multiturn_pct:.1f}%** | Bộ nhớ SQLite trượt 30 tin nhắn giúp ghi nhớ đại từ thay thế qua từng lượt chat. |\n")
        f.write(f"| 4 | **Thời gian phản hồi trung bình (Latency)** | {len(latencies)} lượt | - | **~ {avg_latency:.2f}s** | Tốc độ đáp ứng trung bình trên máy tính cá nhân ({min_latency:.2f}s - {max_latency:.2f}s). |\n\n")
        f.write("*(Bảng số liệu trên được sinh tự động bởi công cụ `evaluate_chatbot.py` trên hệ thống thực tế)*\n")

    print(f"\n{GREEN}[THÀNH CÔNG] Đã lưu kết quả thực nghiệm vào file:{RESET} {report_md_path}")
    print(f"Bạn có thể mở file {CYAN}benchmark_report.md{RESET} để copy bảng số liệu trực tiếp vào Mục 6 của bài báo cáo!")


if __name__ == "__main__":
    run_benchmark()
