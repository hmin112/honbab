import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BackHeader from '../../components/BackHeader/BackHeader';
import FormField from '../../components/FormField/FormField';
import ToggleGroup from '../../components/ToggleGroup/ToggleGroup';
import { ChipGroup } from '../../components/Chip/Chip';
import './SignupPreferencesPage.css';

const SPICY_OPTIONS = [
  { value: 'mild', label: '진순이' },
  { value: 'medium', label: '신라면' },
  { value: 'hot', label: '핵불닭' },
];

const GREASY_OPTIONS = [
  { value: 'none', label: '못먹음' },
  { value: 'medium', label: '적당히' },
  { value: 'full', label: '완전' },
];

const GENDER_OPTIONS = [
  { value: 'male', label: '남성', emoji: '🙋‍♂️' },
  { value: 'female', label: '여성', emoji: '🙋‍♀️' },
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

export default function SignupPreferencesPage({ nickname = '맛있는단호박', onBack, onSubmit }) {
  const [mbti, setMbti] = useState('');
  const [hasAllergy, setHasAllergy] = useState('yes');
  const [allergyDetail, setAllergyDetail] = useState('');
  const [spicy, setSpicy] = useState('hot');
  const [greasy, setGreasy] = useState('full');
  const [gender, setGender] = useState('female');
  const [interests, setInterests] = useState(['movie']);

  return (
    <PhoneFrame
      header={<BackHeader title="회원가입" onBack={onBack} />}
    >
      <form
        className="sp"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.({ mbti, hasAllergy, allergyDetail, spicy, greasy, gender, interests });
        }}
      >
        <div className="sp__intro">
          <p className="sp__title">{nickname} 님!</p>
          <p className="sp__desc">밥친구를 찾기 위해 몇 가지 정보를 입력해주세요.</p>
        </div>

        <FormField label="MBTI" placeholder="ESFP" value={mbti} onChange={setMbti} />

        <label className="field">
          <span className="field__label">알러지 유무가 있나요?</span>
          <ToggleGroup
            options={[
              { value: 'yes', label: '네' },
              { value: 'no', label: '아니요' },
            ]}
            value={hasAllergy}
            onChange={setHasAllergy}
          />
        </label>

        {hasAllergy === 'yes' && (
          <FormField
            placeholder="어떤 알러지가 있으신가요?(새우 등)"
            value={allergyDetail}
            onChange={setAllergyDetail}
          />
        )}

        <label className="field">
          <span className="field__label">매운걸 잘 드시나요?</span>
          <ToggleGroup options={SPICY_OPTIONS} value={spicy} onChange={setSpicy} />
        </label>

        <label className="field">
          <span className="field__label">느끼한걸 잘 드시나요?</span>
          <ToggleGroup options={GREASY_OPTIONS} value={greasy} onChange={setGreasy} />
        </label>

        <label className="field">
          <span className="field__label">성별</span>
          <ToggleGroup options={GENDER_OPTIONS} value={gender} onChange={setGender} />
        </label>

        <div className="sp__prefs">
          <p className="sp__prefs-title">💡 관심사 (최대 3개 선택 가능)</p>
          <ChipGroup
            options={INTEREST_OPTIONS}
            values={interests}
            onChange={setInterests}
            max={3}
          />
        </div>

        <div className="sp__cta-wrap">
          <button type="submit" className="sp__submit">
            가입하기
          </button>
        </div>
      </form>
    </PhoneFrame>
  );
}
