import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import './MatchCompletePage.css';

const DEFAULT_PARTNER = {
  emoji: '🧑',
  name: '민트초코',
  age: 23,
  food: '일식',
  matchRate: 82,
  interests: [
    { label: '🎬 영화', matched: true },
    { label: '✈️ 여행', matched: false },
    { label: '🍜 맛집', matched: false },
  ],
  commonInterests: ['🎬 영화'],
};

export default function MatchCompletePage({ partner = DEFAULT_PARTNER, onBack, onStartChat }) {
  return (
    <PhoneFrame
      header={
        <div className="mc__header">
          <button type="button" className="mc__back" onClick={onBack} aria-label="뒤로가기">
            ←
          </button>
          <p className="mc__eyebrow">✨ 매칭 완료!</p>
          <p className="mc__title">밥친구를 찾았어요 🎉</p>
        </div>
      }
      nav={
        <div className="mc__footer">
          <button type="button" className="mc__btn mc__btn--primary" onClick={onStartChat}>
            💬 채팅하기
          </button>
        </div>
      }
    >
      <div className="mc__body">
        <div className="mc__profile-card">
          <div className="mc__profile-banner">
            <span className="mc__avatar">{partner.emoji}</span>
            <div className="mc__profile-meta">
              <p className="mc__profile-name">{partner.name}</p>
              <p className="mc__profile-age">{partner.age}세</p>
            </div>
            <span className="mc__match-badge">🔥 취향 일치</span>
          </div>

          <div className="mc__profile-info">
            <div className="mc__info-row">
              <span className="mc__info-label">🍣 좋아하는 음식</span>
              <span className="mc__info-value">{partner.food}</span>
            </div>
            <p className="mc__interest-label">🎯 관심사</p>
            <div className="mc__tag-row">
              {partner.interests.map((tag) => (
                <span
                  key={tag.label}
                  className={`mc__tag${tag.matched ? ' mc__tag--match' : ''}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mc__common">
          <p className="mc__common-title">🤝 우리의 공통 관심사</p>
          <div className="mc__common-tags">
            {partner.commonInterests.map((label) => (
              <span key={label} className="mc__common-tag">
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mc__rate-card">
          <span className="mc__rate-icon">⚡</span>
          <div className="mc__rate-body">
            <p className="mc__rate-label">취향 일치율</p>
            <div className="mc__rate-track">
              <div className="mc__rate-fill" style={{ width: `${partner.matchRate}%` }} />
            </div>
          </div>
          <span className="mc__rate-percent">{partner.matchRate}%</span>
        </div>
      </div>
    </PhoneFrame>
  );
}
