import { useMemo, useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import { RESTAURANTS } from '../../data/restaurants';
import './RestaurantListPage.css';

export default function RestaurantListPage({ onBack, onSelectRestaurant }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RESTAURANTS;
    return RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.menuName.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <PhoneFrame
      header={
        <div className="rl__header">
          <div className="rl__title-row">
            <button type="button" className="rl__back" onClick={onBack} aria-label="뒤로가기">
              ←
            </button>
            <p className="rl__title">음식점 리스트</p>
          </div>
          <label className="rl__search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="음식점 또는 메뉴 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
      }
    >
      <div className="rl__list">
        {filtered.length === 0 && <p className="rl__empty">검색 결과가 없어요.</p>}
        {filtered.map((r) => (
          <button
            key={r.id}
            type="button"
            className="rl__card"
            onClick={() => onSelectRestaurant?.(r)}
          >
            <span className="rl__card-emoji">{r.emoji}</span>
            <div className="rl__card-body">
              <div className="rl__card-name-row">
                <span className="rl__card-name">{r.name}</span>
                {r.hot && <span className="rl__card-hot">🔥 인기</span>}
              </div>
              <p className="rl__card-sub">
                {r.category} · ⭐{r.rating} · 📍{r.distance}
              </p>
            </div>
            <span className="rl__card-badge">🔥 {r.count}명</span>
          </button>
        ))}
      </div>
    </PhoneFrame>
  );
}
