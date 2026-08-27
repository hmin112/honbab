import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame/PhoneFrame';
import BackHeader from '../../components/BackHeader/BackHeader';
import FormField from '../../components/FormField/FormField';
import './ForgotPasswordPage.css';

function EyeToggle({ shown, onClick }) {
  return (
    <button
      type="button"
      className="field__icon-btn"
      onClick={onClick}
      aria-label={shown ? '비밀번호 숨기기' : '비밀번호 보기'}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
          d="M1.5 9C1.5 9 4.5 3.5 9 3.5C13.5 3.5 16.5 9 16.5 9C16.5 9 13.5 14.5 9 14.5C4.5 14.5 1.5 9 1.5 9Z"
          stroke="#FF6B4A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {shown ? (
          <circle cx="9" cy="9" r="2.25" stroke="#FF6B4A" strokeWidth="1.5" />
        ) : (
          <path d="M2 16L16 2" stroke="#FF6B4A" strokeWidth="1.5" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}

export default function ForgotPasswordPage({ onBack, onGoToLogin }) {
  const [email, setEmail] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = newPassword.length >= 8;
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  if (resetDone) {
    return (
      <PhoneFrame header={<BackHeader title="비밀번호 찾기" onBack={onBack} />}>
        <div className="fp__done">
          <span className="fp__done-icon">✅</span>
          <p className="fp__done-title">비밀번호가 변경됐어요!</p>
          <p className="fp__done-desc">새 비밀번호로 다시 로그인해주세요.</p>
          <button type="button" className="fp__done-cta" onClick={onGoToLogin}>
            로그인하러 가기
          </button>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame header={<BackHeader title="비밀번호 찾기" onBack={onBack} />}>
      <form
        className="fp"
        onSubmit={(e) => {
          e.preventDefault();
          if (verified && passwordValid && passwordsMatch) setResetDone(true);
        }}
      >
        <div className="fp__intro">
          <p className="fp__title">비밀번호를 잊으셨나요?</p>
          <p className="fp__desc">가입하신 이메일로 인증 후 새 비밀번호를 설정해주세요.</p>
        </div>

        <FormField
          label="이메일"
          type="email"
          placeholder="id@example.com"
          value={email}
          onChange={(v) => {
            setEmail(v);
            setCodeSent(false);
            setVerified(false);
          }}
          disabled={verified}
          variant={verified ? 'active' : 'default'}
          hint={verified ? '✓ 이메일 인증이 완료됐어요.' : undefined}
          action={
            !verified && (
              <button
                type="button"
                className="field__action"
                disabled={!emailValid}
                onClick={() => setCodeSent(true)}
              >
                {codeSent ? '재전송' : '인증하기'}
              </button>
            )
          }
        />

        {codeSent && !verified && (
          <FormField
            placeholder="인증번호 6자리"
            value={code}
            onChange={setCode}
            hint="이메일로 받은 인증번호를 입력해주세요."
            action={
              <button
                type="button"
                className="field__action"
                disabled={code.length < 4}
                onClick={() => setVerified(true)}
              >
                확인
              </button>
            }
          />
        )}

        {verified && (
          <>
            <FormField
              label="새 비밀번호"
              type={showPw ? 'text' : 'password'}
              value={newPassword}
              onChange={setNewPassword}
              variant={newPassword && !passwordValid ? 'error' : 'default'}
              hint="* 영문, 숫자, 특수문자를 포함해 8자 이상 입력해주세요."
              suffix={<EyeToggle shown={showPw} onClick={() => setShowPw((v) => !v)} />}
            />
            <FormField
              label="새 비밀번호 확인"
              type={showPw2 ? 'text' : 'password'}
              value={confirmPassword}
              onChange={setConfirmPassword}
              variant={confirmPassword && !passwordsMatch ? 'error' : 'default'}
              hint={confirmPassword && !passwordsMatch ? '비밀번호가 일치하지 않아요.' : undefined}
              suffix={<EyeToggle shown={showPw2} onClick={() => setShowPw2((v) => !v)} />}
            />
          </>
        )}

        <button
          type="submit"
          className="fp__submit"
          disabled={!verified || !passwordValid || !passwordsMatch}
        >
          비밀번호 재설정
        </button>
      </form>
    </PhoneFrame>
  );
}
