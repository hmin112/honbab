import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BottomNav from '../../components/BottomNav/BottomNav';
import { RESTAURANTS } from '../../data/restaurants';
import './HomePage.css';

const STATS = [
  { emoji: '👥', value: '2,847', label: '오늘의 밥친구' },
  { emoji: '🍽️', value: '12,560', label: '총 만남' },
];

// 홈 화면의 "인기 밥친구 장소"는 지도 데이터 중 인기(hot) 표시된 곳을 그대로 보여준다.
const POPULAR_PLACES = RESTAURANTS.filter((r) => r.hot);

export default function HomePage({ onRandomMatch, onFindByPlace, onSelectPlace, onTabChange }) {
  return (
    <PhoneFrame nav={<BottomNav active="home" onChange={onTabChange} />}>
      <div className="home">
        {/* 헤더 */}
        <header className="home__header">
          <div className="home__logo">
            <span className="home__logo-emoji">🍱</span>
          </div>
          <div className="home__brand">
            <p className="home__brand-title">랜덤 밥친구</p>
            <p className="home__brand-sub">혼밥은 이제 그만! 🙌</p>
          </div>
        </header>

        {/* 인트로 카드 */}
        <section className="home__intro">
          <p className="home__intro-title">오늘 어떻게 밥친구를 찾을까요?</p>
          <p className="home__intro-desc">두 가지 방법으로 취향에 맞는 밥친구를 만나보세요.</p>
        </section>

        {/* 액션 버튼 */}
        <section className="home__actions">
          <button
            type="button"
            className="home__action home__action--primary"
            onClick={onRandomMatch}
          >
            <span className="home__action-icon">
              <span className="home__action-emoji">🎲</span>
            </span>
            <span className="home__action-body">
              <span className="home__action-title">취향으로 랜덤 매칭</span>
              <span className="home__action-desc">취향 선택 → 매칭 → 상대 발견 → 채팅</span>
            </span>
            <span className="home__action-arrow">›</span>
          </button>

          <button
            type="button"
            className="home__action home__action--outline"
            onClick={onFindByPlace}
          >
            <span className="home__action-icon">
              <span className="home__action-emoji">📍</span>
            </span>
            <span className="home__action-body">
              <span className="home__action-title">음식점에서 밥친구 찾기</span>
              <span className="home__action-desc">지도 → 음식점 선택 → 밥친구 확인 → 채팅</span>
            </span>
            <span className="home__action-arrow">›</span>
          </button>
        </section>

        {/* 통계 */}
        <section className="home__stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="home__stat">
              <span className="home__stat-emoji">{stat.emoji}</span>
              <span className="home__stat-value">{stat.value}</span>
              <span className="home__stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        {/* 인기 밥친구 장소 */}
        <section className="home__popular">
          <p className="home__popular-title">🔥 지금 인기 밥친구 장소</p>
          <ul className="home__popular-list">
            {POPULAR_PLACES.map((place) => (
              <li key={place.id} className="home__place">
                <button
                  type="button"
                  className="home__place-inner"
                  onClick={() => onSelectPlace?.(place)}
                >
                  <span className="home__place-emoji">{place.emoji}</span>
                  <div className="home__place-body">
                    <p className="home__place-name">{place.name}</p>
                    <p className="home__place-cat">{place.category}</p>
                  </div>
                  <div className="home__place-badge">
                    <span className="home__place-badge-emoji">🔥</span>
                    <span className="home__place-badge-count">{place.count}명</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PhoneFrame>
  );
}
