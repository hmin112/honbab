import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BackHeader from '../../components/BackHeader/BackHeader';
import FormField from '../../components/FormField/FormField';
import './SignupPage.css';

// 실제 서버가 없는 프로토타입이라, 이미 쓰이고 있다고 간주할 닉네임 몇 개만 목데이터로 둔다.
const TAKEN_NICKNAMES = ['관리자', 'admin', '테스트', '맛있는떡볶이'];

const SEOUL_DISTRICTS = [
  '서울특별시 마포구',
  '서울특별시 강남구',
  '서울특별시 서초구',
  '서울특별시 종로구',
  '서울특별시 용산구',
  '서울특별시 성동구',
  '서울특별시 광진구',
  '서울특별시 관악구',
];

export default function SignupPage({ onBack, onSubmit }) {
  const [nickname, setNickname] = useState('맛있는단호박');
  const [nicknameCheck, setNicknameCheck] = useState(null); // null | 'available' | 'taken'
  const [email, setEmail] = useState('');
  const [emailCodeSent, setEmailCodeSent] = useState(false);
  const [emailCode, setEmailCode] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [age, setAge] = useState('26');
  const [gender, setGender] = useState('female');
  const [region, setRegion] = useState('서울특별시 마포구');
  const [showRegionPicker, setShowRegionPicker] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <PhoneFrame
      header={<BackHeader title="회원가입" onBack={onBack} />}
      overlay={
        showRegionPicker && (
          <>
            <button
              type="button"
              className="signup__region-backdrop"
              aria-label="닫기"
              onClick={() => setShowRegionPicker(false)}
            />
            <div className="signup__region-sheet">
              <span className="signup__region-handle" />
              <p className="signup__region-title">선호 지역 선택</p>
              <ul className="signup__region-list">
                {SEOUL_DISTRICTS.map((d) => (
                  <li key={d}>
                    <button
                      type="button"
                      className={`signup__region-item${d === region ? ' signup__region-item--active' : ''}`}
                      onClick={() => {
                        setRegion(d);
                        setShowRegionPicker(false);
                      }}
                    >
                      <span>📍 {d}</span>
                      {d === region && <span>✓</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )
      }
    >
      <form
        className="signup"
        onSubmit={(e) => {
          e.preventDefault();
          if (!emailVerified || nicknameCheck !== 'available') return;
          onSubmit?.({ nickname, email, password, age, gender, region });
        }}
      >
        <div className="signup__intro">
          <p className="signup__title">반가워요! 👋</p>
          <p className="signup__desc">밥친구를 찾기 위해 몇 가지 정보를 입력해주세요.</p>
        </div>

        <FormField
          label="닉네임"
          value={nickname}
          onChange={(v) => {
            setNickname(v);
            setNicknameCheck(null);
          }}
          variant={nicknameCheck === 'taken' ? 'error' : nicknameCheck === 'available' ? 'active' : 'default'}
          hint={
            nicknameCheck === 'available'
              ? '✓ 사용할 수 있는 닉네임이에요.'
              : nicknameCheck === 'taken'
                ? '이미 사용 중인 닉네임이에요.'
                : undefined
          }
          action={
            <button
              type="button"
              className="field__action"
              disabled={!nickname.trim()}
              onClick={() =>
                setNicknameCheck(TAKEN_NICKNAMES.includes(nickname.trim()) ? 'taken' : 'available')
              }
            >
              중복체크
            </button>
          }
        />

        <FormField
          label="이메일"
          type="email"
          placeholder="id@example.com"
          value={email}
          onChange={(v) => {
            setEmail(v);
            setEmailCodeSent(false);
            setEmailVerified(false);
          }}
          disabled={emailVerified}
          variant={emailVerified ? 'active' : 'default'}
          hint={emailVerified ? '✓ 이메일 인증이 완료됐어요.' : undefined}
          action={
            !emailVerified && (
              <button
                type="button"
                className="field__action"
                disabled={!emailValid}
                onClick={() => setEmailCodeSent(true)}
              >
                {emailCodeSent ? '재전송' : '인증하기'}
              </button>
            )
          }
        />

        {emailCodeSent && !emailVerified && (
          <FormField
            placeholder="인증번호 6자리"
            value={emailCode}
            onChange={setEmailCode}
            hint="이메일로 받은 인증번호를 입력해주세요."
            action={
              <button
                type="button"
                className="field__action"
                disabled={emailCode.length < 4}
                onClick={() => setEmailVerified(true)}
              >
                확인
              </button>
            }
          />
        )}

        <FormField
          label="비밀번호"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={setPassword}
          variant="active"
          hint="* 영문, 숫자, 특수문자를 포함해 8자 이상 입력해주세요."
          suffix={
            <button
              type="button"
              className="field__icon-btn"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M1.5 9C1.5 9 4.5 3.5 9 3.5C13.5 3.5 16.5 9 16.5 9C16.5 9 13.5 14.5 9 14.5C4.5 14.5 1.5 9 1.5 9Z"
                  stroke="#FF6B4A"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {showPassword ? (
                  <circle cx="9" cy="9" r="2.25" stroke="#FF6B4A" strokeWidth="1.5" />
                ) : (
                  <path d="M2 16L16 2" stroke="#FF6B4A" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          }
        />

        <FormField
          label="만 나이"
          type="number"
          value={age}
          onChange={setAge}
          suffix={<span className="field__unit">세</span>}
        />

        <label className="field">
          <span className="field__label">성별</span>
          <div className="signup__gender">
            <button
              type="button"
              className={`signup__gender-btn${gender === 'male' ? ' signup__gender-btn--active' : ''}`}
              onClick={() => setGender('male')}
            >
              <span className="signup__gender-emoji">🙋‍♂️</span>
              남성
            </button>
            <button
              type="button"
              className={`signup__gender-btn${gender === 'female' ? ' signup__gender-btn--active' : ''}`}
              onClick={() => setGender('female')}
            >
              <span className="signup__gender-emoji">🙋‍♀️</span>
              여성
            </button>
          </div>
        </label>

        <label className="field">
          <span className="field__label">선호 지역</span>
          <button
            type="button"
            className="signup__location"
            onClick={() => setShowRegionPicker(true)}
          >
            <span className="signup__location-value">
              <span>📍</span>
              {region}
            </span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M6 8L10 12L14 8"
                stroke="#7A7A7A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </label>

        <div className="signup__cta-wrap">
          <button
            type="submit"
            className="signup__submit"
            disabled={!emailVerified || nicknameCheck !== 'available'}
            aria-disabled={!emailVerified || nicknameCheck !== 'available'}
          >
            가입하기
          </button>
        </div>
      </form>
    </PhoneFrame>
  );
}
