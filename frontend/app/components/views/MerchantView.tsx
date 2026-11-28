'use client';

import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { RESTAURANTS_DATA, SUGGESTED_ITEM_DATA } from '../../../data/mockData';

export default function MerchantView() {
  const {
    activeRestaurantId,
    cart,
    quickAddToCart,
    updateCartQty,
    addUpsellItem,
    openOptionsModal,
    navigate,
    formatVND
  } = useApp();

  const [activeTab, setActiveTab] = useState('best_seller');

  const restaurant =
    RESTAURANTS_DATA.find((r) => r.id === activeRestaurantId) || RESTAURANTS_DATA[0];

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="merchant-layout-grid">
      {/* Left Column: Merchant Details & Menu */}
      <div className="merchant-main-col">
        {/* Merchant Header Hero */}
        <div className="merchant-header-box">
          <div className="merchant-header-top">
            <div className="merchant-avatar-big">🍛</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="merchant-badge-verified">✓ QUÁN XÁC THỰC FOODHUB</span>
                <span className="merchant-badge-freeship">FREESHIP 0Đ</span>
              </div>
              <h1 className="merchant-title">{restaurant.name}</h1>
              <p className="merchant-address">📍 {restaurant.address}</p>
              <div className="merchant-stats">
                <span style={{ color: 'var(--accent-amber)', fontWeight: 800 }}>
                  ⭐ {restaurant.rating}
                </span>
                <span>({restaurant.reviewCount}+ đánh giá tích cực)</span>
                <span>•</span>
                <span>📍 {restaurant.distance}</span>
                <span>•</span>
                <span>⏱️ {restaurant.deliveryTime}</span>
                <span>•</span>
                <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>
                  🟢 Đang mở cửa (06:00 - 21:00)
                </span>
              </div>
            </div>
          </div>

          <div className="merchant-promo-banner">
            <span style={{ fontSize: '18px' }}>🎟️</span>
            <div style={{ fontSize: '12px' }}>
              <strong>Ưu Đãi Độc Quyền Quy Nhơn:</strong> Nhập mã{' '}
              <span style={{ color: 'var(--primary)', fontWeight: 800 }}>COMNGON39</span> giảm 20k •
              Freeship đơn từ 50.000đ • Tích lũy 10% Xu FoodPay
            </div>
          </div>
        </div>

        {/* Category Tabs Strip */}
        <div className="menu-category-tabs">
          {[
            { id: 'best_seller', label: '🔥 Món Bán Chạy Nhất' },
            { id: 'com_dia', label: '🍛 Cơm Tấm Đĩa Lớn' },
            { id: 'canh_mon', label: '🥣 Canh & Ăn Kèm' },
            { id: 'nuoc_uong', label: '🥤 Trà & Nước Uống' },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`menu-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Dishes List */}
        <div className="menu-dishes-grid">
          {restaurant.menu.map((dish) => (
            <div key={dish.id} className="menu-dish-card">
              <div className="dish-thumb-box">
                {dish.isBestSeller && <span className="dish-bestseller-tag">BÁN CHẠY</span>}
                <span style={{ fontSize: '42px' }}>{dish.image}</span>
              </div>
              <div className="dish-content-box">
                <div className="dish-name">{dish.name}</div>
                <div className="dish-desc">{dish.description || dish.desc}</div>
                <div className="dish-foot">
                  <div className="dish-price-wrap">
                    <span className="dish-price">{formatVND(dish.price)}</span>
                    {dish.oldPrice && (
                      <span className="dish-old-price">{formatVND(dish.oldPrice)}</span>
                    )}
                  </div>
                  {dish.id === 'm3' ? (
                    <button
                      className="btn-add-dish"
                      onClick={() => openOptionsModal(dish.id)}
                    >
                      Tùy chọn món
                    </button>
                  ) : (
                    <button
                      className="btn-add-dish"
                      onClick={() =>
                        quickAddToCart(dish.name, dish.price, dish.image, dish.description || dish.desc)
                      }
                    >
                      + Thêm
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Sticky Cart Panel (ShopeeFood Standard) */}
      <div className="merchant-sidebar-col">
        <div className="sticky-cart-box">
          <div className="sticky-cart-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>🛒</span>
              <span style={{ fontSize: '15px', fontWeight: 800 }}>Giỏ Hàng Của Bạn</span>
            </div>
            <span
              style={{
                background: 'var(--primary)',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '12px',
              }}
            >
              {totalCartCount} món
            </span>
          </div>

          {/* Cart Items List */}
          <div className="sticky-cart-items">
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>🛒</div>
                <div style={{ fontSize: '13px' }}>Giỏ hàng của bạn đang trống</div>
                <div style={{ fontSize: '11px', marginTop: '4px' }}>
                  Hãy chọn các món ngon bên thực đơn nhé
                </div>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={idx} className="sticky-cart-item">
                  <div style={{ fontSize: '24px' }}>{item.image}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="sticky-item-name">{item.name}</div>
                    <div className="sticky-item-note">{item.note}</div>
                    <div className="sticky-item-price">{formatVND(item.price * item.quantity)}</div>
                  </div>
                  <div className="sticky-item-stepper">
                    <button className="cart-step-btn" onClick={() => updateCartQty(idx, -1)}>
                      -
                    </button>
                    <span style={{ fontSize: '12px', fontWeight: 700 }}>{item.quantity}</span>
                    <button className="cart-step-btn" onClick={() => updateCartQty(idx, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Upsell Item Banner */}
          <div className="cart-upsell-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>{SUGGESTED_ITEM_DATA.image}</span>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 800 }}>{SUGGESTED_ITEM_DATA.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 700 }}>
                  {formatVND(SUGGESTED_ITEM_DATA.price)}{' '}
                  <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                    {formatVND(SUGGESTED_ITEM_DATA.oldPrice)}
                  </span>
                </div>
              </div>
            </div>
            <button className="btn-upsell-add" onClick={addUpsellItem}>
              + Thêm 10k
            </button>
          </div>

          {/* Freeship Progress */}
          <div style={{ padding: '12px 14px', background: '#F8FAFC', borderTop: '1px solid var(--border-card)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '6px' }}>
              <span style={{ color: 'var(--accent-green)' }}>⚡ Đã đạt điều kiện Freeship 15k!</span>
              <span>100%</span>
            </div>
            <div style={{ height: '6px', background: '#E2E8F0', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', background: 'var(--accent-green)' }}></div>
            </div>
          </div>

          {/* Summary & Checkout Action */}
          <div className="sticky-cart-footer">
            <div className="cart-total-row">
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Tổng thanh toán:</span>
              <span className="cart-total-val">{formatVND(totalAmount)}</span>
            </div>
            <button
              className="btn-checkout-primary"
              disabled={cart.length === 0}
              style={cart.length === 0 ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
              onClick={() => navigate('checkout')}
            >
              <span>Tiến Hành Đặt Đơn ›</span>
              <span>{formatVND(totalAmount)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

