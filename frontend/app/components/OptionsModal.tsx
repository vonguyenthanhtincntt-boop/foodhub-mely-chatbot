'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function OptionsModal() {
  const { isOptionsModalOpen, closeOptionsModal, confirmAddWithOptions, formatVND } = useApp();

  const [spicyLevel, setSpicyLevel] = useState('Bình thường');
  const [sauce, setSauce] = useState('Nước mắm chua ngọt đặc chế');
  const [customNote, setCustomNote] = useState('');

  if (!isOptionsModalOpen) return null;

  const dishName = 'Bánh Cuốn Chả Nem Nóng Hổi';
  const price = 16000;
  const image = '🥟';

  const handleConfirm = () => {
    const fullNote = `${spicyLevel}, ${sauce}${customNote.trim() ? ` (${customNote.trim()})` : ''}`;
    confirmAddWithOptions(dishName, price, image, fullNote);
  };

  return (
    <div className="web-modal-backdrop open" onClick={closeOptionsModal}>
      <div className="web-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="web-modal-header">
          <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)' }}>
            Tùy Chọn Món Ăn
          </h3>
          <button className="web-modal-close-btn" onClick={closeOptionsModal}>
            ✕
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-card)',
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              width: '70px',
              height: '70px',
              background: '#FFF5F1',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
            }}
          >
            {image}
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)' }}>
              {dishName}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              1 cuốn + nước mắm chua ngọt đặc chế
            </div>
            <div style={{ fontSize: '16px', fontWeight: 900, color: 'var(--primary)', marginTop: '4px' }}>
              {formatVND(price)}
            </div>
          </div>
        </div>

        {/* Option Group 1: Spicy Level */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
            Mức Độ Cay (Chọn 1) <span style={{ color: 'var(--primary)' }}>*</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['Bình thường', 'Cay nhiều', 'Không ớt'].map((lvl) => (
              <label
                key={lvl}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="spicy"
                  value={lvl}
                  checked={spicyLevel === lvl}
                  onChange={() => setSpicyLevel(lvl)}
                />
                <span>{lvl}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Option Group 2: Sauce */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
            Nước Chấm (Chọn 1) <span style={{ color: 'var(--primary)' }}>*</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              'Nước mắm chua ngọt đặc chế',
              'Mắm nêm Bình Định',
              'Xì dầu tỏi ớt',
            ].map((s) => (
              <label
                key={s}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="sauce"
                  value={s}
                  checked={sauce === s}
                  onChange={() => setSauce(s)}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Note input */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
            Ghi Chú Thêm Cho Quán
          </div>
          <input
            type="text"
            className="search-input"
            style={{ width: '100%', fontSize: '13px', padding: '10px 14px' }}
            placeholder="Ví dụ: Để riêng nước mắm, xin thêm rau..."
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
          />
        </div>

        <button
          className="btn-checkout-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={handleConfirm}
        >
          Thêm vào giỏ • {formatVND(price)}
        </button>
      </div>
    </div>
  );
}

