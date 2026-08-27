/**
 * 랜덤 매칭 결과로 등장할 수 있는 밥친구 후보 풀.
 * 실제 매칭 서버가 없는 프로토타입이라 클라이언트에서 무작위로 하나를 뽑아 사용한다.
 */
export const MOCK_BUDDIES = [
  {
    id: 'mintchoco',
    emoji: '🧑',
    name: '민트초코',
    age: 23,
    food: '일식',
    matchRate: 82,
    interests: [
      { label: '🎬 영화', matched: true },
      { label: '✈️ 여행', matched: false },
      { label: '🍜 맛집', matched: false },
    ],
    commonInterests: ['🎬 영화'],
  },
  {
    id: 'travel',
    emoji: '👩',
    name: '여행갈래',
    age: 24,
    food: '양식',
    matchRate: 76,
    interests: [
      { label: '✈️ 여행', matched: true },
      { label: '🎵 음악', matched: true },
      { label: '🍜 맛집', matched: false },
    ],
    commonInterests: ['✈️ 여행', '🎵 음악'],
  },
  {
    id: 'wannagohome',
    emoji: '🧒',
    name: '집가고싶다',
    age: 22,
    food: '한식',
    matchRate: 69,
    interests: [
      { label: '🎮 게임', matched: true },
      { label: '🎬 영화', matched: false },
      { label: '📚 학교생활', matched: true },
    ],
    commonInterests: ['🎮 게임', '📚 학교생활'],
  },
];

export function pickRandomBuddy() {
  return MOCK_BUDDIES[Math.floor(Math.random() * MOCK_BUDDIES.length)];
}
