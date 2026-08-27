import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { pickRandomBuddy } from '../data/mockBuddies';

const NotificationsContext = createContext(null);
const STORAGE_KEY = 'rbf_notifications';

let idSeq = 0;
const nextId = () => `n${Date.now()}_${idSeq++}`;

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState(loadInitial);

  // 탭이 새로고침되면 진행 중이던 setTimeout이 사라져 '찾는 중'에 멈춰있을 수 있으니,
  // 오래 걸린(10초 이상) 검색은 복구 시점에 즉시 매칭 완료로 처리한다.
  useEffect(() => {
    setNotifications((prev) =>
      prev.map((n) => {
        if (n.status !== 'searching' || Date.now() - n.createdAt < 10000) return n;
        const buddy = pickRandomBuddy();
        return {
          ...n,
          status: 'found',
          read: false,
          sortAt: Date.now(),
          title: '밥친구를 찾았어요! 🎉',
          message: `${buddy.name}님과 매칭됐어요. 눌러서 확인해보세요.`,
          payload: { partner: buddy },
        };
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 모바일 브라우저는 백그라운드 탭을 예고 없이 새로고침하는 경우가 많아,
  // 매칭 결과를 잃지 않도록 알림 목록을 로컬 저장소에도 반영한다.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch {
      // 저장 공간이 없거나 접근 불가한 경우 조용히 무시 (세션 내 상태로만 동작)
    }
  }, [notifications]);

  /**
   * '찾는 중' 상태의 알림을 만들고 id를 반환한다.
   * @param {{title: string, message: string}} content
   */
  const startSearching = useCallback((content) => {
    const id = nextId();
    const now = Date.now();
    setNotifications((prev) => [
      { id, status: 'searching', read: true, createdAt: now, sortAt: now, payload: null, ...content },
      ...prev,
    ]);
    return id;
  }, []);

  /**
   * '찾는 중' 알림을 '매칭 완료'로 갱신하고 최상단으로 올린다.
   * @param {string} id
   * @param {{title: string, message: string, payload: object}} content
   */
  const resolveMatch = useCallback((id, content) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, status: 'found', read: false, sortAt: Date.now(), ...content }
          : n
      )
    );
  }, []);

  const markRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationsContext.Provider
      value={{ notifications, startSearching, resolveMatch, markRead, unreadCount }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider');
  return ctx;
}
