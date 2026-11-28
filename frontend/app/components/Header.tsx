'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const {
    user,
    cart,
    navigate,
    showToast,
    searchKeyword,
    setSearchKeyword
  } = useApp();

  const [inputVal, setInputVal] = useState(searchKeyword);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchKeyword(inputVal.trim());
      navigate('search', { keyword: inputVal.trim() });
    }
  };

  return (
    <header className="web-header">
      {/* Top Bar */}
      <div className="web-topbar">
        <div className="web-container topbar-content">
          <div className="topbar-left">
            <span>Ứng dụng Đặt Món Trực Tuyến Quy Nhơn</span>
            <span>•</span>
            <span style={{ color: 'var(--primary)' }}>⚡ Giao nhanh 20 phút tận KTX ĐH Quy Nhơn</span>
          </div>
          <div className="topbar-right">
            <span>🌐 Tiếng Việt</span>
            <span>•</span>
            <span>📞 Hotline: 1900 6868</span>
            <span>•</span>
            <span style={{ cursor: 'pointer' }} onClick={() => showToast('Trung tâm trợ giúp FoodHub')}>❓ Trợ giúp</span>
          </div>
        </div>
      </div>

      {/* Main Header Content */}
      <div className="web-container main-header-content">
        {/* Logo */}
        <div
          className="brand-logo"
          onClick={() => navigate('home')}
          style={{ cursor: 'pointer' }}
          role="button"
          tabIndex={0}
        >
          <div className="brand-logo-icon">🍛</div>
          <div>
            <div className="brand-logo-text">FoodHub</div>
            <div className="brand-logo-sub">DELIVERY • QUY NHƠN</div>
          </div>
        </div>

        {/* Location Picker */}
        <div
          className="location-picker-btn"
          onClick={() => showToast(`Địa chỉ giao hiện tại: ${user.shortAddress || user.address}`)}
          style={{ cursor: 'pointer' }}
          role="button"
        >
          <span style={{ fontSize: '18px', color: 'var(--primary)' }}>📍</span>
          <div style={{ overflow: 'hidden' }}>
            <div className="loc-label">Giao Đến Địa Chỉ</div>
            <div className="loc-text">{user.shortAddress || 'KTX ĐH Quy Nhơn, P. An Phú'}</div>
          </div>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: '2px' }}>▼</span>
        </div>

        {/* Center Search Box */}
        <div className="header-search-box">
          <form className="search-input-wrap" onSubmit={handleSearch}>
            <input
              type="text"
              id="header-search-input"
              className="search-input"
              placeholder="Tìm món ngon, cơm tấm, trà sữa, quán ăn tại Quy Nhơn..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <button type="submit" className="search-btn">
              <span>🔍</span>
              <span>Tìm kiếm</span>
            </button>
          </form>
          <div className="search-suggestions">
            <span style={{ fontWeight: 700 }}>Gợi ý:</span>
            <span
              className="search-sug-item"
              onClick={() => {
                setInputVal('Cơm tấm sườn');
                navigate('search', { keyword: 'Cơm tấm sườn' });
              }}
            >
              Cơm tấm sườn
            </span>
            <span>•</span>
            <span
              className="search-sug-item"
              onClick={() => {
                setInputVal('Trà sữa trân châu');
                navigate('search', { keyword: 'Trà sữa trân châu' });
              }}
            >
              Trà sữa trân châu
            </span>
            <span>•</span>
            <span
              className="search-sug-item"
              onClick={() => {
                setInputVal('Bún bò Huế');
                navigate('search', { keyword: 'Bún bò Huế' });
              }}
            >
              Bún bò Huế
            </span>
            <span>•</span>
            <span
              className="search-sug-item"
              onClick={() => {
                setInputVal('Gà rán');
                navigate('search', { keyword: 'Gà rán' });
              }}
            >
              Gà rán
            </span>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="header-nav-actions">
          {/* Vouchers */}
          <div
            className="header-action-item"
            onClick={() => navigate('vouchers')}
            title="Kho voucher & mã giảm giá"
            role="button"
          >
            <span className="header-action-icon">🎟️</span>
            <span>Ưu đãi</span>
          </div>

          {/* Orders */}
          <div
            className="header-action-item"
            onClick={() => navigate('orders')}
            title="Đơn hàng của tôi"
            role="button"
          >
            <span className="header-action-icon">
              📋
              <span className="header-badge">1</span>
            </span>
            <span>Đơn hàng</span>
          </div>

          {/* Cart */}
          <div
            className="header-action-item"
            onClick={() => navigate('merchant')}
            title="Giỏ hàng của bạn"
            role="button"
          >
            <span className="header-action-icon">
              🛒
              <span className="header-badge" id="header-cart-badge">
                {totalCartCount}
              </span>
            </span>
            <span>Giỏ hàng</span>
          </div>

          {/* User Profile Dropdown Button */}
          <div
            className="header-user-btn"
            onClick={() => navigate('profile')}
            role="button"
          >
            <div className="header-user-avatar">{user.avatar || '🧑‍💻'}</div>
            <span style={{ fontSize: '13px', fontWeight: 700 }} id="header-user-name">
              {user.name}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

