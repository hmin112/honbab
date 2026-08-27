import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import { ChipGroup } from '../../components/Chip/Chip';
import './PreferenceSelectPage.css';

const FOOD_OPTIONS = [
  { value: 'korean', label: '🍚 한식' },
  { value: 'japanese', label: '🍣 일식' },
  { value: 'chinese', label: '🥢 중식' },
  { value: 'western', label: '🍝 양식' },
  { value: 'any', label: '🍽️ 아무거나' },
];

const INTEREST_OPTIONS = [
  { value: 'travel', label: '✈️ 여행' },
  { value: 'movie', label: '🎬 영화' },
  { value: 'game', label: '🎮 게임' },
  { value: 'music', label: '🎵 음악' },
  { value: 'workout', label: '💪 운동' },
  { value: 'food', label: '🍜 맛집' },
  { value: 'campus', label: '📚 학교생활' },
];

const STYLE_OPTIONS = [
  { value: 'quiet', label: '🤫 조용하게' },
  { value: 'easy', label: '😊 편하게' },
  { value: 'chatty', label: '💬 수다스럽게' },
];

export default function PreferenceSelectPage({ onStartMatching }) {
  const [food, setFood] = useState(['korean']);
  const [interests, setInterests] = useState(['movie']);
  const [style, setStyle] = useState('easy');

  return (
    <PhoneFrame
      header={
        <div className="pref-select__header">
          <p className="pref-select__title">취향 선택</p>
          <p className="pref-select__subtitle">나의 취향을 알려주세요</p>
        </div>
      }
      nav={
        <div className="pref-select__footer">
          <button
            type="button"
            className="pref-select__submit"
            onClick={() => onStartMatching?.({ food, interests, style })}
          >
            매칭 시작하기 ✨
          </button>
        </div>
      }
    >
      <div className="pref-select__body">
        <section className="pref-select__section">
          <p className="pref-select__section-title">🍽️ 먹고 싶은 음식</p>
          <ChipGroup options={FOOD_OPTIONS} values={food} onChange={setFood} />
        </section>

        <section className="pref-select__section">
          <p className="pref-select__section-title">💡 관심사 (여러 개 선택 가능)</p>
          <ChipGroup options={INTEREST_OPTIONS} values={interests} onChange={setInterests} />
        </section>

        <section className="pref-select__section">
          <p className="pref-select__section-title">💬 대화 스타일</p>
          <div className="pref-select__style-row">
            {STYLE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`pref-select__style-btn${style === opt.value ? ' pref-select__style-btn--active' : ''}`}
                onClick={() => setStyle(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </PhoneFrame>
  );
}
