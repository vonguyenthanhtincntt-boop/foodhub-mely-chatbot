'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="web-footer">
      <div className="web-container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  background: 'var(--primary)',
                  color: '#fff',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}
              >
                🍛
              </div>
              <span style={{ fontSize: '18px', fontWeight: 900, color: 'var(--primary)' }}>
                FoodHub Delivery
              </span>
            </div>
            <p style={{ fontSize: '12px', lineHeight: 1.6, marginBottom: '12px' }}>
              Nền tảng đặt món ăn trực tuyến hàng đầu tại TP. Quy Nhơn. Giao nhanh 20 phút, món nóng hổi tận tay sinh viên và cư dân.
            </p>
            <div style={{ fontSize: '12px', color: 'var(--text-main)' }}>
              📍 Chi nhánh: Nguyễn Huệ, P. An Phú, TP. Quy Nhơn, Tỉnh Bình Định<br />
              📞 Tổng đài CSKH: 1900 6868 (24/7) • Email: support@foodhub.vn
            </div>
          </div>

          <div>
            <div className="footer-col-title">Về FoodHub</div>
            <div className="footer-links">
              <a href="#about" onClick={(e) => e.preventDefault()}>Giới thiệu công ty</a>
              <a href="#terms" onClick={(e) => e.preventDefault()}>Quy chế hoạt động sàn</a>
              <a href="#privacy" onClick={(e) => e.preventDefault()}>Chính sách bảo mật</a>
              <a href="#complaints" onClick={(e) => e.preventDefault()}>Giải quyết khiếu nại</a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Dành Cho Đối Tác</div>
            <div className="footer-links">
              <a href="#merchant" onClick={(e) => e.preventDefault()}>Đăng ký Nhà hàng Quán ăn</a>
              <a href="#driver" onClick={(e) => e.preventDefault()}>Đăng ký Tài xế giao đồ ăn</a>
              <a href="#app" onClick={(e) => e.preventDefault()}>Ứng dụng FoodHub Merchant</a>
              <a href="#safety" onClick={(e) => e.preventDefault()}>Quy chuẩn an toàn thực phẩm</a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Phương Thức Thanh Toán</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
              <span style={{ background: '#F1F5F9', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, color: '#A50064' }}>
                🟣 Ví MoMo
              </span>
              <span style={{ background: '#F1F5F9', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, color: '#EE0033' }}>
                🔴 Viettel Money
              </span>
              <span style={{ background: '#F1F5F9', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, color: '#0068FF' }}>
                🔵 ZaloPay
              </span>
              <span style={{ background: '#F1F5F9', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                💳 Visa / Master
              </span>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 700 }}>
              🔒 Chứng nhận bảo mật PCI-DSS &amp; SSL 256-bit
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FoodHub Delivery. Phiên bản web chuyển đổi sang Next.js + React + TypeScript + Tailwind CSS.</span>
          <span>Thiết kế tương tác Người - Máy (HCI) • Phát triển cho TP. Quy Nhơn</span>
        </div>
      </div>
    </footer>
  );
}

