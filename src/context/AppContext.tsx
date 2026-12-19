import React, { useState, useMemo, useEffect, useCallback, createContext, useContext } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, updateProfile, User } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider, BOOTSTRAPPED_ADMIN_EMAIL, handleFirestoreError, isOfflineError, OperationType, testConnection } from '../lib/firebase/client';
import type { Language, UserProfile } from '../types/boedu';
import { translations, TranslationKey } from '../i18n/translations';

interface AppContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  route: string;
  navigate: (path: string) => void;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (fullName: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateUserProfile: (patch: Partial<Pick<UserProfile, 'fullName' | 'language' | 'interests' | 'goal' | 'level' | 'onboardingCompleted'>>) => Promise<void>;
  awardXpAndActivity: (xpGain: number, studyMinutesGain?: number) => Promise<void>;
  authError: string | null;
  clearAuthError: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('boedu_lang') : null;
    if (saved === 'uz' || saved === 'en' || saved === 'ru') return saved;
    return 'uz';
  });

  const [route, setRoute] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    const hash = window.location.hash.replace(/^#/, '');
    if (hash) return hash.startsWith('/') ? hash : `/${hash}`;
    const p = window.location.pathname;
    return p && p !== '/index.html' ? p : '/';
  });

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = normalized;
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      setRoute(hash ? (hash.startsWith('/') ? hash : `/${hash}`) : '/');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    testConnection();
  }, []);

  const buildFallbackProfile = useCallback((firebaseUser: User, explicitName?: string): UserProfile => {
    const fullName = (explicitName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'BoEdu Student').trim().slice(0, 100);
    const savedLang = typeof window !== 'undefined' ? window.localStorage.getItem('boedu_lang') : null;
    const lang: Language = savedLang === 'en' || savedLang === 'ru' ? savedLang : 'uz';
    return {
      uid: firebaseUser.uid,
      fullName: fullName.length >= 2 ? fullName : 'BoEdu Student',
      email: (firebaseUser.email || `${firebaseUser.uid}@boedu.local`).slice(0, 160),
      role: firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL && firebaseUser.emailVerified ? 'admin' : 'student',
      language: lang,
      interests: [],
      goal: '',
      level: 'beginner',
      onboardingCompleted: true,
      xp: 0,
      streakDays: 0,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      totalStudyMinutes: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }, []);

  const ensureProfileDoc = useCallback(async (firebaseUser: User, explicitName?: string): Promise<UserProfile> => {
    const ref = doc(db, 'users', firebaseUser.uid);
    let snap;
    try {
      snap = await getDoc(ref);
    } catch (error) {
      if (isOfflineError(error)) {
        // Retry once after brief backoff in case transport was switching/initializing
        await new Promise((r) => setTimeout(r, 1500));
        try {
          snap = await getDoc(ref);
        } catch (retryError) {
          if (isOfflineError(retryError)) {
            console.warn('Firestore offline while loading profile; using temporary local profile.');
            return buildFallbackProfile(firebaseUser, explicitName);
          }
          handleFirestoreError(retryError, OperationType.GET, `users/${firebaseUser.uid}`);
        }
      } else {
        handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
      }
    }

    if (snap && snap.exists()) {
      return snap.data() as UserProfile;
    }

    const fullName = (explicitName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'BoEdu Student').trim().slice(0, 100);
    const email = (firebaseUser.email || `${firebaseUser.uid}@boedu.local`).slice(0, 160);
    const newProfilePayload = {
      uid: firebaseUser.uid,
      fullName: fullName.length >= 2 ? fullName : 'BoEdu Student',
      email,
      role: 'student' as const,
      language: 'uz' as const,
      interests: [],
      goal: '',
      level: 'beginner' as const,
      onboardingCompleted: false,
      xp: 0,
      streakDays: 0,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      totalStudyMinutes: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(ref, newProfilePayload);
      await setDoc(doc(db, 'leaderboard', firebaseUser.uid), {
        uid: firebaseUser.uid,
        displayName: fullName.slice(0, 80),
        xp: 0,
        streakDays: 0,
        levelNumber: 1,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      if (isOfflineError(error)) {
        console.warn('Firestore offline while creating profile; using temporary local profile.');
        return buildFallbackProfile(firebaseUser, explicitName);
      }
      handleFirestoreError(error, OperationType.CREATE, `users/${firebaseUser.uid}`);
    }

    return { ...newProfilePayload, createdAt: new Date(), updatedAt: new Date() };
  }, [buildFallbackProfile]);

  const refreshProfile = useCallback(async () => {
    if (!auth.currentUser) return;
    try {
      const snap = await getDoc(doc(db, 'users', auth.currentUser.uid));
      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        setProfile(data);
        if (data.language && (data.language === 'uz' || data.language === 'en' || data.language === 'ru')) {
          setLanguageState(data.language);
          window.localStorage.setItem('boedu_lang', data.language);
        }
      }
    } catch (error) {
      if (isOfflineError(error)) {
        console.warn('Firestore offline while refreshing profile.');
        return;
      }
      handleFirestoreError(error, OperationType.GET, `users/${auth.currentUser.uid}`);
    }
  }, []);

  useEffect(() => {
    const onOnline = () => {
      if (auth.currentUser) {
        refreshProfile();
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [refreshProfile]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const prof = await ensureProfileDoc(firebaseUser);
          setProfile(prof);
          if (prof.language === 'uz' || prof.language === 'en' || prof.language === 'ru') {
            setLanguageState(prof.language);
            window.localStorage.setItem('boedu_lang', prof.language);
          }
        } catch (err) {
          console.error('Failed loading user profile:', err);
          setProfile(buildFallbackProfile(firebaseUser));
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [ensureProfileDoc, buildFallbackProfile]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      window.localStorage.setItem('boedu_lang', lang);
      document.documentElement.lang = lang;
      if (auth.currentUser && profile) {
        updateDoc(doc(db, 'users', auth.currentUser.uid), {
          language: lang,
          updatedAt: serverTimestamp(),
        }).catch((error) => {
          console.error('Language update error:', error);
        });
        setProfile((prev) => (prev ? { ...prev, language: lang } : prev));
      }
    },
    [profile]
  );

  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[language][key] || translations.uz[key] || key;
    },
    [language]
  );

  const formatAuthError = (err: unknown): string => {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('auth/operation-not-allowed')) {
      return 'Email/Password sign-in is not yet enabled in Firebase Console. Please use Google Sign-In, or enable Email/Password under Authentication → Sign-in method.';
    }
    if (msg.includes('auth/popup-closed-by-user')) {
      return 'Sign-in popup was closed before completing.';
    }
    if (msg.includes('auth/invalid-credential') || msg.includes('auth/wrong-password') || msg.includes('auth/user-not-found')) {
      return 'Invalid email or password. Please verify your credentials.';
    }
    if (msg.includes('auth/email-already-in-use')) {
      return 'An account with this email already exists.';
    }
    if (msg.includes('auth/weak-password')) {
      return 'Password should be at least 6 characters long.';
    }
    return msg.replace(/^Firebase:\s*/i, '');
  };

  const loginWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const prof = await ensureProfileDoc(cred.user);
      setProfile(prof);
      if (!prof.onboardingCompleted) {
        navigate('/onboarding');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setAuthError(formatAuthError(err));
      throw err;
    }
  }, [ensureProfileDoc, navigate]);

  const loginWithEmail = useCallback(
    async (email: string, password: string) => {
      setAuthError(null);
      try {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const prof = await ensureProfileDoc(cred.user);
        setProfile(prof);
        if (!prof.onboardingCompleted) {
          navigate('/onboarding');
        } else {
          navigate('/dashboard');
        }
      } catch (err) {
        setAuthError(formatAuthError(err));
        throw err;
      }
    },
    [ensureProfileDoc, navigate]
  );

  const registerWithEmail = useCallback(
    async (fullName: string, email: string, password: string) => {
      setAuthError(null);
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: fullName.trim() });
        const prof = await ensureProfileDoc(cred.user, fullName.trim());
        setProfile(prof);
        navigate('/onboarding');
      } catch (err) {
        setAuthError(formatAuthError(err));
        throw err;
      }
    },
    [ensureProfileDoc, navigate]
  );

  const resetPassword = useCallback(async (email: string) => {
    setAuthError(null);
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (err) {
      setAuthError(formatAuthError(err));
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
    navigate('/');
  }, [navigate]);

  const updateUserProfile = useCallback(
    async (patch: Partial<Pick<UserProfile, 'fullName' | 'language' | 'interests' | 'goal' | 'level' | 'onboardingCompleted'>>) => {
      if (!auth.currentUser) return;
      const uid = auth.currentUser.uid;
      const cleanPatch: Record<string, any> = { updatedAt: serverTimestamp() };
      if (patch.fullName !== undefined) cleanPatch.fullName = patch.fullName.trim().slice(0, 100);
      if (patch.language !== undefined) cleanPatch.language = patch.language;
      if (patch.interests !== undefined) cleanPatch.interests = patch.interests.slice(0, 15);
      if (patch.goal !== undefined) cleanPatch.goal = patch.goal.trim().slice(0, 120);
      if (patch.level !== undefined) cleanPatch.level = patch.level;
      if (patch.onboardingCompleted !== undefined) cleanPatch.onboardingCompleted = patch.onboardingCompleted;

      try {
        await updateDoc(doc(db, 'users', uid), cleanPatch);
        setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
        if (patch.fullName) {
          await updateDoc(doc(db, 'leaderboard', uid), {
            displayName: patch.fullName.trim().slice(0, 80),
            updatedAt: serverTimestamp(),
          }).catch(() => {});
        }
        if (patch.language) {
          setLanguageState(patch.language);
          window.localStorage.setItem('boedu_lang', patch.language);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
      }
    },
    []
  );

  const awardXpAndActivity = useCallback(
    async (xpGain: number, studyMinutesGain = 0) => {
      if (!auth.currentUser || !profile) return;
      const uid = auth.currentUser.uid;
      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      let nextStreak = profile.streakDays || 0;
      if (profile.lastActiveDate !== today) {
        nextStreak = profile.lastActiveDate === yesterday ? nextStreak + 1 : 1;
      }
      const nextXp = Math.max(0, (profile.xp || 0) + xpGain);
      const nextMinutes = Math.max(0, (profile.totalStudyMinutes || 0) + studyMinutesGain);
      const levelNumber = Math.max(1, Math.floor(nextXp / 200) + 1);

      try {
        await updateDoc(doc(db, 'users', uid), {
          xp: nextXp,
          streakDays: nextStreak,
          lastActiveDate: today,
          totalStudyMinutes: nextMinutes,
          updatedAt: serverTimestamp(),
        });
        await setDoc(
          doc(db, 'leaderboard', uid),
          {
            uid,
            displayName: (profile.fullName || 'BoEdu Learner').slice(0, 80),
            xp: nextXp,
            streakDays: nextStreak,
            levelNumber,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
        setProfile((prev) =>
          prev
            ? { ...prev, xp: nextXp, streakDays: nextStreak, lastActiveDate: today, totalStudyMinutes: nextMinutes }
            : prev
        );
      } catch (error) {
        console.error('Failed updating XP/streak:', error);
      }
    },
    [profile]
  );

  const isAdmin = useMemo(() => {
    if (!user) return false;
    if (user.email === BOOTSTRAPPED_ADMIN_EMAIL && user.emailVerified) return true;
    return profile?.role === 'admin';
  }, [user, profile]);

  const value: AppContextValue = useMemo(
    () => ({
      user,
      profile,
      authReady,
      isAdmin,
      language,
      setLanguage,
      t,
      route,
      navigate,
      loginWithGoogle,
      loginWithEmail,
      registerWithEmail,
      resetPassword,
      logout,
      refreshProfile,
      updateUserProfile,
      awardXpAndActivity,
      authError,
      clearAuthError: () => setAuthError(null),
    }),
    [
      user,
      profile,
      authReady,
      isAdmin,
      language,
      setLanguage,
      t,
      route,
      navigate,
      loginWithGoogle,
      loginWithEmail,
      registerWithEmail,
      resetPassword,
      logout,
      refreshProfile,
      updateUserProfile,
      awardXpAndActivity,
      authError,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
