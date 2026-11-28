import {
  UserProfile,
  FoodCategory,
  FlashSaleItem,
  Restaurant,
  Voucher,
  CartItem,
  ActiveOrder,
  Wallet,
  FigmaScreen
} from '../types';

export const USER_DATA: UserProfile = {
  "name": "Võ Nguyễn Thành Tín",
  "email": "tin.vo@gmail.com",
  "phone": "0912 345 678",
  "avatar": "🧑‍💻",
  "tier": "Thành viên Vàng ⭐",
  "gender": "Nam",
  "birthday": "2003-08-15",
  "foodPayBalance": 250000,
  "rewardPoints": 1250,
  "address": "KTX ĐH Quy Nhơn, Phòng 402, Nhà B3, P. An Phú, TP. Quy Nhơn",
  "shortAddress": "KTX ĐH Quy Nhơn, P. An Phú"
};

export const CATEGORIES_DATA: FoodCategory[] = [
  {
    "id": "freeship",
    "name": "Freeship",
    "icon": "⚡",
    "badge": "0đ"
  },
  {
    "id": "voucher",
    "name": "Voucher",
    "icon": "🎟️",
    "badge": "-50%"
  },
  {
    "id": "com_tam",
    "name": "Cơm Tấm",
    "icon": "🍚",
    "badge": "Hot"
  },
  {
    "id": "tra_sua",
    "name": "Trà Sữa",
    "icon": "🥤",
    "badge": "Sale"
  },
  {
    "id": "ga_ran",
    "name": "Gà Rán",
    "icon": "🍗",
    "badge": ""
  },
  {
    "id": "bun_pho",
    "name": "Bún Phở",
    "icon": "🍜",
    "badge": ""
  },
  {
    "id": "healthy",
    "name": "Healthy",
    "icon": "🥗",
    "badge": ""
  },
  {
    "id": "quan_gan",
    "name": "Quán Gần",
    "icon": "🏪",
    "badge": "Gần bạn"
  }
];

export const FLASH_SALE_DATA: { endTime: string; items: FlashSaleItem[] } = {
  "endTime": "01:15:42",
  "items": [
    {
      "id": "fs1",
      "name": "Cơm Tấm Sườn",
      "image": "🍚",
      "oldPrice": 45000,
      "price": 29000,
      "discount": "-35%",
      "soldPercent": 85,
      "soldLabel": "🔥 Đã bán 85%",
      "restaurantId": "rest_1"
    },
    {
      "id": "fs2",
      "name": "Trà Sữa Trân Châu",
      "image": "🥤",
      "oldPrice": 35000,
      "price": 19000,
      "discount": "-45%",
      "soldPercent": 92,
      "soldLabel": "🔥 Sắp cháy hàng",
      "restaurantId": "rest_2"
    },
    {
      "id": "fs3",
      "name": "Phở Bò Tái Lăn",
      "image": "🍜",
      "oldPrice": 50000,
      "price": 35000,
      "discount": "-30%",
      "soldPercent": 60,
      "soldLabel": "🔥 Đã bán 60%",
      "restaurantId": "rest_3"
    }
  ]
};

export const RESTAURANTS_DATA: Restaurant[] = [
  {
    "id": "rest_1",
    "name": "Quán Cơm Tấm Sài Gòn 39 - Nguyễn Huệ",
    "rating": 4.9,
    "reviewCount": 520,
    "distance": "1.1 km",
    "deliveryTime": "20-25 phút",
    "openHours": "06:00 - 22:00",
    "isOpen": true,
    "address": "39 Nguyễn Huệ, TP. Quy Nhơn",
    "tags": [
      "Cơm tấm",
      "Sườn nướng",
      "Ăn trưa"
    ],
    "promotions": [
      "🎟️ Giảm 15k đơn từ 60k",
      "🛵 Freeship 0đ"
    ],
    "isFavorite": true,
    "categories": [
      "Bán chạy (6)",
      "Cơm đĩa (8)",
      "Canh kèm",
      "Nước uống"
    ],
    "menu": [
      {
        "id": "m1",
        "name": "Cơm Tấm Sườn Bì Chả Đặc Biệt",
        "desc": "Sườn nướng tẩm ướp mật ong theo công thức gia truyền, thịt mềm mọng nước, ăn kèm chả trứng vàng ươm, bì thính giòn, dưa chua thanh mát và nước mắm ớt chua ngọt đặc trưng.",
        "price": 45000,
        "oldPrice": 55000,
        "discount": "-18%",
        "rating": 4.9,
        "reviews": "1.2k",
        "sold": "1.2k",
        "image": "🍛",
        "category": "Bán chạy (6)",
        "ingredients": [
          "Sườn nướng",
          "Chả trứng",
          "Bì thính",
          "Mỡ hành"
        ],
        "isPopular": true
      },
      {
        "id": "m2",
        "name": "Cơm Tấm Cốt Lết Trứng Ốp La",
        "desc": "Cốt lết than hoa đậm đà, trứng ốp lòng đào béo ngậy, hạt cơm tấm thơm dẻo, chan mỡ hành tóp mỡ giòn rụm.",
        "price": 38000,
        "oldPrice": 45000,
        "discount": "-15%",
        "rating": 4.8,
        "reviews": "850",
        "sold": "850",
        "image": "🍳",
        "category": "Bán chạy (6)",
        "ingredients": [
          "Cốt lết nướng",
          "Trứng ốp la",
          "Mỡ hành",
          "Đồ chua"
        ],
        "isPopular": true
      },
      {
        "id": "m3",
        "name": "Bánh Cuốn Chả Nem Nóng Hổi",
        "desc": "Bánh tráng tay tươi mới, chả quế, nước mắm ngọt đặc chế pha chuẩn vị Bình Định, giòn tan hành phi.",
        "price": 16000,
        "oldPrice": 20000,
        "discount": "-20%",
        "rating": 4.9,
        "reviews": "4.2k",
        "sold": "4.2k",
        "image": "🥟",
        "category": "Bán chạy (6)",
        "ingredients": [
          "Bánh cuốn",
          "Chả quế",
          "Nem chua",
          "Hành phi"
        ],
        "isPopular": true,
        "hasOptions": true
      },
      {
        "id": "m4",
        "name": "Trà Tắc Mật Ong Khổng Lồ",
        "desc": "Trà lài đậm vị kết hợp nước cốt tắc tươi nguyên chất và mật ong hoa rừng ngọt thanh sảng khoái.",
        "price": 12000,
        "oldPrice": 18000,
        "discount": "-33%",
        "rating": 4.8,
        "reviews": "600",
        "sold": "1.5k",
        "image": "🍹",
        "category": "Nước uống",
        "ingredients": [
          "Trà lài",
          "Tắc tươi",
          "Mật ong"
        ],
        "isPopular": false
      }
    ]
  },
  {
    "id": "rest_2",
    "name": "Cơm Tấm Sà Bì Chưởng - Quy Nhơn",
    "rating": 4.9,
    "reviewCount": 1200,
    "distance": "1.2 km",
    "deliveryTime": "15-20 phút",
    "openHours": "07:00 - 21:30",
    "isOpen": true,
    "address": "102 Lê Duẩn, P. Lý Thường Kiệt, TP. Quy Nhơn",
    "tags": [
      "Quán uy tín",
      "Freeship",
      "Sườn cọng"
    ],
    "promotions": [
      "🛵 Freeship đơn 50k",
      "🏷️ Giảm 20K đơn 60K"
    ],
    "isFavorite": false,
    "menu": []
  },
  {
    "id": "rest_3",
    "name": "Cơm Tấm Ba Ghiền - Nguyễn Huệ",
    "rating": 4.7,
    "reviewCount": 850,
    "distance": "2.1 km",
    "deliveryTime": "20-25 phút",
    "openHours": "06:30 - 21:00",
    "isOpen": true,
    "address": "15 Nguyễn Huệ, TP. Quy Nhơn",
    "tags": [
      "Giảm 20k",
      "Cơm sườn mỡ hành"
    ],
    "promotions": [
      "GIẢM 20K"
    ],
    "isFavorite": false,
    "menu": []
  },
  {
    "id": "rest_4",
    "name": "Bếp Cơm Cô Ba - An Phú Thịnh",
    "rating": 4.8,
    "reviewCount": 420,
    "distance": "800m",
    "deliveryTime": "10-15 phút",
    "openHours": "07:00 - 22:00",
    "isOpen": true,
    "address": "Khu đô thị An Phú Thịnh, Quy Nhơn",
    "tags": [
      "Quán mới",
      "Freeship"
    ],
    "promotions": [
      "FREESHIP"
    ],
    "isFavorite": false,
    "menu": []
  }
];

export const VOUCHERS_DATA: Voucher[] = [
  {
    "id": "FREESHIP15",
    "type": "freeship",
    "code": "FREESHIP",
    "title": "Miễn phí vận chuyển 15.000đ",
    "desc": "Áp dụng cho đơn hàng từ 50.000đ",
    "discountValue": 15000,
    "minOrder": 50000,
    "expiry": "Còn 3 ngày nữa",
    "icon": "🛵",
    "isAutoSelected": true,
    "eligible": true
  },
  {
    "id": "FREESHIP30",
    "type": "freeship",
    "code": "SHIP30K",
    "title": "Freeship Extra 30.000đ",
    "desc": "Đơn tối thiểu từ 120.000đ",
    "discountValue": 30000,
    "minOrder": 120000,
    "expiry": "Còn 5 ngày nữa",
    "icon": "⚡",
    "isAutoSelected": false,
    "eligible": false,
    "neededMore": 56000
  },
  {
    "id": "GIAM20K",
    "type": "food",
    "code": "GIAM20K",
    "title": "Mã GIAM20K - Giảm 20.000đ",
    "desc": "Đơn từ 60.000đ • Toàn menu Cơm Tấm",
    "discountValue": 20000,
    "minOrder": 60000,
    "expiry": "Hết hạn trong: 04:32:15",
    "icon": "🏷️",
    "isAutoSelected": true,
    "eligible": true
  },
  {
    "id": "VTMONEY30",
    "type": "food",
    "code": "VTMONEY",
    "title": "Giảm 30.000đ qua Viettel Money",
    "desc": "Dành riêng cho đơn thanh toán bằng Viettel Money",
    "discountValue": 30000,
    "minOrder": 80000,
    "expiry": "Còn 7 ngày",
    "icon": "🎁",
    "isAutoSelected": false,
    "eligible": false,
    "requiresWallet": "Viettel Money"
  },
  {
    "id": "MOMO50",
    "type": "partner",
    "code": "MOMO50",
    "title": "Giảm 50% thanh toán MoMo",
    "desc": "Tối đa 40.000đ cho đơn từ 120.000đ",
    "discountValue": 40000,
    "minOrder": 120000,
    "expiry": "HSD: 30 ngày",
    "icon": "💳",
    "isAutoSelected": false,
    "eligible": false
  }
];

export const INITIAL_CART_DATA: CartItem[] = [
  {
    "id": "m1",
    "name": "Cơm Tấm Sườn Bì Chả Đặc Biệt",
    "note": "Sườn mật ong, nhiều mỡ hành",
    "price": 45000,
    "quantity": 1,
    "image": "🍛"
  },
  {
    "id": "m3",
    "name": "Bánh Cuốn Chả Nem",
    "note": "Nước mắm chua ngọt, ớt vừa",
    "price": 16000,
    "quantity": 1,
    "image": "🥟"
  }
];

export const SUGGESTED_ITEM_DATA: { id: string; name: string; price: number; oldPrice: number; image: string } = {
  "id": "m4",
  "name": "Trà Tắc Mật Ong Khổng Lồ",
  "price": 12000,
  "oldPrice": 18000,
  "image": "🍹"
};

export const ACTIVE_ORDER_DATA: ActiveOrder = {
  "id": "#FD88291",
  "restaurant": "Cơm Tấm Sà Bì Chưởng",
  "restaurantAddress": "102 Lê Duẩn, TP. Quy Nhơn",
  "destination": "KTX ĐH Quy Nhơn (Phòng 402, Nhà B3)",
  "status": "Đang giao",
  "driver": {
    "name": "Nguyễn Văn Hùng",
    "avatar": "👨🏻‍✈️",
    "rating": "★ 4.9 (350+ chuyến)",
    "vehicle": "Honda Wave • 77-B1 582.93",
    "phone": "0988 777 666",
    "speed": "24 km/h"
  },
  "eta": "12:45 (còn 8 phút)",
  "pin": "8829",
  "items": [
    {
      "name": "Cơm sườn bì chả đặc biệt",
      "quantity": 1,
      "price": 45000
    },
    {
      "name": "Trà chanh tắc mật ong",
      "quantity": 1,
      "price": 19000
    }
  ],
  "total": 93000,
  "paymentMethod": "Ví MoMo",
  "timeline": [
    {
      "time": "12:15",
      "title": "Nhà hàng đã tiếp nhận đơn",
      "done": true
    },
    {
      "time": "12:28",
      "title": "Bác tài đã lấy món ăn",
      "done": true
    },
    {
      "time": "12:37",
      "title": "Đang giao đến KTX ĐH Quy Nhơn (Nguyễn Huệ)",
      "active": true,
      "done": false
    },
    {
      "time": "12:45",
      "title": "Giao hàng thành công (Dự kiến)",
      "done": false
    }
  ]
};

export const SEARCH_HISTORY_DATA: string[] = [
  "Cơm tấm sườn",
  "Trà sữa",
  "Bún bò Huế",
  "Gà rán"
];

export const SEARCH_TRENDS_DATA: { rank: number; keyword: string; count: string }[] = [
  {
    "rank": 1,
    "keyword": "Cơm Tấm Sườn Bì Chả",
    "count": "🔥 14.2k tìm"
  },
  {
    "rank": 2,
    "keyword": "Trà Sữa Trân Châu Đường Đen",
    "count": "🔥 9.8k tìm"
  },
  {
    "rank": 3,
    "keyword": "Bún Bò Huế Tái Nạm",
    "count": "7.1k tìm"
  },
  {
    "rank": 4,
    "keyword": "Gà Rán Giòn Cay",
    "count": "5.5k tìm"
  }
];

export const WALLETS_DATA: Wallet[] = [
  {
    "id": "momo",
    "name": "Ví Điện Tử MoMo",
    "logo": "mo<br>mo",
    "color": "#A50064",
    "account": "0912 ••• 678",
    "balance": "450.000đ",
    "isLinked": true,
    "isDefault": true,
    "badge": "Auto-pay"
  },
  {
    "id": "viettel",
    "name": "Viettel Money (ViettelPay)",
    "logo": "VT<br>Money",
    "color": "#EE0033",
    "promo": "🎁 Tặng voucher 50.000đ",
    "desc": "Thanh toán an toàn qua số điện thoại Viettel",
    "isLinked": false
  },
  {
    "id": "zalopay",
    "name": "Ví Điện Tử ZaloPay",
    "logo": "Zalo<br>Pay",
    "color": "#0068FF",
    "promo": "Hoàn 5% xu FoodPay cho mỗi lần đặt món",
    "desc": "Xác thực trong 30 giây qua app Zalo",
    "isLinked": false
  },
  {
    "id": "vnpay",
    "name": "Cổng Thanh Toán VNPay-QR",
    "logo": "VNPAY<br>QR",
    "color": "#005BAA",
    "desc": "Quét mã QR qua 40+ ứng dụng Ngân hàng (VCB, VietinBank, MB...)",
    "isLinked": false
  },
  {
    "id": "visa",
    "name": "Thẻ Quốc Tế (Visa / Mastercard)",
    "logo": "💳",
    "color": "#1E293B",
    "desc": "Bảo mật chuẩn 3D-Secure quốc tế • 0đ phí duy trì",
    "isLinked": false
  }
];

export const SCREENS_LIST_DATA: FigmaScreen[] = [
  {
    "id": 1,
    "code": "01_trang_chu",
    "name": "Trang chủ (Home Screen)",
    "category": "Khám phá & Trang chủ",
    "badge": "Màn 1",
    "svgFile": "screens_svg/screen_01_trang_chu.svg",
    "summary": "Trang chủ với banner khuyến mãi, thanh tìm kiếm, danh mục món ăn, Flash Sale đếm ngược và gợi ý quán ngon đánh giá cao."
  },
  {
    "id": 2,
    "code": "02_dang_ky",
    "name": "Trang đăng ký (Sign Up)",
    "category": "Tài khoản & Đăng nhập",
    "badge": "Màn 2",
    "svgFile": "screens_svg/screen_02_dang_ky.svg",
    "summary": "Form tạo tài khoản mới: họ tên, số điện thoại, email, mật khẩu với nút ẩn hiện và liên kết MXH."
  },
  {
    "id": 3,
    "code": "03_dang_nhap",
    "name": "Trang đăng nhập (Sign In)",
    "category": "Tài khoản & Đăng nhập",
    "badge": "Màn 3",
    "svgFile": "screens_svg/screen_03_dang_nhap.svg",
    "summary": "Đăng nhập nhanh bằng số điện thoại/email, hỗ trợ Face ID / Vân tay và ghi nhớ tài khoản."
  },
  {
    "id": 4,
    "code": "04_tai_khoan",
    "name": "Trang tài khoản của tôi (Profile)",
    "category": "Tài khoản & Ví",
    "badge": "Màn 4",
    "svgFile": "screens_svg/screen_04_tai_khoan.svg",
    "summary": "Hồ sơ người dùng Thành viên Vàng, số dư Ví FoodPay, điểm thưởng đổi quà và menu tiện ích quản lý."
  },
  {
    "id": 5,
    "code": "05_sua_ho_so",
    "name": "Trang sửa hồ sơ (Edit Profile)",
    "category": "Tài khoản & Ví",
    "badge": "Màn 5",
    "svgFile": "screens_svg/screen_05_sua_ho_so.svg",
    "summary": "Cập nhật ảnh đại diện, họ tên, giới tính, ngày sinh nhận quà sinh nhật và số điện thoại đã xác thực."
  },
  {
    "id": 6,
    "code": "06_quan_an",
    "name": "Trang quán ăn (Merchant Detail)",
    "category": "Khám phá & Món ăn",
    "badge": "Màn 6",
    "svgFile": "screens_svg/screen_06_quan_an.svg",
    "summary": "Thông tin quán, đánh giá 4.9⭐, khoảng cách 1.1km, tab danh mục menu và giỏ hàng nổi chân trang."
  },
  {
    "id": 7,
    "code": "07_chi_tiet_mon",
    "name": "Trang chi tiết món (Item Detail)",
    "category": "Khám phá & Món ăn",
    "badge": "Màn 7",
    "svgFile": "screens_svg/screen_07_chi_tiet_mon.svg",
    "summary": "Chi tiết món Cơm Tấm Sườn Bì Chả Đặc Biệt, hình ảnh, thành phần, ghi chú cho đầu bếp và thêm vào giỏ."
  },
  {
    "id": 8,
    "code": "08_ma_giam_gia",
    "name": "Trang Mã giảm giá (Vouchers)",
    "category": "Giỏ hàng & Khuyến mãi",
    "badge": "Màn 8",
    "svgFile": "screens_svg/screen_08_ma_giam_gia.svg",
    "summary": "Kho voucher cá nhân, lọc theo Freeship, giảm món, đối tác ngân hàng và nhập mã ưu đãi nhanh."
  },
  {
    "id": 9,
    "code": "09_dat_hang",
    "name": "Trang Đặt hàng (Checkout)",
    "category": "Giỏ hàng & Thanh toán",
    "badge": "Màn 9",
    "svgFile": "screens_svg/screen_09_dat_hang.svg",
    "summary": "Xác nhận địa chỉ giao KTX Quy Nhơn, chi tiết món ăn, mã voucher, chọn tip tài xế và chọn ví MoMo."
  },
  {
    "id": 10,
    "code": "10_gio_hang",
    "name": "Trang Giỏ hàng (Cart)",
    "category": "Giỏ hàng & Thanh toán",
    "badge": "Màn 10",
    "svgFile": "screens_svg/screen_10_gio_hang.svg",
    "summary": "Danh sách món đã chọn, thanh tiến trình Freeship 15k, gợi ý món gọi kèm và tổng thanh toán."
  },
  {
    "id": 11,
    "code": "11_tim_kiem",
    "name": "Trang Tìm kiếm & Xu hướng (Search & Trends)",
    "category": "Tìm kiếm & Khám phá",
    "badge": "Màn 11",
    "svgFile": "screens_svg/screen_11_tim_kiem.svg",
    "summary": "Lịch sử tìm kiếm gần đây, top xu hướng hôm nay và gợi ý quán ăn phù hợp nhất tại Quy Nhơn."
  },
  {
    "id": 12,
    "code": "12_tuy_chon_mon",
    "name": "Tùy chọn món / Thêm món mới (Modal)",
    "category": "Khám phá & Món ăn",
    "badge": "Màn 12",
    "svgFile": "screens_svg/screen_12_tuy_chon_mon.svg",
    "summary": "Modal bottom-sheet tùy chỉnh topping: chọn độ cay của ớt, loại nước chấm đặc chế và số lượng."
  },
  {
    "id": 13,
    "code": "13_ket_qua_tim_kiem",
    "name": "Kết quả tìm kiếm (Search Results)",
    "category": "Tìm kiếm & Khám phá",
    "badge": "Màn 13",
    "svgFile": "screens_svg/screen_13_ket_qua_tim_kiem.svg",
    "summary": "24 món cơm tấm tìm thấy tại TP. Quy Nhơn, bộ lọc gần tôi, quán uy tín và nút thêm nhanh vào giỏ."
  },
  {
    "id": 14,
    "code": "14_quan_ly_don_hang",
    "name": "Quản lý đơn hàng (Orders - 5 Tabs)",
    "category": "Đơn hàng & Theo dõi",
    "badge": "Màn 14",
    "svgFile": "screens_svg/screen_14_quan_ly_don_hang.svg",
    "summary": "Quản lý đơn hàng theo 5 tab: Đang đến (1), Lịch sử, Deal đã mua, Đánh giá, theo dõi trạng thái món."
  },
  {
    "id": 15,
    "code": "15_theo_doi_don_hang",
    "name": "Chi tiết & Theo dõi đơn hàng (Live Tracking GPS)",
    "category": "Đơn hàng & Theo dõi",
    "badge": "Màn 15",
    "svgFile": "screens_svg/screen_15_theo_doi_don_hang.svg",
    "summary": "Bản đồ GPS mô phỏng đường Nguyễn Huệ - Lê Duẩn, shipper di chuyển 24km/h, mã PIN 8829 và gọi tài xế."
  },
  {
    "id": 16,
    "code": "16_danh_gia_mon_an",
    "name": "Đánh giá đơn hàng & Món ăn (Review & Rating)",
    "category": "Đơn hàng & Đánh giá",
    "badge": "Màn 16",
    "svgFile": "screens_svg/screen_16_danh_gia_mon_an.svg",
    "summary": "Chấm điểm 5 sao tài xế & quán ăn, tải ảnh chụp thực tế, tip thêm cho shipper và nhận ngay 200 Xu FoodPay."
  },
  {
    "id": 17,
    "code": "17_lien_ket_vi_dien_tu",
    "name": "Liên kết ví điện tử (MoMo & Viettel Money)",
    "category": "Tài khoản & Ví",
    "badge": "Màn 17",
    "svgFile": "screens_svg/screen_17_lien_ket_vi_dien_tu.svg",
    "summary": "Quản lý ví điện tử: MoMo, Viettel Money, ZaloPay, VNPay-QR và cài đặt bảo mật Face ID / Thanh toán 1 chạm."
  },
  {
    "id": 18,
    "code": "18_ap_dung_ma_giam_gia",
    "name": "Áp dụng mã giảm giá khi thanh toán (Smart Stacking)",
    "category": "Giỏ hàng & Khuyến mãi",
    "badge": "Màn 18",
    "svgFile": "screens_svg/screen_18_ap_dung_ma_giam_gia.svg",
    "summary": "Thuật toán gộp thông minh: 1 Voucher Freeship (15k) + 1 Voucher Món (20k) + Xu FoodPay (2k) = Tiết kiệm 37.000đ."
  }
];
