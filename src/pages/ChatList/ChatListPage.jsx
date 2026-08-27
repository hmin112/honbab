import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BottomNav from '../../components/BottomNav/BottomNav';
import './ChatListPage.css';

const CHATS = [
  {
    id: 'mintchoco',
    emoji: '🧑',
    name: '민트초코',
    time: '방금 전',
    preview: '영화 좋아하신다고 하셨죠? 요즘 뭐 보셨어요?',
    unread: 1,
  },
  {
    id: 'travel',
    emoji: '👩',
    name: '여행갈래',
    time: '어제',
    preview: '다음에 또 같이 밥 먹어요 ㅎㅎ',
    unread: 0,
  },
  {
    id: 'wannagohome',
    emoji: '🧒',
    name: '집가고싶다',
    time: '2일 전',
    preview: '오늘 재밌었습니다! 잘 들어가세요',
    unread: 0,
  },
];

export default function ChatListPage({ onOpenChat, onTabChange }) {
  return (
    <PhoneFrame
      header={
        <header className="cl__header">
          <p className="cl__title">채팅</p>
        </header>
      }
      nav={<BottomNav active="chat" onChange={onTabChange} />}
    >
      <div className="cl__list">
        {CHATS.map((c) => (
          <button
            key={c.id}
            type="button"
            className="chat-row"
            onClick={() => onOpenChat?.(c)}
          >
            <span className="chat-row__avatar">{c.emoji}</span>
            <div className="chat-row__body">
              <div className="chat-row__top">
                <span className="chat-row__name">{c.name}</span>
                <span className="chat-row__time">{c.time}</span>
              </div>
              <p className="chat-row__preview">{c.preview}</p>
            </div>
            {c.unread > 0 && <span className="chat-row__badge">{c.unread}</span>}
          </button>
        ))}
      </div>
    </PhoneFrame>
  );
}
