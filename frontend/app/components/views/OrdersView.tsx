'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';

export default function OrdersView() {
  const {
    activeOrderTab,
    setActiveOrderTab,
    activeOrder,
    navigate,
    openReviewModal,
    showToast,
    formatVND
  } = useApp();

  const tabs = [
    { id: 0, label: 'Đang đến (1)' },
    { id: 1, label: 'Lịch sử hoàn thành (12)' },
    { id: 2, label: 'Deal đã mua (3)' },
    { id: 3, label: 'Đánh giá (4)' },
    { id: 4, label: 'Đã hủy (1)' },
  ];

  return (
    <div className="orders-container-web">
      {/* 5-Tab Navigation Strip */}
      <div className="orders-tabs-header">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`order-tab-nav-btn ${activeOrderTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveOrderTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 0: Đang đến (Active Order) */}
      {activeOrderTab === 0 && (
        <div className="order-history-card">
          <div className="order-card-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>🍛</span>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800 }}>{activeOrder.restaurant}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Mã đơn: #{activeOrder.id} • Đặt lúc 12:05 hôm nay
                </div>
              </div>
            </div>
            <span
              style={{
                background: 'var(--primary-light)',
                color: 'var(--primary)',
                fontSize: '12px',
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: '20px',
              }}
            >
              🛵 {activeOrder.status}
            </span>
          </div>

          <div className="order-card-items">
            {activeOrder.items.map((item, idx) => (
              <div key={idx} className="order-card-item-row">
                <span>{item.image} {item.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span>
                <span style={{ fontWeight: 700 }}>{formatVND(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="order-card-foot">
            <div style={{ fontSize: '13px' }}>
              Tổng thanh toán (đã gộp voucher):{' '}
              <strong style={{ fontSize: '16px', color: 'var(--primary)' }}>
                {typeof activeOrder.total === 'number' ? formatVND(activeOrder.total) : activeOrder.total}
              </strong>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className="btn-order-action secondary"
                onClick={() => navigate('tracking')}
              >
                🛵 Theo Dõi Trực Tiếp
              </button>
              <button
                className="btn-order-action primary"
                onClick={openReviewModal}
              >
                ✓ Đã Nhận &amp; Đánh Giá (+200 Xu)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Lịch sử hoàn thành */}
      {activeOrderTab === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="order-history-card">
            <div className="order-card-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px' }}>🥤</span>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 800 }}>
                    Trà Sữa Phúc Long Quy Nhơn
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    Mã đơn: #FH8810 • 10/11/2026 15:30
                  </div>
                </div>
              </div>
              <span
                style={{
                  background: 'var(--accent-green-light)',
                  color: 'var(--accent-green)',
                  fontSize: '12px',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '20px',
                }}
              >
                ✓ Giao thành công
              </span>
            </div>
            <div className="order-card-items">
              <div className="order-card-item-row">
                <span>🥤 Trà Sữa Ô Long Hoàng Gia (Size L, 50% đường)</span>
                <span>x2</span>
                <span style={{ fontWeight: 700 }}>70.000đ</span>
              </div>
            </div>
            <div className="order-card-foot">
              <div style={{ fontSize: '13px' }}>
                Tổng tiền:{' '}
                <strong style={{ fontSize: '16px', color: 'var(--primary)' }}>55.000đ</strong>{' '}
                <span style={{ fontSize: '11px', color: 'var(--accent-green)' }}>(-15k Freeship)</span>
              </div>
              <button
                className="btn-order-action primary"
                onClick={() => {
                  showToast('Đã thêm lại các món vào giỏ hàng!');
                  navigate('merchant');
                }}
              >
                Mua Lại Đơn Này
              </button>
            </div>
          </div>

          <div className="order-history-card">
            <div className="order-card-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px' }}>🦐</span>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 800 }}>
                    Bánh Xèo Tôm Nhảy Cô Năm
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    Mã đơn: #FH7732 • 08/11/2026 18:45
                  </div>
                </div>
              </div>
              <span
                style={{
                  background: 'var(--accent-green-light)',
                  color: 'var(--accent-green)',
                  fontSize: '12px',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '20px',
                }}
              >
                ✓ Giao thành công
              </span>
            </div>
            <div className="order-card-items">
              <div className="order-card-item-row">
                <span>🦐 Bánh Xèo Tôm Nhảy Giòn Rụm</span>
                <span>x4</span>
                <span style={{ fontWeight: 700 }}>64.000đ</span>
              </div>
            </div>
            <div className="order-card-foot">
              <div style={{ fontSize: '13px' }}>
                Tổng tiền:{' '}
                <strong style={{ fontSize: '16px', color: 'var(--primary)' }}>49.000đ</strong>
              </div>
              <button
                className="btn-order-action primary"
                onClick={() => {
                  showToast('Đã thêm lại các món vào giỏ hàng!');
                  navigate('merchant');
                }}
              >
                Mua Lại Đơn Này
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Deal đã mua */}
      {activeOrderTab === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="order-history-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span
                  style={{
                    background: 'var(--accent-amber)',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '4px',
                  }}
                >
                  DEAL 1K
                </span>
                <h4 style={{ fontSize: '15px', fontWeight: 800, marginTop: '4px' }}>
                  E-Voucher Cơm Tấm Sườn Mật Ong 1.000đ
                </h4>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Hạn sử dụng: 30/11/2026 • Áp dụng tại Quán Cơm Tấm Sài Gòn 39
                </div>
              </div>
              <button
                className="btn-order-action primary"
                onClick={() => {
                  showToast('Đã áp dụng mã Deal 1k vào đơn hàng!');
                  navigate('merchant');
                }}
              >
                Dùng Ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Đánh giá */}
      {activeOrderTab === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="order-history-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontSize: '14px', fontWeight: 800 }}>Quán Cơm Tấm Sài Gòn 39</div>
              <span style={{ color: 'var(--accent-amber)', fontWeight: 800 }}>★★★★★ 5.0</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '4px 0' }}>
              &ldquo;Cơm tấm sườn nướng rất thơm và mềm, nước mắm pha xuất sắc. Shipper giao đồ ăn còn nóng bốc khói!&rdquo;
            </p>
            <div style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 700 }}>
              ✓ Đã nhận thưởng +200 Xu vào Ví FoodPay
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Đã hủy */}
      {activeOrderTab === 4 && (
        <div className="order-history-card">
          <div className="order-card-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>🍜</span>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800 }}>Quán Bún Chả Hà Nội Phố</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Mã đơn: #FH6501 • 05/11/2026
                </div>
              </div>
            </div>
            <span
              style={{
                background: '#FEE2E2',
                color: 'var(--accent-red)',
                fontSize: '12px',
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: '20px',
              }}
            >
              ✕ Đã hủy đơn
            </span>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
            Lý do: Bạn đã hủy đơn do thay đổi địa chỉ nhận hàng • Đã hoàn tiền 100% về Ví MoMo
          </div>
        </div>
      )}
    </div>
  );
}

