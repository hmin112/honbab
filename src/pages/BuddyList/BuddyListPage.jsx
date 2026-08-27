import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import './BuddyListPage.css';

const BUDDIES = [
  {
    id: 'mintchoco',
    emoji: '🧑',
    name: '민트초코',
    age: 23,
    style: '😊 편하게',
    rate: 82,
    interests: ['🎬 영화', '✈️ 여행', '🍜 맛집'],
  },
  {
    id: 'travel',
    emoji: '👩',
    name: '여행갈래',
    age: 24,
    style: '💬 수다스럽게',
    rate: 76,
    interests: ['✈️ 여행', '🎵 음악', '🍜 맛집'],
  },
  {
    id: 'wannagohome',
    emoji: '🧒',
    name: '집가고싶다',
    age: 22,
    style: '🤫 조용하게',
    rate: 69,
    interests: ['🎮 게임', '🎬 영화', '📚 학교생활'],
  },
];

export default function BuddyListPage({
  restaurant = { emoji: '🍜', name: '홍콩반점', count: 4 },
  onBack,
  onRequestSent,
}) {
  const [confirmTarget, setConfirmTarget] = useState(null);

  return (
    <PhoneFrame
      overlay={
        confirmTarget && (
          <>
            <button
              type="button"
              className="bl__backdrop"
              aria-label="닫기"
              onClick={() => setConfirmTarget(null)}
            />
            <div className="confirm-sheet">
              <span className="confirm-sheet__handle" />
              <p className="confirm-sheet__title">
                {confirmTarget.name}님과 {restaurant.name}에서 같이 먹을까요?
              </p>

              <div className="confirm-sheet__summary">
                <div className="confirm-sheet__row">
                  <span className="confirm-sheet__row-emoji">{restaurant.emoji}</span>
                  <span className="confirm-sheet__row-text">{restaurant.name}</span>
                </div>
                <div className="confirm-sheet__row">
                  <span className="confirm-sheet__row-emoji">{confirmTarget.emoji}</span>
                  <span className="confirm-sheet__row-text">
                    {confirmTarget.name} · {confirmTarget.age}세
                  </span>
                </div>
                <div className="confirm-sheet__row">
                  <span className="confirm-sheet__row-emoji">🔥</span>
                  <span className="confirm-sheet__row-text">
                    취향 일치 {confirmTarget.rate}%
                  </span>
                </div>
              </div>

              <div className="confirm-sheet__actions">
                <button
                  type="button"
                  className="confirm-sheet__btn confirm-sheet__btn--primary"
                  onClick={() => onRequestSent?.({ restaurant, buddy: confirmTarget })}
                >
                  매칭 요청하기 🍚
                </button>
                <button
                  type="button"
                  className="confirm-sheet__btn confirm-sheet__btn--secondary"
                  onClick={() => setConfirmTarget(null)}
                >
                  취소
                </button>
              </div>
            </div>
          </>
        )
      }
      header={
        <div className="bl__header">
          <div className="bl__title-row">
            <button type="button" className="bl__back" onClick={onBack} aria-label="뒤로가기">
              ←
            </button>
            <p className="bl__title">밥친구 목록</p>
          </div>
          <div className="bl__place">
            <span className="bl__place-emoji">{restaurant.emoji}</span>
            <div>
              <p className="bl__place-name">{restaurant.name}</p>
              <p className="bl__place-desc">오늘 여기서 같이 먹을 사람 {restaurant.count}명</p>
            </div>
          </div>
        </div>
      }
    >
      <div className="bl__list">
        {BUDDIES.map((b) => (
          <div key={b.id} className="buddy-card">
            <div className="buddy-card__top">
              <span className="buddy-card__avatar">{b.emoji}</span>
              <div className="buddy-card__meta">
                <p className="buddy-card__name">
                  {b.name} · {b.age}세
                </p>
                <p className="buddy-card__style">{b.style}</p>
              </div>
              <div className="buddy-card__rate">
                <span className="buddy-card__rate-value">{b.rate}%</span>
                <span className="buddy-card__rate-label">취향 일치</span>
              </div>
            </div>

            <div className="buddy-card__interests">
              <p className="buddy-card__interests-label">관심사</p>
              <div className="buddy-card__tags">
                {b.interests.map((t) => (
                  <span key={t} className="buddy-card__tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="buddy-card__progress-row">
              <div className="buddy-card__track">
                <div className="buddy-card__fill" style={{ width: `${b.rate}%` }} />
              </div>
              <span className="buddy-card__percent">{b.rate}%</span>
            </div>

            <button
              type="button"
              className="buddy-card__cta"
              onClick={() => setConfirmTarget(b)}
            >
              🍜 같이 먹기
            </button>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
