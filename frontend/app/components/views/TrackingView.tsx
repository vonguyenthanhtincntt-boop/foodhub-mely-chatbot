'use client';

import React from 'react';
import { useApp } from '../../../context/AppContext';

export default function TrackingView() {
  const { activeOrder, openReviewModal, showToast } = useApp();

  return (
    <div className="tracking-container-web">
      {/* Top Banner Status */}
      <div className="tracking-status-banner">
        <div>
          <span className="tracking-badge-active">🛵 TÀI XẾ ĐANG GIAO HÀNG</span>
          <h2 style={{ fontSize: '20px', fontWeight: 900, color: 'var(--text-main)', marginTop: '6px' }}>
            Dự kiến giao đến trong {activeOrder.eta}
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Shipper đang di chuyển từ <strong>{activeOrder.restaurant}</strong> đến <strong>{activeOrder.destination}</strong>
          </p>
        </div>
        <div className="tracking-pin-box">
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Mã nhận hàng (PIN):</div>
          <div className="tracking-pin-code">{activeOrder.pin}</div>
        </div>
      </div>

      <div className="tracking-content-grid">
        {/* Left: Live GPS Map Simulator */}
        <div className="gps-map-box">
          <div className="gps-map-inner">
            {/* SVG Visual Simulated Map of Quy Nhon */}
            <svg
              viewBox="0 0 600 360"
              style={{ width: '100%', height: '100%', display: 'block', background: '#F1F5F9' }}
            >
              {/* Roads / Street Grid in Quy Nhon */}
              <rect x="0" y="0" width="600" height="360" fill="#E2E8F0" />
              {/* Coastal Sea representation */}
              <path d="M0,0 L600,0 L600,70 L0,50 Z" fill="#BAE6FD" />
              <text x="30" y="40" fill="#0284C7" fontSize="12" fontWeight="800">
                🌊 BIỂN XUÂN DIỆU - TP. QUY NHƠN
              </text>

              {/* Main Streets */}
              <line x1="50" y1="90" x2="550" y2="90" stroke="#CBD5E1" strokeWidth="18" />
              <text x="60" y="86" fill="#64748B" fontSize="10" fontWeight="700">
                Đường Xuân Diệu
              </text>

              <line x1="50" y1="170" x2="550" y2="170" stroke="#CBD5E1" strokeWidth="22" />
              <text x="60" y="165" fill="#64748B" fontSize="10" fontWeight="700">
                Đường Nguyễn Huệ
              </text>

              <line x1="50" y1="260" x2="550" y2="260" stroke="#CBD5E1" strokeWidth="20" />
              <text x="60" y="255" fill="#64748B" fontSize="10" fontWeight="700">
                Đường Lê Duẩn
              </text>

              <line x1="140" y1="70" x2="140" y2="340" stroke="#CBD5E1" strokeWidth="16" />
              <line x1="320" y1="70" x2="320" y2="340" stroke="#CBD5E1" strokeWidth="20" />
              <text x="325" y="320" fill="#64748B" fontSize="10" fontWeight="700">
                Đường An Dương Vương
              </text>
              <line x1="480" y1="70" x2="480" y2="340" stroke="#CBD5E1" strokeWidth="16" />

              {/* Route Path (Animated Dash) */}
              <path
                d="M 140 170 L 320 170 L 320 260 L 460 260"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="6"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />

              {/* Origin Marker (Quán Cơm Tấm Sài Gòn 39) */}
              <circle cx="140" cy="170" r="14" fill="#3B82F6" />
              <text x="140" y="175" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">
                🏪
              </text>
              <rect x="70" y="125" width="140" height="26" rx="4" fill="#1E293B" opacity="0.9" />
              <text x="140" y="142" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                Quán Cơm Tấm Sài Gòn 39
              </text>

              {/* Moving Shipper Marker (Live position) */}
              <g transform="translate(320, 215)">
                <circle cx="0" cy="0" r="22" fill="rgba(238, 77, 45, 0.25)">
                  <animate attributeName="r" values="16;28;16" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="16" fill="var(--primary)" />
                <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="14">
                  🛵
                </text>
              </g>

              {/* Destination Marker (KTX ĐH Quy Nhơn) */}
              <circle cx="460" cy="260" r="14" fill="var(--accent-green)" />
              <text x="460" y="265" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">
                📍
              </text>
              <rect x="390" y="285" width="140" height="26" rx="4" fill="#1E293B" opacity="0.9" />
              <text x="460" y="302" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                KTX ĐH Quy Nhơn (B3)
              </text>
            </svg>

            {/* Floating Live Telemetry Badge */}
            <div className="gps-live-telemetry">
              <span className="live-dot-pulse"></span>
              <span>GPS Trực Tuyến • Tốc độ: 24 km/h • Cách bạn 450m</span>
            </div>
          </div>
        </div>

        {/* Right: Driver Info & Stepper */}
        <div className="tracking-sidebar-card">
          {/* Driver Info Profile */}
          <div className="driver-card-box">
            <div className="driver-avatar-wrap">
              <span style={{ fontSize: '36px' }}>{activeOrder.driver.avatar}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-main)' }}>
                {activeOrder.driver.name}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {activeOrder.driver.vehicle}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--accent-amber)', fontWeight: 700, marginTop: '2px' }}>
                ⭐ {activeOrder.driver.rating} • Shipper 5 sao xuất sắc
              </div>
            </div>
          </div>

          {/* Action buttons (Call & Chat) */}
          <div className="driver-quick-actions">
            <button
              className="btn-driver-action"
              onClick={() => showToast(`Đang gọi đến shipper: ${activeOrder.driver.phone}`, '📞')}
            >
              <span>📞</span> Gọi Điện
            </button>
            <button
              className="btn-driver-action"
              onClick={() => showToast('Mở hộp thoại nhắn tin nhanh với shipper', '💬')}
            >
              <span>💬</span> Nhắn Tin
            </button>
          </div>

          {/* 4-Step Delivery Progress Stepper */}
          <div className="tracking-stepper-box">
            <h4 style={{ fontSize: '13px', fontWeight: 800, marginBottom: '14px' }}>
              Trạng Thái Đơn Hàng #{activeOrder.id}
            </h4>

            <div className="stepper-list">
              {activeOrder.timeline.map((step, idx) => {
                const isCompleted = step.completed ?? step.done ?? false;
                const isCurrent = step.current ?? step.active ?? false;
                return (
                  <div
                    key={step.step || idx}
                    className={`stepper-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                  >
                    <div className="stepper-circle">
                      {isCompleted ? '✓' : (step.step ?? idx + 1)}
                    </div>
                    <div className="stepper-text">
                      <div className="stepper-title">
                        {step.title}{' '}
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
                          ({step.time})
                        </span>
                      </div>
                      {step.desc && <div className="stepper-desc">{step.desc}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Confirm Button */}
          <button
            className="btn-checkout-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
            onClick={openReviewModal}
          >
            ✓ Đã Nhận Hàng &amp; Đánh Giá Ngay (+200 Xu)
          </button>
        </div>
      </div>
    </div>
  );
}

