# ==========================================
# MOCK DATABASE - CHATBOT MELY
# Dữ liệu giả lập thực tế ứng dụng FoodHub Quy Nhơn
# ==========================================


# 1. THÔNG TIN THỰC ĐƠN MÓN ĂN (MENU)
MENU = {
    # --- DANH MỤC: CƠM ---
    "M001": {
        "name": "Cơm gà xối mỡ",
        "category": "Cơm",
        "description": "Cơm hạt vàng óng ăn kèm đùi gà chiên giòn rụm, dưa leo và canh súp thanh mát",
        "price": 35000,
        "available": True
    },
    "M006": {
        "name": "Cơm sườn nướng mật ong",
        "category": "Cơm",
        "description": "Cơm trắng ăn kèm sườn cốt lết tẩm mật ong nướng than hoa thơm phức",
        "price": 35000,
        "available": True
    },
    "M007": {
        "name": "Cơm tấm sườn bì chả đặc biệt",
        "category": "Cơm",
        "description": "Sườn nướng mềm ngọt, chả trứng hấp vàng óng, bì sợi giòn dai, mỡ hành tóp mỡ",
        "price": 45000,
        "available": True
    },
    "M008": {
        "name": "Cơm tấm cốt lết trứng ốp la",
        "category": "Cơm",
        "description": "Cốt lết nướng đậm đà ăn kèm trứng ốp lòng đào béo ngậy và đồ chua giòn",
        "price": 38000,
        "available": True
    },
    "M009": {
        "name": "Cơm chiên dưa bò",
        "category": "Cơm",
        "description": "Cơm chiên giòn hạt xào thịt bò mềm và dưa cải chua giòn vị đậm đà",
        "price": 40000,
        "available": True
    },
    "M010": {
        "name": "Cơm rang hải sản Quy Nhơn",
        "category": "Cơm",
        "description": "Cơm rang tôm mực tươi biển Quy Nhơn, trứng gà và rau củ thơm lừng",
        "price": 45000,
        "available": True
    },

    # --- DANH MỤC: PHỞ & BÚN ---
    "M002": {
        "name": "Phở bò tái nạm",
        "category": "Phở",
        "description": "Bánh phở mềm mướt, thịt bò tái tươi ngọt và nạm gầu thơm béo nước dùng hầm xương 12h",
        "price": 40000,
        "available": True
    },
    "M003": {
        "name": "Bún chả Hà Nội",
        "category": "Bún",
        "description": "Bún tươi ăn kèm chả viên và chả miếng nướng than, nước chấm chua ngọt đu đủ",
        "price": 45000,
        "available": True
    },
    "M011": {
        "name": "Bún cá Quy Nhơn sứa tươi",
        "category": "Bún",
        "description": "Đặc sản Quy Nhơn với chả cá thu dai giòn, sứa biển tươi mát và nước dùng cà chua ngọt thanh",
        "price": 35000,
        "available": True
    },
    "M012": {
        "name": "Bún bò Huế giò chả",
        "category": "Bún",
        "description": "Bún sợi to, thịt bò bắp, chả cua Huế và khoanh giò heo đậm đà vị sả ruốc",
        "price": 45000,
        "available": True
    },
    "M013": {
        "name": "Bánh canh chả cá rau răm",
        "category": "Bún",
        "description": "Bánh canh bột gạo nấu chả cá hấp và chiên, nước lèo xương cá ngọt tự nhiên",
        "price": 30000,
        "available": True
    },
    "M014": {
        "name": "Phở gà xé lá chanh",
        "category": "Phở",
        "description": "Thịt gà ta thả vườn da giòn thịt ngọt, nước dùng thanh trong thơm mùi lá chanh",
        "price": 35000,
        "available": True
    },

    # --- DANH MỤC: BÁNH MÌ & ĂN VẶT ---
    "M004": {
        "name": "Bánh mì thịt chả que",
        "category": "Bánh mì",
        "description": "Bánh mì giòn rụm nhân pate béo, thịt xá xíu, chả lụa, dưa leo và sốt ớt cay nhẹ",
        "price": 25000,
        "available": True
    },
    "M015": {
        "name": "Bánh mì pate trứng ốp la",
        "category": "Bánh mì",
        "description": "Bánh mì nóng giòn kẹp 2 trứng ốp la lòng đào, pate gan và xì dầu thơm",
        "price": 20000,
        "available": True
    },
    "M016": {
        "name": "Bánh xèo tôm nhảy Quy Nhơn",
        "category": "Ăn vặt",
        "description": "Đặc sản Bình Định vỏ bánh giòn tan, tôm đất nhảy tươi rói ăn kèm rau mầm và bánh tráng",
        "price": 40000,
        "available": True
    },
    "M017": {
        "name": "Nem nướng lụi Bình Định",
        "category": "Ăn vặt",
        "description": "Nem lụi nướng than hoa ăn kèm ram giòn rụm, bánh hỏi và nước sốt tương đậu phộng",
        "price": 40000,
        "available": True
    },
    "M018": {
        "name": "Bánh cuốn chả nem nóng hổi",
        "category": "Bánh mì",
        "description": "Bánh tráng tay tươi mới, chả quế, nem chua nướng và nước mắm chua ngọt Bình Định",
        "price": 25000,
        "available": True
    },

    # --- DANH MỤC: ĐỒ UỐNG ---
    "M005": {
        "name": "Trà đào cam sả",
        "category": "Đồ uống",
        "description": "Trà đào thơm nức hương sả tươi và cam vàng mọng nước, kèm miếng đào giòn",
        "price": 20000,
        "available": True
    },
    "M019": {
        "name": "Trà tắc mật ong khổng lồ",
        "category": "Đồ uống",
        "description": "Trà lài đậm vị kết hợp nước cốt tắc tươi và mật ong hoa rừng ngọt thanh sảng khoái",
        "price": 15000,
        "available": True
    },
    "M020": {
        "name": "Trà sữa trân châu đường đen",
        "category": "Đồ uống",
        "description": "Trà sữa béo thơm kết hợp trân châu thủ công dẻo dai đượm vị đường đen",
        "price": 25000,
        "available": True
    },
    "M021": {
        "name": "Cà phê sữa đá pha phin",
        "category": "Đồ uống",
        "description": "Cà phê Robusta đậm chất Tây Nguyên pha cùng sữa đặc thơm béo",
        "price": 18000,
        "available": True
    },
    "M022": {
        "name": "Nước ép dưa hấu tươi",
        "category": "Đồ uống",
        "description": "Dưa hấu tươi nguyên chất 100% mát lạnh, không đường hóa học",
        "price": 22000,
        "available": True
    },

    # --- DANH MỤC: HEALTHY & SALAD ---
    "M023": {
        "name": "Salad ức gà sốt mè rang",
        "category": "Healthy",
        "description": "Ức gà áp chảo xé nhỏ kèm xà lách tươi, cà chua bi, ngô ngọt và sốt mè rang Nhật Bản",
        "price": 39000,
        "available": True
    },
    "M024": {
        "name": "Poke cá hồi sốt Teriyaki",
        "category": "Healthy",
        "description": "Cơm gạo lứt ăn kèm cá hồi Nauy tươi, bơ sáp, rong biển và trứng cá chuồn",
        "price": 55000,
        "available": True
    }
}


# 2. BẢNG GIÁ VẬN CHUYỂN (SHIPPING FEES)
# Bao gồm cả mã khu vực A/B/C/D và địa danh thực tế tại TP. Quy Nhơn
SHIPPING_FEES = {
    # Mã khu vực quy ước (cho kịch bản kiểm thử)
    "Khu vực A": 15000,
    "Khu vực B": 20000,
    "Khu vực C": 25000,
    "Khu vực D": 30000,

    # Các địa danh và phường thực tế tại TP. Quy Nhơn, Bình Định
    "KTX ĐH Quy Nhơn": 10000,
    "Đại học Quy Nhơn": 12000,
    "Đường Nguyễn Huệ": 15000,
    "Đường Lê Duẩn": 15000,
    "Phường Lê Lợi": 15000,
    "Phường Trần Phú": 15000,
    "Phường Nguyễn Văn Cừ": 15000,
    "Phường Ngô Mây": 15000,
    "Phường Lý Thường Kiệt": 15000,
    "Phường Ghềnh Ráng": 20000,
    "Phường Đống Đa": 20000,
    "Phường Quang Trung": 20000,
    "Phường Thị Nại": 20000,
    "Phường Nhơn Bình": 25000,
    "Phường Nhơn Phú": 25000,
    "Khu kinh tế Nhơn Hội": 35000,
    "Xã Nhơn Lý": 45000,
    "Xã Nhơn Hải": 50000,
}


# 3. THÔNG TIN ĐƠN HÀNG (ORDERS)
ORDERS = {
    "DH001": {
        "customer_name": "Nguyễn Văn An",
        "items": [
            {
                "menu_id": "M001",
                "quantity": 2
            },
            {
                "menu_id": "M005",
                "quantity": 1
            }
        ],
        "delivery_area": "Khu vực A",
        "status": "Đang giao",
        "total_amount": 90000
    },

    "DH002": {
        "customer_name": "Trần Thị Bình",
        "items": [
            {
                "menu_id": "M002",
                "quantity": 1
            }
        ],
        "delivery_area": "Khu vực B",
        "status": "Đang chuẩn bị",
        "total_amount": 60000
    },

    "DH003": {
        "customer_name": "Lê Văn Cường",
        "items": [
            {
                "menu_id": "M004",
                "quantity": 2
            }
        ],
        "delivery_area": "Khu vực C",
        "status": "Đã giao",
        "total_amount": 75000
    },

    "DH004": {
        "customer_name": "Võ Nguyễn Thành Tín",
        "items": [
            {
                "menu_id": "M007",
                "quantity": 1
            },
            {
                "menu_id": "M019",
                "quantity": 1
            }
        ],
        "delivery_area": "KTX ĐH Quy Nhơn",
        "status": "Đang giao",
        "total_amount": 70000
    },

    "DH005": {
        "customer_name": "Phạm Minh Hoàng",
        "items": [
            {
                "menu_id": "M002",
                "quantity": 2
            }
        ],
        "delivery_area": "Phường Nguyễn Văn Cừ",
        "status": "Đã giao",
        "total_amount": 95000
    },

    "DH006": {
        "customer_name": "Đỗ Quỳnh Nga",
        "items": [
            {
                "menu_id": "M011",
                "quantity": 1
            },
            {
                "menu_id": "M022",
                "quantity": 1
            }
        ],
        "delivery_area": "Phường Lê Lợi",
        "status": "Đang chuẩn bị",
        "total_amount": 72000
    },

    "DH007": {
        "customer_name": "Hoàng Văn Tuấn",
        "items": [
            {
                "menu_id": "M004",
                "quantity": 3
            },
            {
                "menu_id": "M021",
                "quantity": 2
            }
        ],
        "delivery_area": "Phường Ghềnh Ráng",
        "status": "Tài xế đang đến quán",
        "total_amount": 131000
    },

    "DH008": {
        "customer_name": "Nguyễn Bích Ngọc",
        "items": [
            {
                "menu_id": "M023",
                "quantity": 1
            },
            {
                "menu_id": "M005",
                "quantity": 1
            }
        ],
        "delivery_area": "Đường Lê Duẩn",
        "status": "Đã giao",
        "total_amount": 74000
    },

    "DH009": {
        "customer_name": "Lê Quốc Bảo",
        "items": [
            {
                "menu_id": "M016",
                "quantity": 2
            },
            {
                "menu_id": "M019",
                "quantity": 2
            }
        ],
        "delivery_area": "Phường Ngô Mây",
        "status": "Đã hủy",
        "total_amount": 125000
    },

    "DH010": {
        "customer_name": "Đặng Thùy Dương",
        "items": [
            {
                "menu_id": "M009",
                "quantity": 1
            },
            {
                "menu_id": "M020",
                "quantity": 1
            }
        ],
        "delivery_area": "Đại học Quy Nhơn",
        "status": "Đang chuẩn bị",
        "total_amount": 77000
    }
}
