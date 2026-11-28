'use client';

import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { RESTAURANTS_DATA, SEARCH_TRENDS_DATA } from '../../../data/mockData';

export default function SearchView() {
  const { searchKeyword, setSearchKeyword, quickAddToCart, navigate, formatVND } = useApp();

  const [inputVal, setInputVal] = useState(searchKeyword);
  const [selectedDistance, setSelectedDistance] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchKeyword(inputVal.trim());
    }
  };

  // Filter items matching keyword
  const allDishes = RESTAURANTS_DATA.flatMap((r) =>
    r.menu.map((dish) => ({
      ...dish,
      restaurantName: r.name,
      restaurantId: r.id,
      distance: r.distance,
      rating: r.rating,
    }))
  );

  const filteredDishes = allDishes.filter((dish) => {
    const kw = searchKeyword.toLowerCase();
    const desc = dish.description || dish.desc || '';
    return (
      dish.name.toLowerCase().includes(kw) ||
      desc.toLowerCase().includes(kw) ||
      dish.restaurantName.toLowerCase().includes(kw)
    );
  });

  const displayList = filteredDishes.length > 0 ? filteredDishes : allDishes.slice(0, 6);

  return (
    <div className="search-layout-grid">
      {/* Left Column: Filter Sidebar */}
      <aside className="search-sidebar-box">
        <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px' }}>
          Bộ Lọc Tìm Kiếm
        </h3>

        {/* Distance Filter */}
        <div className="filter-group">
          <div className="filter-title">Khoảng Cách</div>
          {['all', 'near', 'far'].map((d) => (
            <label key={d} className="filter-label">
              <input
                type="radio"
                name="distance_filter"
                checked={selectedDistance === d}
                onChange={() => setSelectedDistance(d)}
              />
              <span>
                {d === 'all' ? 'Tất cả khoảng cách' : d === 'near' ? 'Gần tôi (< 1.5 km)' : 'Dưới 3 km'}
              </span>
            </label>
          ))}
        </div>

        {/* Price Range Filter */}
        <div className="filter-group">
          <div className="filter-title">Mức Giá Món Ăn</div>
          {['all', 'low', 'mid', 'high'].map((p) => (
            <label key={p} className="filter-label">
              <input
                type="radio"
                name="price_filter"
                checked={selectedPrice === p}
                onChange={() => setSelectedPrice(p)}
              />
              <span>
                {p === 'all'
                  ? 'Tất cả mức giá'
                  : p === 'low'
                  ? 'Dưới 30.000đ'
                  : p === 'mid'
                  ? '30.000đ - 60.000đ'
                  : 'Trên 60.000đ'}
              </span>
            </label>
          ))}
        </div>

        {/* Special Offers Filter */}
        <div className="filter-group">
          <div className="filter-title">Ưu Đãi Đặc Biệt</div>
          <label className="filter-label">
            <input type="checkbox" defaultChecked />
            <span>Freeship 0đ</span>
          </label>
          <label className="filter-label">
            <input type="checkbox" defaultChecked />
            <span>Có mã giảm giá quán</span>
          </label>
          <label className="filter-label">
            <input type="checkbox" />
            <span>Quán đối tác thân thiết</span>
          </label>
        </div>
      </aside>

      {/* Right Column: Search Results */}
      <div className="search-main-content">
        {/* Search header & input */}
        <div style={{ marginBottom: '16px' }}>
          <form className="search-input-wrap" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="search-input"
              style={{ width: '100%', fontSize: '14px', padding: '12px 16px' }}
              placeholder="Tìm kiếm món ăn, quán ngon tại Quy Nhơn..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <button type="submit" className="search-btn">
              <span>🔍</span>
              <span>Tìm kiếm</span>
            </button>
          </form>

          {/* Search Trends Tags */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)' }}>
              Xu hướng:
            </span>
            {SEARCH_TRENDS_DATA.map((t) => (
              <span
                key={t.rank}
                style={{
                  background: '#F1F5F9',
                  padding: '4px 10px',
                  borderRadius: '16px',
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setInputVal(t.keyword);
                  setSearchKeyword(t.keyword);
                }}
              >
                {t.keyword} ({t.count})
              </span>
            ))}
          </div>
        </div>

        {/* Search Results Summary */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ fontSize: '15px', fontWeight: 800 }}>
            Kết quả tìm kiếm cho: &ldquo;<span style={{ color: 'var(--primary)' }}>{searchKeyword}</span>&rdquo;
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Tìm thấy {displayList.length} món ngon
          </span>
        </div>

        {/* Dishes Grid */}
        <div className="search-results-grid">
          {displayList.map((dish, idx) => (
            <div key={idx} className="web-food-card" onClick={() => navigate('merchant', { restaurantId: dish.restaurantId })}>
              <div className="food-card-thumb">
                <span className="food-discount-tag">⭐ {dish.rating}</span>
                <span>{dish.image}</span>
              </div>
              <div className="food-card-body">
                <div className="food-card-title">{dish.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  🏪 {dish.restaurantName} • 📍 {dish.distance}
                </div>
                <div className="food-card-prices">
                  <span className="food-price-current">{formatVND(dish.price)}</span>
                  {dish.oldPrice && (
                    <span className="food-price-old">{formatVND(dish.oldPrice)}</span>
                  )}
                </div>
                <button
                  className="btn-quick-add"
                  style={{ marginTop: '8px' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    quickAddToCart(dish.name, dish.price, dish.image, dish.description);
                  }}
                >
                  + Thêm vào giỏ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

