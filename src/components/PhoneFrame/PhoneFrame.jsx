import './PhoneFrame.css';

/**
 * Figma 공통 프레임
 * 홈 페이지(403x874) > App(403x874.31, 그라데이션) > Container(389.99x843.99, radius 40)
 *
 * @param {React.ReactNode} children 화면 본문 (스크롤 영역)
 * @param {React.ReactNode} header   상단 고정 영역 (StatusBar, Header 등 — 없으면 미표시)
 * @param {React.ReactNode} nav      하단 고정 영역 (BottomNav, HomeIndicator 등 — 없으면 미표시)
 * @param {React.ReactNode} overlay  스크롤과 무관하게 프레임 전체를 덮는 레이어 (모달/바텀시트 — 없으면 미표시)
 */
export default function PhoneFrame({ children, header, nav, overlay }) {
  return (
    <div className="pf-root">
      <div className="pf-app">
        <div className="pf-container">
          {header}
          <div className="pf-screen">{children}</div>
          {nav}
          {overlay && <div className="pf-overlay">{overlay}</div>}
        </div>
      </div>
    </div>
  );
}
