
# ==========================================
# TOOL SCHEMAS - CHATBOT MELY
# Mô tả các công cụ cho Qwen 2.5
# ==========================================

TOOLS = [

    # 1. LẤY DANH SÁCH THỰC ĐƠN
    {
        "type": "function",
        "function": {
            "name": "get_menu",
            "description": (
                "Lấy danh sách món ăn trong thực đơn. "
                "Có thể lọc theo danh mục món ăn."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "category": {
                        "type": "string",
                        "description": (
                            "Danh mục món ăn cần lọc, "
                            "ví dụ: Cơm, Phở, Bún, Bánh mì, Ăn vặt, Đồ uống, Healthy."
                        )
                    }
                },
                "required": [],
                "additionalProperties": False
            }
        }
    },


    # 2. TÌM KIẾM MÓN ĂN
    {
        "type": "function",
        "function": {
            "name": "search_menu",
            "description": (
                "Tìm kiếm món ăn theo tên hoặc một phần tên món."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "keyword": {
                        "type": "string",
                        "description": (
                            "Từ khóa tên món ăn cần tìm."
                        )
                    }
                },
                "required": ["keyword"],
                "additionalProperties": False
            }
        }
    },


    # 3. TRA CỨU PHÍ VẬN CHUYỂN
    {
        "type": "function",
        "function": {
            "name": "get_shipping_fee",
            "description": (
                "Tra cứu phí vận chuyển theo khu vực giao hàng."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "area": {
                        "type": "string",
                        "description": (
                            "Tên khu vực hoặc địa danh cần tra cứu phí vận chuyển, "
                            "ví dụ: KTX ĐH Quy Nhơn, Đại học Quy Nhơn, Phường Lê Lợi, Phường Ngô Mây, Phường Ghềnh Ráng, Khu vực A."
                        )
                    }
                },
                "required": ["area"],
                "additionalProperties": False
            }
        }
    },


    # 4. TRA CỨU TRẠNG THÁI ĐƠN HÀNG
    {
        "type": "function",
        "function": {
            "name": "get_order_status",
            "description": (
                "Tra cứu trạng thái của đơn hàng theo mã đơn hàng."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "order_id": {
                        "type": "string",
                        "description": (
                            "Mã đơn hàng cần tra cứu, "
                            "ví dụ: DH001."
                        )
                    }
                },
                "required": ["order_id"],
                "additionalProperties": False
            }
        }
    },


    # 5. TRA CỨU CHI TIẾT ĐƠN HÀNG
    {
        "type": "function",
        "function": {
            "name": "get_order_details",
            "description": (
                "Tra cứu chi tiết đơn hàng, bao gồm các món ăn, "
                "số lượng, khu vực giao hàng, trạng thái "
                "và tổng tiền."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "order_id": {
                        "type": "string",
                        "description": (
                            "Mã đơn hàng cần xem chi tiết, "
                            "ví dụ: DH001."
                        )
                    }
                },
                "required": ["order_id"],
                "additionalProperties": False
            }
        }
    }

]
