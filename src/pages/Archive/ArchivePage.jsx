import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BottomNav from '../../components/BottomNav/BottomNav';
import { useNotifications } from '../../context/NotificationsContext';
import './ArchivePage.css';

function timeAgo(ts) {
  const diffMin = Math.floor((Date.now() - ts) / 60000);
  if (diffMin < 1) return '방금 전';
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}시간 전`;
  return `${Math.floor(diffHour / 24)}일 전`;
}

export default function ArchivePage({ onOpenNotification, onTabChange }) {
  const { notifications } = useNotifications();
  const sorted = [...notifications].sort((a, b) => b.sortAt - a.sortAt);

  return (
    <PhoneFrame
      header={
        <header className="archive__header">
          <p className="archive__title">보관함</p>
          <p className="archive__subtitle">매칭 알림을 여기서 확인하세요.</p>
        </header>
      }
      nav={<BottomNav active="archive" onChange={onTabChange} />}
    >
      <div className="archive__list">
        {sorted.length === 0 && (
          <p className="archive__empty">아직 도착한 알림이 없어요.</p>
        )}
        {sorted.map((n) => (
          <button
            key={n.id}
            type="button"
            className={`notif-card notif-card--${n.status}`}
            onClick={() => n.status === 'found' && onOpenNotification?.(n)}
          >
            <span className="notif-card__icon">{n.status === 'found' ? '🎉' : '🔍'}</span>
            <div className="notif-card__body">
              <div className="notif-card__top">
                <span className="notif-card__title">{n.title}</span>
                {!n.read && <span className="notif-card__dot" />}
              </div>
              <p className="notif-card__message">{n.message}</p>
              <p className="notif-card__time">{timeAgo(n.sortAt)}</p>
            </div>
            {n.status === 'searching' && <span className="notif-card__spinner" />}
          </button>
        ))}
      </div>
    </PhoneFrame>
  );
}
