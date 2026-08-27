import { useNotifications } from '../../context/NotificationsContext';
import './BottomNav.css';

const ITEMS = [
  { key: 'home', icon: '🏠', label: '홈' },
  { key: 'chat', icon: '💬', label: '채팅' },
  { key: 'archive', icon: '🗂️', label: '보관함' },
];

/**
 * BottomNav
 * @param {'home'|'chat'|'archive'} active 현재 활성 탭
 * @param {(key: string) => void} onChange 탭 변경 핸들러
 */
export default function BottomNav({ active = 'home', onChange }) {
  const { unreadCount } = useNotifications();

  return (
    <nav className="bnav">
      {ITEMS.map((item) => {
        const isActive = item.key === active;
        const badge = item.key === 'archive' ? unreadCount : 0;
        return (
          <button
            key={item.key}
            type="button"
            className={`bnav__btn${isActive ? ' bnav__btn--active' : ''}`}
            onClick={() => onChange?.(item.key)}
          >
            <span className="bnav__icon-wrap">
              <span className="bnav__icon">{item.icon}</span>
              {badge > 0 && <span className="bnav__badge">{badge > 9 ? '9+' : badge}</span>}
            </span>
            <span className="bnav__label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
