import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import './ChatPage.css';

const INITIAL_MESSAGES = [
  { id: 1, from: 'peer', text: '안녕하세요!' },
  { id: 2, from: 'me', text: '안녕하세요 ㅎㅎ' },
  { id: 3, from: 'peer', text: '영화 좋아하신다고 하셨죠? 요즘 뭐 보셨어요?' },
];

const ICEBREAKERS = [
  '최근에 본 영화 중 재미있었던 영화가 뭐예요?',
  '오늘 여기 메뉴 중에 뭐가 제일 땡기세요?',
  '주말엔 보통 뭐 하면서 보내세요?',
  '요즘 푹 빠져있는 취미가 있으신가요?',
  '매운맛 vs 순한맛, 어느 쪽이세요?',
];

let msgIdSeq = 100;

export default function ChatPage({
  peer = { emoji: '🧑', name: '민트초코', online: true },
  restaurant = { emoji: '🍜', name: '홍콩반점' },
  onBack,
}) {
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showIcebreaker, setShowIcebreaker] = useState(true);

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: msgIdSeq++, from: 'me', text }]);
    setDraft('');
  };

  return (
    <PhoneFrame
      header={
        <div className="chat__header">
          <div className="chat__header-top">
            <button type="button" className="chat__back" onClick={onBack} aria-label="뒤로가기">
              ←
            </button>
            <span className="chat__avatar">{peer.emoji}</span>
            <div className="chat__peer">
              <p className="chat__peer-name">{peer.name}</p>
              {peer.online && <p className="chat__peer-status">● 온라인</p>}
            </div>
            <button
              type="button"
              className={`chat__topic-btn${showIcebreaker ? ' chat__topic-btn--active' : ''}`}
              onClick={() => setShowIcebreaker((v) => !v)}
            >
              💡 대화 주제
            </button>
          </div>
          <div className="chat__meeting-strip">
            <span>{restaurant.emoji}</span>
            <span>📍 {restaurant.name}에서 같이 먹기로 했어요</span>
          </div>
        </div>
      }
      nav={
        <div className="chat__composer">
          <input
            type="text"
            placeholder="메시지를 입력하세요..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage();
            }}
          />
          <button type="button" className="chat__send" aria-label="전송" onClick={sendMessage}>
            ➤
          </button>
        </div>
      }
    >
      {showIcebreaker && (
        <div className="chat__icebreaker-wrap">
          <div className="chat__icebreaker">
            <p className="chat__icebreaker-title">💬 무슨 얘기를 해야 할지 모르겠다면?</p>
            <p className="chat__icebreaker-question">
              &ldquo;{ICEBREAKERS[questionIndex]}&rdquo;
            </p>
            <div className="chat__icebreaker-actions">
              <button
                type="button"
                className="chat__icebreaker-btn"
                onClick={() => setQuestionIndex((i) => (i + 1) % ICEBREAKERS.length)}
              >
                다른 질문 보기 🔀
              </button>
              <button
                type="button"
                className="chat__icebreaker-btn chat__icebreaker-btn--secondary"
                onClick={() => setDraft(ICEBREAKERS[questionIndex])}
              >
                입력창에 넣기
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="chat__messages">
        <div className="chat__date-divider">
          <span className="chat__date-pill">오늘 오후 12:30</span>
        </div>

        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat__msg-row${m.from === 'me' ? ' chat__msg-row--out' : ''}`}
          >
            {m.from === 'peer' && <span className="chat__msg-avatar">{peer.emoji}</span>}
            <span className="chat__bubble">{m.text}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
