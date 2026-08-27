import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BackHeader from '../../components/BackHeader/BackHeader';
import BottomNav from '../../components/BottomNav/BottomNav';
import './MatchingPage.css';

/**
 * 매칭 요청 접수 화면.
 * 실시간으로 기다리게 하지 않고, 요청만 접수한 뒤 홈으로 돌려보낸다.
 * 실제 매칭 완료는 보관함 알림으로 도착한다.
 */
export default function MatchingPage({ onBack, onConfirm, onTabChange }) {
  return (
    <PhoneFrame
      header={<BackHeader title="매칭 신청" onBack={onBack} />}
      nav={<BottomNav active="" onChange={onTabChange} />}
    >
      <div className="matching">
        <div className="matching__icon-wrap">
          <div className="matching__icon">
            <span className="matching__icon-emoji">🍱</span>
          </div>
        </div>

        <p className="matching__title">밥친구를 찾아볼게요</p>
        <p className="matching__desc">취향이 맞는 친구를 찾으면 알려드릴게요 😊</p>

        <div className="matching__notice">
          <span>🔔</span>
          <span className="matching__notice-text">찾으면 보관함 알림으로 알려드릴게요</span>
        </div>

        <button type="button" className="matching__cta" onClick={onConfirm}>
          홈으로 돌아가기
        </button>
      </div>
    </PhoneFrame>
  );
}
