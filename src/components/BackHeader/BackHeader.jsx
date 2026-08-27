import './BackHeader.css';

/**
 * 뒤로가기 버튼 + 중앙 정렬 타이틀 헤더
 * @param {string} title
 * @param {() => void} onBack
 * @param {React.ReactNode} right BackButton 자리에 대칭으로 넣을 우측 액션 (없으면 빈 스페이서)
 */
export default function BackHeader({ title, onBack, right }) {
  return (
    <header className="back-header">
      <button type="button" className="back-header__btn" onClick={onBack} aria-label="뒤로가기">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 4.5L7.5 12L15 19.5"
            stroke="#1A1A1A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <span className="back-header__title">{title}</span>
      {right ?? <span className="back-header__spacer" />}
    </header>
  );
}
