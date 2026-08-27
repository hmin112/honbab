import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BackHeader from '../../components/BackHeader/BackHeader';
import BottomNav from '../../components/BottomNav/BottomNav';
import './MatchRequestSentPage.css';

export default function MatchRequestSentPage({
  restaurant = { emoji: '🍜', name: '홍콩반점' },
  buddy = { emoji: '🧑', name: '민트초코', age: 23 },
  onGoToChat,
  onBackToList,
  onTabChange,
}) {
  return (
    <PhoneFrame
      header={<BackHeader title="매칭 요청" onBack={onBackToList} />}
      nav={<BottomNav active="" onChange={onTabChange} />}
    >
      <div className="mrs">
        <div className="mrs__icon">
          <span className="mrs__icon-emoji">🍚</span>
        </div>

        <p className="mrs__title">매칭 요청을 보냈어요! 🎉</p>
        <p className="mrs__subtitle">{buddy.name}님의 답변을 기다리고 있어요.</p>

        <div className="mrs__card">
          <div className="mrs__row">
            <span className="mrs__row-emoji">{restaurant.emoji}</span>
            <div>
              <p className="mrs__row-label">약속 장소</p>
              <p className="mrs__row-value">{restaurant.name}</p>
            </div>
          </div>
          <div className="mrs__row">
            <span className="mrs__row-emoji">{buddy.emoji}</span>
            <div>
              <p className="mrs__row-label">밥친구</p>
              <p className="mrs__row-value">
                {buddy.name} · {buddy.age}세
              </p>
            </div>
          </div>
        </div>

        <button type="button" className="mrs__cta" onClick={onGoToChat}>
          💬 채팅으로 이동
        </button>
        <button type="button" className="mrs__back-link" onClick={onBackToList}>
          목록으로 돌아가기
        </button>
      </div>
    </PhoneFrame>
  );
}
