'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';
import { VOUCHERS_DATA } from '../../../data/mockData';

export default function VouchersView() {
  const { navigate, showToast } = useApp();

  return (
    <div className="vouchers-page-container">
      {/* Header Banner */}
      <div className="vouchers-header-banner">
        <div>
          <span className="hero-badge">🎟️ CÔNG NGHỆ SMART STACKING</span>
          <h1 style={{ fontSize: '22px', fontWeight: 900, color: '#fff', marginTop: '6px' }}>
            Kho Mã Giảm Giá &amp; Gộp Voucher Độc Quyền
          </h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', marginTop: '4px' }}>
            Khác với ứng dụng thông thường chỉ dùng được 1 mã, FoodHub cho phép gộp đồng thời 3 tầng ưu đãi!
          </p>
        </div>
        <div className="stacking-calc-pill">
          ⚡ 1 Đơn Gộp 3 Mã = Tiết Kiệm Đến -37.000đ
        </div>
      </div>

      {/* Smart Stacking Algorithm Visual Box */}
      <div className="stacking-demo-card">
        <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '14px', color: 'var(--text-main)' }}>
          Thuật Toán Gộp Mã Thông Minh (3-Tier Voucher Stacking):
        </h3>

        <div className="stacking-steps-grid">
          <div className="stacking-tier-card">
            <div className="tier-number">TẦNG 1</div>
            <div style={{ fontSize: '28px', margin: '6px 0' }}>⚡</div>
            <div style={{ fontSize: '14px', fontWeight: 800 }}>Voucher Vận Chuyển</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Giảm trực tiếp <strong>15.000đ</strong> tiền ship cho shipper
            </div>
          </div>

          <div className="stacking-plus-sign">+</div>

          <div className="stacking-tier-card">
            <div className="tier-number">TẦNG 2</div>
            <div style={{ fontSize: '28px', margin: '6px 0' }}>🍛</div>
            <div style={{ fontSize: '14px', fontWeight: 800 }}>Voucher Quán Ăn</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Giảm trực tiếp <strong>20.000đ</strong> trên tổng hóa đơn món
            </div>
          </div>

          <div className="stacking-plus-sign">+</div>

          <div className="stacking-tier-card">
            <div className="tier-number">TẦNG 3</div>
            <div style={{ fontSize: '28px', margin: '6px 0' }}>🪙</div>
            <div style={{ fontSize: '14px', fontWeight: 800 }}>Xu Thưởng FoodPay</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Trừ thêm <strong>2.000đ</strong> từ điểm tích lũy thành viên
            </div>
          </div>

          <div className="stacking-plus-sign">=</div>

          <div className="stacking-tier-card result-tier">
            <div className="tier-number result">TỔNG CỘNG</div>
            <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--primary)', margin: '8px 0' }}>
              -37.000đ
            </div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent-green)' }}>
              Tiết kiệm tối đa cho mỗi bữa ăn sinh viên!
            </div>
          </div>
        </div>
      </div>

      {/* Available Vouchers List */}
      <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '24px 0 16px', color: 'var(--text-main)' }}>
        Mã Giảm Giá Sẵn Sàng Áp Dụng Cho Bạn ({VOUCHERS_DATA.length})
      </h3>

      <div className="vouchers-grid-list">
        {VOUCHERS_DATA.map((v) => (
          <div key={v.id} className="voucher-ticket-card">
            <div className="ticket-left">
              <span style={{ fontSize: '28px' }}>
                {v.type === 'freeship' ? '⚡' : v.type === 'food' ? '🍛' : '🪙'}
              </span>
              <span className="ticket-type-label">
                {v.type === 'freeship' ? 'FREESHIP' : v.type === 'food' ? 'MÓN NGON' : 'HOÀN XU'}
              </span>
            </div>

            <div className="ticket-right">
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-main)' }}>
                  {v.title}
                </h4>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {v.desc}
                </p>
                <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                  Hạn dùng: {v.expireDate} • Mã: <strong>{v.code}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  className="btn-use-voucher"
                  onClick={() => {
                    showToast(`Đã lưu mã ${v.code} vào giỏ hàng!`);
                    navigate('checkout');
                  }}
                >
                  Dùng Mã Ngay
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

