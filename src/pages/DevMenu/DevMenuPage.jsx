import { Link } from 'react-router-dom';
import './DevMenuPage.css';

const SCREENS = [
  { path: '/', title: '로그인 전 랜딩' },
  { path: '/login', title: '로그인' },
  { path: '/signup', title: '회원가입 1단계 (기본정보)' },
  { path: '/signup/preferences', title: '회원가입 2단계 (취향/알러지)' },
  { path: '/home', title: '홈' },
  { path: '/preferences', title: '취향 선택 (랜덤 매칭)' },
  { path: '/matching', title: '매칭 요청 접수 (확인 누르면 보관함에 알림 등록)' },
  { path: '/matching/complete', title: '매칭 완료 (보관함 알림 클릭 시 진입)' },
  { path: '/map', title: '지도 (핀 탭 → 음식점 배너)' },
  { path: '/restaurants/buddies', title: '밥친구 목록 (같이 먹기 → 확인 모달)' },
  { path: '/matching/sent', title: '매칭 요청 보냄' },
  { path: '/chats', title: '채팅 목록' },
  { path: '/chats/mintchoco', title: '채팅 대화' },
  { path: '/archive', title: '보관함 (알림 목록, 최근 순)' },
];

export default function DevMenuPage() {
  return (
    <div className="devmenu">
      <p className="devmenu__title">전체 화면 보기</p>
      <p className="devmenu__subtitle">눌러서 각 화면으로 바로 이동합니다.</p>
      <div className="devmenu__list">
        {SCREENS.map((s, i) => (
          <Link key={s.path} to={s.path} className="devmenu__item">
            <span className="devmenu__num">{i + 1}</span>
            <div className="devmenu__item-body">
              <p className="devmenu__item-title">{s.title}</p>
              <p className="devmenu__item-path">{s.path}</p>
            </div>
            <span className="devmenu__arrow">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
