'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';

export default function CheckoutView() {
  const {
    cart,
    user,
    driverTip,
    setDriverTip,
    selectedPayment,
    setPayment,
    appliedVouchers,
    useCoins,
    toggleCoins,
    handlePlaceOrder,
    navigate,
    formatVND
  } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const rawShippingFee = 15000;
  const shippingDiscount = appliedVouchers.freeship || 15000;
  const foodDiscount = appliedVouchers.food || 20000;
  const coinsDiscount = useCoins ? (appliedVouchers.coins || 2000) : 0;
  const totalDiscount = shippingDiscount + foodDiscount + coinsDiscount;

  const finalTotal = Math.max(
    0,
    subtotal + rawShippingFee - shippingDiscount - foodDiscount - coinsDiscount + driverTip
  );

  return (
    <div className="checkout-layout-grid">
      {/* Left Column: Delivery & Payment Details */}
      <div className="checkout-main-col">
        {/* Delivery Address Card */}
        <div className="checkout-card">
          <div className="checkout-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px', color: 'var(--primary)' }}>📍</span>
              <span className="checkout-card-title">Địa Chỉ Nhận Hàng</span>
            </div>
            <button
              className="checkout-change-link"
              onClick={() => navigate('profile')}
            >
              Thay đổi
            </button>
          </div>

          <div className="delivery-info-box">
            <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-main)' }}>
              {user.name} • {user.phone}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-main)', marginTop: '4px' }}>
              {user.address}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--primary)', marginTop: '4px', fontWeight: 600 }}>
              Ghi chú cho shipper: Giao tại sảnh nhà B3, gọi trước khi đến 5 phút
            </div>
          </div>
        </div>

        {/* Order Items Card */}
        <div className="checkout-card">
          <div className="checkout-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>🍛</span>
              <span className="checkout-card-title">
                Quán Cơm Tấm Sài Gòn 39 - Nguyễn Huệ
              </span>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {cart.length} món
            </span>
          </div>

          <div className="checkout-items-list">
            {cart.map((item, idx) => (
              <div key={idx} className="checkout-item-row">
                <div style={{ fontSize: '28px' }}>{item.image}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 700 }}>{item.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.note}</div>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>x{item.quantity}</div>
                <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text-main)' }}>
                  {formatVND(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Tip Selection Card */}
        <div className="checkout-card">
          <div className="checkout-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>🛵</span>
              <span className="checkout-card-title">Thưởng Thêm Cho Bác Tài (Tip)</span>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 700 }}>
              💚 100% gửi trọn cho shipper
            </span>
          </div>
          <div className="tip-options-grid">
            {[
              { amt: 0, label: 'Không tip' },
              { amt: 5000, label: '+5.000đ' },
              { amt: 10000, label: '+10.000đ' },
              { amt: 15000, label: '+15.000đ' },
            ].map((t) => (
              <button
                key={t.amt}
                className={`tip-btn ${driverTip === t.amt ? 'active' : ''}`}
                onClick={() => setDriverTip(t.amt)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Method Selection Card */}
        <div className="checkout-card">
          <div className="checkout-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>💳</span>
              <span className="checkout-card-title">Phương Thức Thanh Toán</span>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 700 }}>
              🔒 Bảo mật 256-bit
            </span>
          </div>

          <div className="payment-methods-list">
            {[
              {
                id: 'momo',
                icon: '🟣',
                name: 'Ví MoMo (Khuyên dùng)',
                desc: 'Đã liên kết ví 0912 ••• 678 • Số dư 250.000đ • Hoàn 5% Xu',
                badge: 'Tặng 5 Voucher',
              },
              {
                id: 'cash',
                icon: '💵',
                name: 'Tiền mặt khi nhận hàng (COD)',
                desc: 'Thanh toán trực tiếp cho shipper khi giao đồ ăn tận tay',
              },
              {
                id: 'viettel',
                icon: '🔴',
                name: 'Viettel Money',
                desc: 'Thanh toán trực tiếp qua tài khoản ViettelPay liên kết',
              },
              {
                id: 'card',
                icon: '💳',
                name: 'Thẻ ATM Nội Địa / Visa / Mastercard',
                desc: 'Miễn phí quẹt thẻ • Hỗ trợ tất cả ngân hàng Việt Nam',
              },
            ].map((p) => (
              <label
                key={p.id}
                className={`payment-option-row ${selectedPayment === p.id ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <input
                  type="radio"
                  name="payment_choice"
                  checked={selectedPayment === p.id}
                  onChange={() => setPayment(p.id)}
                />
                <span style={{ fontSize: '24px' }}>{p.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 800 }}>{p.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.desc}</div>
                </div>
                {p.badge && <span className="payment-badge">{p.badge}</span>}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Smart Stacking Voucher & Price Summary */}
      <div className="checkout-sidebar-col">
        {/* Smart Stacking Voucher Box */}
        <div className="voucher-stacking-box">
          <div className="voucher-stack-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>🎟️</span>
              <span style={{ fontSize: '14px', fontWeight: 800 }}>Gộp Voucher Thông Minh</span>
            </div>
            <span className="voucher-count-pill">3 Mã Đã Chọn</span>
          </div>

          <div className="voucher-stack-list">
            <div className="voucher-stack-item">
              <span style={{ fontSize: '18px' }}>⚡</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Freeship 15.000đ</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  Mã: FREESHIP15K • Tự động áp dụng
                </div>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--accent-green)' }}>
                -{formatVND(shippingDiscount)}
              </span>
            </div>

            <div className="voucher-stack-item">
              <span style={{ fontSize: '18px' }}>🍛</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Giảm Giá Quán Ăn 20.000đ</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  Mã: COMNGON39 • Đơn từ 50.000đ
                </div>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary)' }}>
                -{formatVND(foodDiscount)}
              </span>
            </div>

            <div className="voucher-stack-item">
              <span style={{ fontSize: '18px' }}>🪙</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Dùng 2.000 Xu FoodPay</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  Số dư hiện tại: {user.rewardPoints} xu
                </div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={useCoins}
                  onChange={(e) => toggleCoins(e.target.checked)}
                />
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 800,
                    color: useCoins ? 'var(--accent-amber)' : 'var(--text-muted)',
                  }}
                >
                  -{formatVND(coinsDiscount)}
                </span>
              </label>
            </div>
          </div>

          <div className="voucher-total-saved">
            <span>Tiết kiệm thông minh:</span>
            <span style={{ fontSize: '15px', fontWeight: 900 }}>-{formatVND(totalDiscount)}</span>
          </div>
        </div>

        {/* Detailed Price Breakdown */}
        <div className="checkout-summary-box">
          <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '14px' }}>
            Chi Tiết Thanh Toán
          </h3>

          <div className="summary-calc-rows">
            <div className="summary-calc-row">
              <span>Tổng tiền món ({cart.length} món):</span>
              <span>{formatVND(subtotal)}</span>
            </div>
            <div className="summary-calc-row">
              <span>Phí giao hàng (1.2 km):</span>
              <span>{formatVND(rawShippingFee)}</span>
            </div>
            <div className="summary-calc-row discount-row">
              <span>Giảm giá phí vận chuyển:</span>
              <span>-{formatVND(shippingDiscount)}</span>
            </div>
            <div className="summary-calc-row discount-row">
              <span>Voucher giảm giá món ăn:</span>
              <span>-{formatVND(foodDiscount)}</span>
            </div>
            {useCoins && (
              <div className="summary-calc-row discount-row">
                <span>Dùng xu tích lũy FoodPay:</span>
                <span>-{formatVND(coinsDiscount)}</span>
              </div>
            )}
            {driverTip > 0 && (
              <div className="summary-calc-row">
                <span>Tiền tip cho tài xế:</span>
                <span>+{formatVND(driverTip)}</span>
              </div>
            )}
          </div>

          <div className="summary-final-total">
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Tổng thanh toán:</div>
              <div style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 700 }}>
                Đã tiết kiệm -{formatVND(totalDiscount)}
              </div>
            </div>
            <div className="final-total-num">{formatVND(finalTotal)}</div>
          </div>

          <button
            className="btn-place-order"
            onClick={handlePlaceOrder}
          >
            <span>Xác Nhận Đặt Đơn • {formatVND(finalTotal)}</span>
            <span>›</span>
          </button>
        </div>
      </div>
    </div>
  );
}

