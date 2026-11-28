'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import { ViewType } from '../../types';

export default function SubNav() {
  const { currentView, navigate } = useApp();

  const tabs: { view: ViewType; icon: string; label: string }[] = [
    { view: 'home', icon: '🏠', label: 'Trang Chủ Ẩm Thực' },
    { view: 'merchant', icon: '🏪', label: 'Quán Cơm Tấm Sài Gòn 39 (Hot)' },
    { view: 'checkout', icon: '💳', label: 'Đặt Hàng & Thanh Toán' },
    { view: 'tracking', icon: '🛵', label: 'Theo Dõi Shipper GPS (Live)' },
    { view: 'orders', icon: '📋', label: 'Quản Lý Đơn (5 Tabs)' },
    { view: 'vouchers', icon: '🎟️', label: 'Gộp Voucher (Smart Stacking)' },
    { view: 'profile', icon: '🟣', label: 'Ví MoMo & Tài Khoản' },
  ];

  return (
    <nav className="web-subnav">
      <div className="web-container subnav-content">
        <div className="subnav-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.view}
              className={`subnav-tab-btn ${currentView === tab.view ? 'active' : ''}`}
              onClick={() => navigate(tab.view)}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        <button
          style={{
            border: '1px dashed var(--primary)',
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            fontSize: '12px',
            fontWeight: 700,
            padding: '6px 14px',
            borderRadius: '20px',
            cursor: 'pointer',
          }}
          onClick={() => navigate('vouchers')}
        >
          ⚡ Gộp 3 Voucher tiết kiệm -37.000đ
        </button>
      </div>
    </nav>
  );
}

