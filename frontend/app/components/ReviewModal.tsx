'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ReviewModal() {
  const { isReviewModalOpen, closeReviewModal, submitReview } = useApp();

  const [driverStars, setDriverStars] = useState(5);
  const [foodStars, setFoodStars] = useState(5);
  const [tip, setTip] = useState(5000);
  const [comment, setComment] = useState('Đồ ăn rất ngon và nóng hổi, bác tài giao nhanh và lịch sự!');

  if (!isReviewModalOpen) return null;

  const handleSubmit = () => {
    submitReview(foodStars, comment);
  };

  return (
    <div className="web-modal-backdrop open" onClick={closeReviewModal}>
      <div className="web-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="web-modal-header">
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)' }}>
              Đánh Giá Đơn Hàng #FH9821
            </h3>
            <span style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 700 }}>
              🎁 Nhận ngay +200 Xu FoodPay sau khi gửi
            </span>
          </div>
          <button className="web-modal-close-btn" onClick={closeReviewModal}>
            ✕
          </button>
        </div>

        {/* Driver Section */}
        <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '28px' }}>🛵</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 800 }}>Tài xế: Nguyễn Văn Hùng</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Giao nhanh 18 phút • Honda Wave 77L1-482.91</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', margin: '8px 0' }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                style={{
                  fontSize: '28px',
                  cursor: 'pointer',
                  color: s <= driverStars ? 'var(--accent-amber)' : '#CBD5E1',
                }}
                onClick={() => setDriverStars(s)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Food Section */}
        <div style={{ padding: '12px', background: '#FFF5F1', borderRadius: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '28px' }}>🍛</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 800 }}>Món ăn: Cơm Tấm Sài Gòn 39</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Sườn nướng mềm, mỡ hành béo ngậy</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', margin: '8px 0' }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                style={{
                  fontSize: '28px',
                  cursor: 'pointer',
                  color: s <= foodStars ? 'var(--accent-amber)' : '#CBD5E1',
                }}
                onClick={() => setFoodStars(s)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Tip quick buttons */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
            Thưởng Thêm Cho Bác Tài (Tip)
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {[0, 5000, 10000, 20000].map((t) => (
              <button
                key={t}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: '8px',
                  border: tip === t ? '1.5px solid var(--primary)' : '1px solid var(--border-card)',
                  background: tip === t ? 'var(--primary-light)' : '#FFF',
                  color: tip === t ? 'var(--primary)' : 'var(--text-main)',
                  fontWeight: 700,
                  fontSize: '12px',
                }}
                onClick={() => setTip(t)}
              >
                {t === 0 ? 'Không tip' : `+${t / 1000}k`}
              </button>
            ))}
          </div>
        </div>

        {/* Comment input */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>
            Nhận Xét Chi Tiết
          </div>
          <textarea
            className="search-input"
            style={{ width: '100%', height: '70px', fontSize: '12px', padding: '10px' }}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <button
          className="btn-checkout-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={handleSubmit}
        >
          Gửi Đánh Giá &amp; Nhận Ngay +200 Xu
        </button>
      </div>
    </div>
  );
}

