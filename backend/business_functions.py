
# ==========================================
# BUSINESS FUNCTIONS - CHATBOT MELY
# Các hàm nghiệp vụ sử dụng Mock Database
# ==========================================

from mock_database import MENU, SHIPPING_FEES, ORDERS


# 1. LẤY DANH SÁCH THỰC ĐƠN
def get_menu(category: str = None) -> list:
    """
    Lấy danh sách món ăn.
    Có thể lọc theo danh mục.
    """

    result = []

    for menu_id, item in MENU.items():

        if category is not None:
            if item["category"].lower() != category.lower():
                continue

        result.append({
            "menu_id": menu_id,
            **item
        })

    return result


# 2. TÌM KIẾM MÓN ĂN THEO TÊN
def search_menu(keyword: str) -> list:
    """
    Tìm kiếm món ăn theo tên hoặc mô tả, danh mục.
    Cho phép tìm kiếm một phần tên món.
    """

    if not isinstance(keyword, str) or not keyword.strip():
        return []

    keyword = keyword.strip().lower()

    result = []

    for menu_id, item in MENU.items():

        name_lower = item["name"].lower()
        desc_lower = item.get("description", "").lower()
        cat_lower = item.get("category", "").lower()

        if keyword in name_lower or keyword in desc_lower or keyword in cat_lower:
            result.append({
                "menu_id": menu_id,
                **item
            })

    return result


# 3. TRA CỨU PHÍ VẬN CHUYỂN
def get_shipping_fee(area: str) -> dict:
    """
    Tra cứu phí vận chuyển theo khu vực.
    Hỗ trợ tìm kiếm chính xác và tìm kiếm gần đúng theo địa danh.
    """

    if not isinstance(area, str) or not area.strip():
        return {
            "success": False,
            "message": "Khu vực không hợp lệ."
        }

    area = area.strip()

    # 1. Tìm kiếm chính xác
    if area in SHIPPING_FEES:
        return {
            "success": True,
            "area": area,
            "shipping_fee": SHIPPING_FEES[area]
        }

    # 2. Tìm kiếm linh hoạt không phân biệt hoa thường hoặc chứa từ khóa
    area_lower = area.lower()
    for location, fee in SHIPPING_FEES.items():
        loc_lower = location.lower()
        if loc_lower == area_lower or area_lower in loc_lower or loc_lower in area_lower:
            return {
                "success": True,
                "area": location,
                "shipping_fee": fee
            }

    return {
        "success": False,
        "message": f"Không tìm thấy phí vận chuyển cho khu vực '{area}'. Bạn có thể thử các khu vực như: ĐH Quy Nhơn, KTX ĐH Quy Nhơn, Phường Lê Lợi, Phường Ngô Mây, Phường Ghềnh Ráng..."
    }


# 4. TRA CỨU TRẠNG THÁI ĐƠN HÀNG
def get_order_status(order_id: str) -> dict:
    """
    Tra cứu trạng thái đơn hàng theo mã đơn.
    """

    if not isinstance(order_id, str) or not order_id.strip():
        return {
            "success": False,
            "message": "Mã đơn hàng không hợp lệ."
        }

    order_id = order_id.strip().upper()

    order = ORDERS.get(order_id)

    if order is None:
        return {
            "success": False,
            "message": f"Không tìm thấy đơn hàng {order_id}."
        }

    return {
        "success": True,
        "order_id": order_id,
        "status": order["status"]
    }


# 5. TRA CỨU CHI TIẾT ĐƠN HÀNG
def get_order_details(order_id: str) -> dict:
    """
    Tra cứu thông tin chi tiết đơn hàng.
    Bao gồm món ăn, số lượng, khu vực giao hàng
    và tổng tiền.
    """

    if not isinstance(order_id, str) or not order_id.strip():
        return {
            "success": False,
            "message": "Mã đơn hàng không hợp lệ."
        }

    order_id = order_id.strip().upper()

    order = ORDERS.get(order_id)

    if order is None:
        return {
            "success": False,
            "message": f"Không tìm thấy đơn hàng {order_id}."
        }

    items_details = []

    for order_item in order["items"]:

        menu_id = order_item["menu_id"]
        quantity = order_item["quantity"]

        menu_item = MENU.get(menu_id)

        if menu_item is None:
            continue

        items_details.append({
            "menu_id": menu_id,
            "name": menu_item["name"],
            "price": menu_item["price"],
            "quantity": quantity,
            "subtotal": menu_item["price"] * quantity
        })

    return {
        "success": True,
        "order_id": order_id,
        "customer_name": order["customer_name"],
        "items": items_details,
        "delivery_area": order["delivery_area"],
        "status": order["status"],
        "total_amount": order["total_amount"]
    }
