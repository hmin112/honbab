import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import './LandingPage.css';

const STATS = [
  { emoji: '👥', value: '2,847 명', label: '오늘 접속한 메이트' },
  { emoji: '🍽️', value: '12,560 번', label: '누적 성사된 매칭' },
];

const FEATURES = [
  { emoji: '🎲', title: '실시간 랜덤 매칭', desc: '내 선호 정보 기반으로 빠르게 이어집니다.' },
  { emoji: '📍', title: '인기 음식점에서 만나기', desc: '자주 가는 매장과 지역에서 메이트를 구해보세요.' },
];

export default function LandingPage({ onStart, onLogin }) {
  return (
    <PhoneFrame
      header={
        <header className="landing__header">
          <div className="landing__brand">
            <div className="landing__logo">
              <span className="landing__logo-emoji">🍱</span>
            </div>
            <span className="landing__brand-name">랜덤 밥친구</span>
          </div>
        </header>
      }
    >
      <div className="landing">
        <section className="landing__hero">
          <div className="landing__tag">
            <span>혼밥은 이제 그만! 🙌</span>
          </div>
          <p className="landing__hero-title">오늘 맛있는 식사, 함께할 친구를 만나볼까요?</p>
          <p className="landing__hero-desc">
            내 주변 새로운 밥친구들과 함께 취향에 맞는 맛집을 탐방해보세요.
          </p>
        </section>

        <section className="landing__stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="landing__stat">
              <span className="landing__stat-emoji">{stat.emoji}</span>
              <span className="landing__stat-value">{stat.value}</span>
              <span className="landing__stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="landing__features">
          <p className="landing__features-title">이렇게 만나요 ✨</p>
          {FEATURES.map((f) => (
            <div key={f.title} className="landing__feature">
              <span className="landing__feature-icon">{f.emoji}</span>
              <div className="landing__feature-body">
                <p className="landing__feature-title">{f.title}</p>
                <p className="landing__feature-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="landing__actions">
          <button type="button" className="landing__submit" onClick={onStart}>
            시작하기
          </button>
          <div className="landing__login-link">
            <span>이미 계정이 있나요?</span>
            <button type="button" onClick={onLogin}>
              로그인하기
            </button>
          </div>
        </section>
      </div>
    </PhoneFrame>
  );
}
