'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';
import {
  CATEGORIES_DATA,
  FLASH_SALE_DATA,
  RESTAURANTS_DATA
} from '../../../data/mockData';

export default function HomeView() {
  const {
    navigate,
    handleCategoryClick,
    quickAddToCart,
    openOptionsModal,
    flashSaleTimer,
    formatVND
  } = useApp();

  return (
    <>
      {/* Hero Banners Section */}
      <section className="hero-banners-grid">
        <div className="main-hero-banner">
          <div>
            <span className="hero-badge">⚡ ĐẠI TIỆC ẨM THỰC QUY NHƠN</span>
            <h1 className="hero-title">
              Đại Tiệc Món Ngon<br />Giảm 50% Toàn Menu
            </h1>
            <p className="hero-desc">
              Miễn phí giao hàng 0đ • Giao nhanh trong 20 phút tận KTX ĐH Quy Nhơn
            </p>
          </div>
          <button className="hero-btn" onClick={() => navigate('merchant')}>
            <span>Đặt Ngay Quán Cơm Tấm Sài Gòn 39</span>
            <span>›</span>
          </button>
        </div>

        <div className="side-banners">
          <div
            className="side-banner-card side-b1"
            onClick={() => navigate('profile')}
            style={{ cursor: 'pointer' }}
          >
            <div>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  background: 'rgba(255,255,255,0.2)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                }}
              >
                VÍ MOMO &amp; VIETTEL
              </span>
              <div style={{ fontSize: '15px', fontWeight: 800, marginTop: '4px' }}>
                Liên Kết Ví Điện Tử
              </div>
              <div style={{ fontSize: '11px', opacity: 0.9 }}>
                Tặng ngay 5 Voucher Freeship 0đ
              </div>
            </div>
            <span style={{ fontSize: '32px' }}>🟣</span>
          </div>

          <div
            className="side-banner-card side-b2"
            onClick={() => navigate('vouchers')}
            style={{ cursor: 'pointer' }}
          >
            <div>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  background: 'rgba(255,255,255,0.2)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                }}
              >
                SMART STACKING
              </span>
              <div style={{ fontSize: '15px', fontWeight: 800, marginTop: '4px' }}>
                Gộp Voucher Thông Minh
              </div>
              <div style={{ fontSize: '11px', opacity: 0.9 }}>
                Tiết kiệm ngay -37.000đ cho mỗi đơn
              </div>
            </div>
            <span style={{ fontSize: '32px' }}>🎟️</span>
          </div>
        </div>
      </section>

      {/* Category Strip */}
      <section className="web-categories-section">
        <div className="web-categories-grid">
          {CATEGORIES_DATA.map((c) => (
            <div
              key={c.id}
              className="web-category-card"
              onClick={() => handleCategoryClick(c.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="web-cat-icon">
                {c.badge && <span className="web-cat-badge">{c.badge}</span>}
                <span>{c.icon}</span>
              </div>
              <span className="web-cat-name">{c.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="web-section-box">
        <div className="web-section-header">
          <div className="web-section-title-wrap">
            <span className="web-section-title">⚡ FLASH SALE 12:00</span>
            <div className="flash-timer-box" id="web-flash-timer">
              {flashSaleTimer}
            </div>
          </div>
          <span
            className="web-section-more-link"
            onClick={() => navigate('search', { keyword: 'Flash Sale' })}
            style={{ cursor: 'pointer' }}
          >
            Xem tất cả ưu đãi ›
          </span>
        </div>

        <div className="flash-sale-grid">
          {FLASH_SALE_DATA.items.map((item) => (
            <div
              key={item.id}
              className="web-food-card"
              onClick={() => navigate('merchant')}
              style={{ cursor: 'pointer' }}
            >
              <div className="food-card-thumb">
                <span className="food-discount-tag">{item.discount}</span>
                <span>{item.image}</span>
              </div>
              <div className="food-card-body">
                <div className="food-card-title">{item.name}</div>
                <div className="food-card-prices">
                  <span className="food-price-current">{formatVND(item.price)}</span>
                  <span className="food-price-old">{formatVND(item.oldPrice)}</span>
                </div>
                <div className="food-sale-progress">
                  <div className="food-sale-bar" style={{ width: `${item.soldPercent}%` }}></div>
                </div>
                <div className="food-sale-label">{item.soldLabel}</div>
                <button
                  className="btn-quick-add"
                  onClick={(e) => {
                    e.stopPropagation();
                    quickAddToCart(item.name, item.price, item.image);
                  }}
                >
                  + Thêm vào giỏ
                </button>
              </div>
            </div>
          ))}

          {/* Extra 4th item: Bánh cuốn */}
          <div
            className="web-food-card"
            onClick={() => navigate('merchant')}
            style={{ cursor: 'pointer' }}
          >
            <div className="food-card-thumb">
              <span className="food-discount-tag">-20%</span>
              <span>🥟</span>
            </div>
            <div className="food-card-body">
              <div className="food-card-title">Bánh Cuốn Chả Nem Nóng Hổi</div>
              <div className="food-card-prices">
                <span className="food-price-current">16.000đ</span>
                <span className="food-price-old">20.000đ</span>
              </div>
              <div className="food-sale-progress">
                <div className="food-sale-bar" style={{ width: '78%' }}></div>
              </div>
              <div className="food-sale-label">🔥 Đã bán 78%</div>
              <button
                className="btn-quick-add"
                onClick={(e) => {
                  e.stopPropagation();
                  openOptionsModal('m3');
                }}
              >
                Tùy chọn món
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Restaurants Showcase */}
      <section className="web-section-box">
        <div className="web-section-header">
          <div>
            <h2 className="web-section-title">
              Quán Ngon Đánh Giá Cao &amp; Được Yêu Thích Tại Quy Nhơn
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Giao hàng siêu tốc trong 20 phút • Freeship đơn từ 50.000đ
            </p>
          </div>
          <span
            className="web-section-more-link"
            onClick={() => navigate('search')}
            style={{ cursor: 'pointer' }}
          >
            Xem thêm 24 quán ›
          </span>
        </div>

        <div className="merchants-grid">
          {RESTAURANTS_DATA.map((rest) => (
            <div
              key={rest.id}
              className="merchant-card-web"
              onClick={() => navigate('merchant', { restaurantId: rest.id })}
              style={{ cursor: 'pointer' }}
            >
              <div className="merchant-cover-thumb">
                <span className="merchant-cover-badge">FREESHIP 0Đ</span>
                <span>🍛</span>
              </div>
              <div className="merchant-web-body">
                <div className="merchant-web-name">{rest.name}</div>
                <div className="merchant-web-meta">
                  <span style={{ fontWeight: 700, color: 'var(--accent-amber)' }}>
                    ⭐ {rest.rating}
                  </span>
                  <span>({rest.reviewCount})</span>
                  <span>•</span>
                  <span>📍 {rest.distance}</span>
                  <span>•</span>
                  <span>⏱️ {rest.deliveryTime}</span>
                </div>
                <div className="merchant-web-tags">
                  {rest.promotions.map((p, idx) => (
                    <span key={idx} className="promo-pill">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

