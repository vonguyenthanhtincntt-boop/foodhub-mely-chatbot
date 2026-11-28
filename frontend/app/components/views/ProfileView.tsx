'use client';

import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { WALLETS_DATA } from '../../../data/mockData';

export default function ProfileView() {
  const { user, saveUserProfile, showToast, formatVND } = useApp();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [gender, setGender] = useState(user.gender || 'Nam');
  const [birthday, setBirthday] = useState(user.birthday || '2003-08-15');
  const [address, setAddress] = useState(user.address);

  const [faceIdEnabled, setFaceIdEnabled] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserProfile(name, email, phone);
  };

  return (
    <div className="profile-layout-grid">
      {/* Left Column: Profile Sidebar */}
      <aside className="profile-sidebar-card">
        <div className="profile-avatar-box">
          <div className="profile-avatar-circle">{user.avatar}</div>
          <h3 style={{ fontSize: '16px', fontWeight: 800, marginTop: '8px' }}>{user.name}</h3>
          <span className="profile-tier-badge">{user.tier}</span>
        </div>

        {/* Balance summary */}
        <div className="profile-wallet-summary">
          <div className="wallet-summary-item">
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Số Dư FoodPay:</span>
            <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--primary)' }}>
              {formatVND(user.foodPayBalance)}
            </span>
          </div>
          <div className="wallet-summary-item" style={{ borderLeft: '1px solid var(--border-card)', paddingLeft: '12px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Xu Thưởng:</span>
            <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--accent-amber)' }}>
              🪙 {user.rewardPoints}
            </span>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <div className="profile-menu-nav">
          <a href="#info" className="profile-menu-link active" onClick={(e) => e.preventDefault()}>
            <span>👤</span> Thông Tin Cá Nhân
          </a>
          <a href="#wallets" className="profile-menu-link" onClick={(e) => e.preventDefault()}>
            <span>🟣</span> Quản Lý Ví MoMo &amp; Ngân Hàng
          </a>
          <a href="#security" className="profile-menu-link" onClick={(e) => e.preventDefault()}>
            <span>🔒</span> Bảo Mật &amp; Face ID
          </a>
          <a href="#address" className="profile-menu-link" onClick={(e) => e.preventDefault()}>
            <span>📍</span> Sổ Địa Chỉ Nhận Hàng (KTX Quy Nhơn)
          </a>
        </div>
      </aside>

      {/* Right Column: Form & Linked Wallets */}
      <div className="profile-main-box">
        {/* Form: Hồ Sơ Người Dùng */}
        <div className="profile-section-card">
          <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '16px' }}>
            Hồ Sơ Của Tôi (Thông Tin Tài Khoản)
          </h3>

          <form onSubmit={handleSave}>
            <div className="form-group-row">
              <label className="form-label">Họ và Tên:</label>
              <input
                type="text"
                className="form-input"
                id="web-user-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group-row">
              <label className="form-label">Số Điện Thoại:</label>
              <input
                type="text"
                className="form-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group-row">
              <label className="form-label">Địa Chỉ Email:</label>
              <input
                type="email"
                className="form-input"
                id="web-user-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group-row">
              <label className="form-label">Giới Tính:</label>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="gender"
                    value="Nam"
                    checked={gender === 'Nam'}
                    onChange={() => setGender('Nam')}
                  />
                  <span>Nam</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="gender"
                    value="Nữ"
                    checked={gender === 'Nữ'}
                    onChange={() => setGender('Nữ')}
                  />
                  <span>Nữ</span>
                </label>
              </div>
            </div>

            <div className="form-group-row">
              <label className="form-label">Ngày Sinh:</label>
              <input
                type="date"
                className="form-input"
                value={birthday}
                onChange={(e) => setBirthday(e.target.value)}
              />
            </div>

            <div className="form-group-row">
              <label className="form-label">Địa Chỉ Mặc Định:</label>
              <input
                type="text"
                className="form-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button type="submit" className="btn-save-profile">
                Lưu Thay Đổi Hồ Sơ
              </button>
            </div>
          </form>
        </div>

        {/* Section: Linked Wallets (Screen 17) */}
        <div className="profile-section-card" style={{ marginTop: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 800 }}>
                Ví Điện Tử &amp; Phương Thức Thanh Toán (Screen 17)
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                Thanh toán một chạm an toàn và tích lũy điểm thưởng FoodPay
              </p>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: 700 }}>
              🔒 Bảo mật SSL 256-bit
            </span>
          </div>

          <div className="wallets-list-grid">
            {WALLETS_DATA.map((w) => (
              <div key={w.id} className="wallet-item-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: w.color,
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 900,
                      textAlign: 'center',
                      lineHeight: 1.1,
                    }}
                  >
                    {w.id.toUpperCase().slice(0, 4)}
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 800 }}>{w.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      Tài khoản: {w.account}
                    </div>
                  </div>
                </div>

                <div>
                  {w.isLinked ? (
                    <span
                      style={{
                        background: 'var(--accent-green-light)',
                        color: 'var(--accent-green)',
                        fontSize: '11px',
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: '12px',
                      }}
                    >
                      ✓ Đã liên kết
                    </span>
                  ) : (
                    <button
                      className="btn-order-action secondary"
                      style={{ padding: '4px 10px', fontSize: '11px' }}
                      onClick={() => showToast(`Bắt đầu liên kết ${w.name}`)}
                    >
                      + Liên kết ngay
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Biometric Security Switch */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px',
              background: '#F8FAFC',
              borderRadius: '10px',
              marginTop: '16px',
            }}
          >
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800 }}>
                Xác Thực Sinh Trắc Học (Face ID / Vân Tay)
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                Bảo vệ tài khoản và thanh toán nhanh không cần nhập mật khẩu
              </div>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={faceIdEnabled}
                onChange={(e) => {
                  setFaceIdEnabled(e.target.checked);
                  showToast(
                    e.target.checked
                      ? 'Đã bật xác thực Face ID!'
                      : 'Đã tắt xác thực Face ID!'
                  );
                }}
              />
              <span style={{ fontSize: '12px', fontWeight: 700 }}>
                {faceIdEnabled ? 'Đang bật' : 'Đang tắt'}
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

