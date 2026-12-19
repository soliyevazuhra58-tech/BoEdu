import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BoEduLogo } from '../components/ui/BoEduLogo';
import { CATEGORIES } from '../data/categoriesAndCourses';
import type { Difficulty } from '../types/boedu';

export function AuthPage({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const { t, navigate, loginWithGoogle, loginWithEmail, registerWithEmail, resetPassword, authError, clearAuthError } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    clearAuthError();
    setResetSent(false);
    setSubmitting(true);
    try {
      if (mode === 'forgot') {
        await resetPassword(email);
        setResetSent(true);
      } else if (mode === 'register') {
        if (fullName.trim().length < 2) {
          setLocalError('Ism va familiyangizni kiriting.');
          return;
        }
        if (password.length < 6) {
          setLocalError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
          return;
        }
        if (password !== confirmPassword) {
          setLocalError('Parollar bir-biriga mos kelmadi.');
          return;
        }
        await registerWithEmail(fullName, email, password);
      } else {
        await loginWithEmail(email, password);
      }
    } catch {
      // authError is already set in context
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setLocalError('');
    clearAuthError();
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch {
      // handled in context
    } finally {
      setSubmitting(false);
    }
  };

  const shownError = localError || authError;

  return (
    <div className="min-h-[82vh] bg-[#F5F7FA] flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="boedu-page-enter w-full max-w-md bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-8">
        <div className="mb-6 text-center">
          <button onClick={() => navigate('/')} className="inline-flex cursor-pointer mb-4">
            <BoEduLogo variant="light" size="md" />
          </button>
          <h1 className="text-2xl font-bold text-[#172B4D]">
            {mode === 'login' ? t('login') : mode === 'register' ? t('register') : 'Parolni tiklash'}
          </h1>
          <p className="text-sm text-[#526071] mt-1">{t('brandTagline')}</p>
        </div>

        {shownError && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{shownError}</span>
          </div>
        )}

        {resetSent && (
          <div className="mb-4 p-3 rounded-lg bg-[#F0FDFA] border border-[#99F6E4] flex items-start gap-2 text-xs text-[#0F766E]">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Parolni tiklash havolasi emailingizga yuborildi.</span>
          </div>
        )}

        {mode !== 'forgot' && (
          <>
            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogle}
              className="w-full min-h-[46px] py-2.5 px-4 bg-[#172B4D] text-white text-sm font-semibold rounded-lg hover:bg-[#1E3A68] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {t('signInWithGoogle')}
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-[#64748B]">
              <span className="flex-1 h-px bg-[#E2E8F0]" />
              <span>yoki Email</span>
              <span className="flex-1 h-px bg-[#E2E8F0]" />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[#1E293B] mb-1">To‘liq ism</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masalan: Azizbek Karimov"
                className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#1E293B] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-[#1E293B]">Parol</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => {
                      clearAuthError();
                      navigate('/forgot-password');
                    }}
                    className="text-xs text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Unutdingizmi?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[#1E293B] mb-1">Parolni tasdiqlang</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[46px] py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] active:scale-[0.98] transition-all disabled:opacity-60 cursor-pointer"
          >
            {submitting
              ? t('loading')
              : mode === 'login'
              ? t('login')
              : mode === 'register'
              ? t('register')
              : 'Havola yuborish'}
          </button>
        </form>

        <p className="mt-4 text-[11px] text-[#64748B] leading-relaxed text-center">
          {t('authNotice')}
        </p>

        <div className="mt-6 pt-5 border-t border-[#E2E8F0] text-center text-sm text-[#526071]">
          {mode === 'login' ? (
            <>
              Hisobingiz yo‘qmi?{' '}
              <button onClick={() => { clearAuthError(); navigate('/register'); }} className="font-semibold text-[#0F766E] hover:underline cursor-pointer">
                {t('register')}
              </button>
            </>
          ) : (
            <>
              Hisobingiz bormi?{' '}
              <button onClick={() => { clearAuthError(); navigate('/login'); }} className="font-semibold text-[#0F766E] hover:underline cursor-pointer">
                {t('login')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function OnboardingPage() {
  const { language, t, profile, updateUserProfile, navigate } = useApp();
  const [selectedInterests, setSelectedInterests] = useState<string[]>(profile?.interests || ['mathematics', 'english']);
  const [goal, setGoal] = useState(profile?.goal || 'DTM va universitet imtihonlariga tayyorgarlik');
  const [level, setLevel] = useState<Difficulty>(profile?.level || 'beginner');
  const [saving, setSaving] = useState(false);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(0, 10)
    );
  };

  const handleFinish = async () => {
    setSaving(true);
    try {
      await updateUserProfile({
        interests: selectedInterests,
        goal,
        level,
        onboardingCompleted: true,
      });
      navigate('/dashboard');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-[#F5F7FA] py-8 sm:py-12 px-4">
      <div className="boedu-page-enter max-w-2xl mx-auto bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-8">
        <p className="text-xs font-semibold text-[#0F766E] mb-2">BoEdu Onboarding</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mb-2">{t('onboardingTitle')}</h1>
        <p className="text-sm text-[#526071] mb-8">{t('onboardingSub')}</p>

        <div className="mb-8">
          <h2 className="text-sm font-semibold text-[#172B4D] mb-3">Qiziqishlaringizni tanlang</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CATEGORIES.slice(0, 12).map((cat) => {
              const active = selectedInterests.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleInterest(cat.id)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#172B4D] text-white border-[#172B4D]'
                      : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:border-[#94A3B8]'
                  }`}
                >
                  {cat.name[language]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-xs font-semibold text-[#172B4D] mb-1.5">Asosiy maqsad</label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0D9488]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#172B4D] mb-1.5">{t('difficulty')}</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as Difficulty)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:border-[#0D9488]"
            >
              <option value="beginner">{t('beginner')}</option>
              <option value="intermediate">{t('intermediate')}</option>
              <option value="advanced">{t('advanced')}</option>
            </select>
          </div>
        </div>

        <button
          disabled={saving}
          onClick={handleFinish}
          className="w-full py-3 bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {saving ? t('loading') : t('finishOnboarding')}
        </button>
      </div>
    </div>
  );
}
