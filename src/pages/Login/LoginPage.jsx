import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BackHeader from '../../components/BackHeader/BackHeader';
import FormField from '../../components/FormField/FormField';
import './LoginPage.css';

export default function LoginPage({ onBack, onSubmit, onFindPassword, onSignup }) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <PhoneFrame header={<BackHeader title="로그인" onBack={onBack} />}>
      <div className="login">
        <div className="login__logo-area">
          <div className="login__logo">
            <span className="login__logo-emoji">🍱</span>
          </div>
          <div className="login__logo-text">
            <p className="login__brand">랜덤 밥친구</p>
            <p className="login__tagline">맛있는 일상, 같이 먹어 더 즐겁게 👋</p>
          </div>
        </div>

        <form
          className="login__form"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit?.({ id, password });
          }}
        >
          <FormField
            label="이메일 또는 닉네임"
            placeholder="id@example.com 또는 닉네임"
            value={id}
            onChange={setId}
          />
          <FormField
            label="비밀번호"
            type={showPassword ? 'text' : 'password'}
            placeholder="비밀번호를 입력해주세요"
            value={password}
            onChange={setPassword}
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

          <div className="login__actions">
            <button type="submit" className="login__submit">
              로그인
            </button>
            <div className="login__links">
              <button type="button" onClick={onFindPassword}>
                비밀번호 찾기
              </button>
              <span>|</span>
              <button type="button" className="login__links--strong" onClick={onSignup}>
                회원가입하기
              </button>
            </div>
          </div>
        </form>
      </div>
    </PhoneFrame>
  );
}
