import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BottomNav from '../../components/BottomNav/BottomNav';
import { RESTAURANTS } from '../../data/restaurants';
import './MapPage.css';

// GPS를 못 구했을 때 쓰는 기본 좌표 (서울시청)
const DEFAULT_CENTER = { lat: 37.5665, lng: 126.978 };

/** 지도 canvas 밖 버튼에서 지도를 조작하기 위한 헬퍼 (react-leaflet 인스턴스는 <MapContainer> 안에서만 접근 가능) */
function RecenterButton({ center }) {
  const map = useMap();
  return (
    <button
      type="button"
      className="map-page__zoom"
      aria-label="내 위치로 이동"
      onClick={() => map.flyTo(center, 17)}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="2.4" fill="#FF6B4A" />
        <path
          d="M9 1.5V4M9 14V16.5M16.5 9H14M4 9H1.5"
          stroke="#1E1E1E"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

function pinIcon(r, isSelected) {
  const html = `
    <span class="map-pin__badge">
      <span class="map-pin__emoji">${r.emoji}</span>
      <span class="map-pin__count">${r.count}</span>
      ${r.hot ? '<span class="map-pin__hot">🔥</span>' : ''}
    </span>
    <span class="map-pin__stem"></span>
    <span class="map-pin__label">${r.name}</span>
  `;
  return L.divIcon({
    html,
    className: `map-pin${isSelected ? ' map-pin--selected' : ''}`,
    iconSize: [90, 80],
    iconAnchor: [45, 40],
  });
}

const meIcon = L.divIcon({
  html: '<span class="map-page__me-dot"></span>',
  className: 'map-page__me',
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export default function MapPage({ onSelectRestaurant, onShowList, onTabChange }) {
  const [center, setCenter] = useState(null);
  const [locationDenied, setLocationDenied] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!navigator.geolocation) {
      setCenter(DEFAULT_CENTER);
      setLocationDenied(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {
        setCenter(DEFAULT_CENTER);
        setLocationDenied(true);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  const restaurants = useMemo(() => {
    if (!center) return [];
    return RESTAURANTS.map((r) => ({
      ...r,
      lat: center.lat + r.dLat,
      lng: center.lng + r.dLng,
    }));
  }, [center]);

  const visibleRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return restaurants;
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.menuName.toLowerCase().includes(q)
    );
  }, [restaurants, query]);

  const selected = restaurants.find((r) => r.id === selectedId);

  return (
    <PhoneFrame
      header={
        <div className="map-page__header">
          <div className="map-page__title-row">
            <div>
              <p className="map-page__title">어디서 같이 먹을까요? 🍽️</p>
              <p className="map-page__subtitle">먹고 싶은 음식점을 골라 밥친구를 찾아보세요.</p>
            </div>
            <button type="button" className="map-page__list-btn" onClick={onShowList}>
              📋 리스트
            </button>
          </div>
          <label className="map-page__search">
            <span className="map-page__search-icon">🔍</span>
            <input
              type="text"
              placeholder="음식점 또는 메뉴 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
      }
      nav={<BottomNav active="" onChange={onTabChange} />}
    >
      <div className="map-page__canvas">
        {!center ? (
          <div className="map-page__loading">
            <span className="map-page__loading-spinner" />
            <p>내 위치를 확인하는 중...</p>
          </div>
        ) : (
          <>
            <MapContainer
              center={center}
              zoom={17}
              zoomControl={false}
              className="map-page__gl"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                className="map-page__tiles"
              />
              <Marker position={center} icon={meIcon} />
              {visibleRestaurants.map((r) => (
                <Marker
                  key={r.id}
                  position={{ lat: r.lat, lng: r.lng }}
                  icon={pinIcon(r, selectedId === r.id)}
                  eventHandlers={{ click: () => setSelectedId(r.id) }}
                />
              ))}
              <RecenterButton center={center} />
            </MapContainer>

            {locationDenied && (
              <div className="map-page__notice">
                📍 위치 접근이 제한되어 기본 위치(서울시청)로 표시하고 있어요.
              </div>
            )}
          </>
        )}

        {selected && (
          <>
            <button
              type="button"
              className="map-page__backdrop"
              aria-label="닫기"
              onClick={() => setSelectedId(null)}
            />
            <div className="sheet">
              <span className="sheet__handle" />
              <div className="sheet__header">
                <span className="sheet__icon">{selected.emoji}</span>
                <div className="sheet__meta">
                  <div className="sheet__name-row">
                    <p className="sheet__name">{selected.name}</p>
                    {selected.hot && <span className="sheet__hot-badge">🔥 인기</span>}
                  </div>
                  <p className="sheet__sub">
                    {selected.category} · ⭐{selected.rating} · 📍{selected.distance}
                  </p>
                </div>
              </div>

              <div className="sheet__menu-row">
                <div>
                  <p className="sheet__menu-label">대표 메뉴</p>
                  <p className="sheet__menu-name">{selected.menuName}</p>
                </div>
                <span className="sheet__menu-price">{selected.price}</span>
              </div>

              <div className="sheet__highlight">
                <p className="sheet__highlight-text">
                  🔥 현재 {selected.count}명이 여기서 밥친구를 찾고 있어요
                </p>
                <div className="sheet__avatars">
                  {selected.avatars.map((a, i) => (
                    <span key={i} className="sheet__avatar">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="sheet__cta"
                onClick={() => onSelectRestaurant?.(selected)}
              >
                이 음식점 밥친구 보기 →
              </button>
            </div>
          </>
        )}
      </div>
    </PhoneFrame>
  );
}
