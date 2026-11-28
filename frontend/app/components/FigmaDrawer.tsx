'use client';

import React from 'react';
import { useApp } from '../../context/AppContext';
import { SCREENS_LIST_DATA } from '../../data/mockData';

export default function FigmaDrawer() {
  const { isFigmaDrawerOpen, toggleFigmaDrawer } = useApp();

  return (
    <>
      {/* Floating Button to open drawer */}
      <button className="figma-toggle-btn" onClick={toggleFigmaDrawer}>
        <span>🎨</span>
        <span>Đối Chiếu 18 Màn Hình Figma Gốc</span>
      </button>

      {/* Aside Drawer */}
      <aside className={`figma-drawer ${isFigmaDrawerOpen ? 'open' : ''}`} id="figma-comparator-drawer">
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px' }}>🎨</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 800 }}>Bộ 18 Màn Hình Figma Master</div>
              <div style={{ fontSize: '11px', color: '#94A3B8' }}>Bản vẽ vector gốc 390x844 px</div>
            </div>
          </div>
          <button
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '18px',
              cursor: 'pointer',
            }}
            onClick={toggleFigmaDrawer}
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          <p style={{ fontSize: '12px', color: '#94A3B8', lineHeight: 1.5 }}>
            Đây là 18 bản thiết kế vector gốc từ tệp Figma mà phiên bản Web này được phát triển chuyển đổi theo:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {SCREENS_LIST_DATA.map((screen) => (
              <div
                key={screen.id}
                style={{
                  background: '#1E293B',
                  borderRadius: '10px',
                  padding: '12px',
                  border: '1px solid #334155',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span
                    style={{
                      background: 'var(--primary)',
                      color: '#fff',
                      fontSize: '10px',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    {screen.badge}
                  </span>
                  <span style={{ fontSize: '11px', color: '#64748B' }}>{screen.category}</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '6px' }}>
                  {screen.name}
                </div>
                <div
                  style={{
                    height: '240px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    background: '#0F172A',
                    border: '1px solid #334155',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/${screen.svgFile}`}
                    alt={screen.name}
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div style={{ fontSize: '11px', color: '#94A3B8', lineHeight: 1.4 }}>
                  {screen.summary}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

