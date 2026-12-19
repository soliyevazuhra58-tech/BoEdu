import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Flag,
  History,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useApp } from '../context/AppContext';
import {
  fetchAllQuestions,
  fetchUserAttempts,
  fetchUserBookmarks,
  fetchUserMistakes,
  recordTestAttempt,
  toggleBookmark,
  upsertMistake,
} from '../lib/firebase/services';
import { SUBJECT_DISTRIBUTION } from '../data/questionBank';
import { SUBJECT_LABELS } from '../data/examsAndAssignments';
import { MathText } from '../components/ui/MathText';
import type {
  MistakeItem,
  QuestionDifficulty,
  SubjectKey,
  TestAttemptRecord,
  TestQuestion,
} from '../types/boedu';

type TabMode = 'practice' | 'exam' | 'solution' | 'mistakes' | 'daily' | 'history';

export function TestBankPage({
  initialSubject = '',
  initialMode = '',
}: {
  initialSubject?: string;
  initialMode?: string;
}) {
  const { user, language, t, navigate, awardXpAndActivity } = useApp();
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>([]);
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const validModes: TabMode[] = ['practice', 'exam', 'solution', 'mistakes', 'daily', 'history'];
  const resolvedInitialMode: TabMode = validModes.includes(initialMode as TabMode)
    ? (initialMode as TabMode)
    : 'practice';
  const [mode, setMode] = useState<TabMode>(resolvedInitialMode);
  const [subject, setSubject] = useState<SubjectKey | 'all'>(
    (initialSubject as SubjectKey) || 'all'
  );
  const [difficulty, setDifficulty] = useState<QuestionDifficulty | 'all'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Practice state
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [practicePick, setPracticePick] = useState<number | null>(null);
  const [practiceChecked, setPracticeChecked] = useState(false);

  // Exam runner state
  const [examConfigCount, setExamConfigCount] = useState(10);
  const [examConfigMinutes, setExamConfigMinutes] = useState(15);
  const [examQuestions, setExamQuestions] = useState<TestQuestion[]>([]);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examFlags, setExamFlags] = useState<Set<string>>(new Set());
  const [examIndex, setExamIndex] = useState(0);
  const [examRunning, setExamRunning] = useState(false);
  const [examSecondsLeft, setExamSecondsLeft] = useState(0);
  const [examResult, setExamResult] = useState<{
    total: number;
    correct: number;
    incorrect: number;
    unanswered: number;
    percent: number;
    durationSec: number;
  } | null>(null);

  // Daily challenge state
  const [dailyAnswers, setDailyAnswers] = useState<Record<string, number>>({});
  const [dailySubmitted, setDailySubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAllQuestions().then((all) => {
      if (active) {
        setQuestions(all);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      fetchUserAttempts(user.uid),
      fetchUserMistakes(user.uid),
      fetchUserBookmarks(user.uid),
    ]).then(([atts, mists, bms]) => {
      setAttempts(atts);
      setMistakes(mists.filter((m) => !m.resolved));
      setBookmarkedIds(new Set(bms.filter((b) => b.itemType === 'question').map((b) => b.itemId)));
    });
  }, [user]);

  useEffect(() => {
    setSubject((initialSubject as SubjectKey) || 'all');
  }, [initialSubject]);

  useEffect(() => {
    if (initialMode && validModes.includes(initialMode as TabMode)) {
      setMode(initialMode as TabMode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode]);

  useEffect(() => {
    if (!examRunning) return;
    const timer = window.setInterval(() => {
      setExamSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examRunning]);

  useEffect(() => {
    if (examRunning && examSecondsLeft === 0 && examQuestions.length > 0 && !examResult) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examRunning, examSecondsLeft]);

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return questions.filter((item) => {
      if (subject !== 'all' && item.subject !== subject) return false;
      if (difficulty !== 'all' && item.difficulty !== difficulty) return false;
      if (q) {
        const hay = `${item.prompt} ${item.topic} ${item.subject} ${item.explanation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [questions, subject, difficulty, search]);

  useEffect(() => {
    setPracticeIndex(0);
    setPracticePick(null);
    setPracticeChecked(false);
  }, [subject, difficulty, search, mode]);

  const dailyQuestions = useMemo(() => {
    if (questions.length === 0) return [];
    const daySeed = Math.floor(Date.now() / 86400000);
    const out: TestQuestion[] = [];
    for (let i = 0; i < Math.min(5, questions.length); i++) {
      out.push(questions[(daySeed * 7 + i * 37) % questions.length]);
    }
    return out;
  }, [questions]);

  const mistakeQuestions = useMemo(() => {
    const ids = new Set(mistakes.map((m) => m.questionId));
    return questions.filter((q) => ids.has(q.id));
  }, [questions, mistakes]);

  const activePracticeQuestion = filteredQuestions[practiceIndex] || null;

  const handleCheckPractice = async () => {
    if (!activePracticeQuestion || practicePick === null) return;
    setPracticeChecked(true);
    const isCorrect = practicePick === activePracticeQuestion.correctIndex;
    if (user) {
      await upsertMistake(activePracticeQuestion, isCorrect);
      if (isCorrect) {
        await awardXpAndActivity(10, 1);
      } else {
        const mists = await fetchUserMistakes(user.uid);
        setMistakes(mists.filter((m) => !m.resolved));
      }
    }
  };

  const handleToggleQBookmark = async (q: TestQuestion) => {
    if (!user) {
      navigate('/login');
      return;
    }
    const nowSaved = await toggleBookmark('question', q.id, q.prompt.slice(0, 120), q.subject);
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (nowSaved) next.add(q.id);
      else next.delete(q.id);
      return next;
    });
  };

  const startExam = () => {
    const pool = filteredQuestions.length >= 3 ? filteredQuestions : questions;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(examConfigCount, pool.length));
    setExamQuestions(shuffled);
    setExamAnswers({});
    setExamFlags(new Set());
    setExamIndex(0);
    setExamResult(null);
    setExamSecondsLeft(examConfigMinutes * 60);
    setExamRunning(true);
  };

  const finishExam = async () => {
    setExamRunning(false);
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    for (const q of examQuestions) {
      const picked = examAnswers[q.id];
      if (picked === undefined) unanswered++;
      else if (picked === q.correctIndex) correct++;
      else incorrect++;
    }
    const total = Math.max(1, examQuestions.length);
    const percent = Math.round((correct / total) * 100);
    const durationSec = Math.max(1, examConfigMinutes * 60 - examSecondsLeft);
    setExamResult({ total, correct, incorrect, unanswered, percent, durationSec });

    if (user) {
      await recordTestAttempt({
        mode: 'exam',
        subject,
        title: `${subject === 'all' ? 'Aralash' : SUBJECT_LABELS[subject][language]} (${total} savol)`,
        totalQuestions: total,
        correctCount: correct,
        incorrectCount: incorrect,
        unansweredCount: unanswered,
        scorePercent: percent,
        durationSeconds: durationSec,
      });
      await Promise.all(
        examQuestions
          .filter((q) => examAnswers[q.id] !== undefined && examAnswers[q.id] !== q.correctIndex)
          .slice(0, 10)
          .map((q) => upsertMistake(q, false))
      );
      await awardXpAndActivity(correct * 12, Math.ceil(durationSec / 60));
      const [atts, mists] = await Promise.all([fetchUserAttempts(user.uid), fetchUserMistakes(user.uid)]);
      setAttempts(atts);
      setMistakes(mists.filter((m) => !m.resolved));
    }
  };

  const submitDaily = async () => {
    setDailySubmitted(true);
    let correct = 0;
    dailyQuestions.forEach((q) => {
      if (dailyAnswers[q.id] === q.correctIndex) correct++;
    });
    if (user) {
      await recordTestAttempt({
        mode: 'daily',
        subject: 'mixed',
        title: `Kunlik sinov (${new Date().toISOString().slice(0, 10)})`,
        totalQuestions: dailyQuestions.length,
        correctCount: correct,
        incorrectCount: dailyQuestions.length - correct,
        unansweredCount: 0,
        scorePercent: Math.round((correct / Math.max(1, dailyQuestions.length)) * 100),
        durationSeconds: 180,
      });
      await awardXpAndActivity(30 + correct * 10, 3);
      const atts = await fetchUserAttempts(user.uid);
      setAttempts(atts);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const tabs: Array<{ id: TabMode; label: string }> = [
    { id: 'practice', label: t('practiceMode') },
    { id: 'exam', label: t('examMode') },
    { id: 'solution', label: t('solutionMode') },
    { id: 'mistakes', label: `${t('mistakeReview')} (${mistakeQuestions.length})` },
    { id: 'daily', label: t('dailyChallenge') },
    { id: 'history', label: t('testHistory') },
  ];

  const chartData = attempts
    .slice(0, 12)
    .reverse()
    .map((a, idx) => ({
      name: `#${idx + 1}`,
      score: a.scorePercent,
    }));

  return (
    <div className="bg-[#F5F7FA] min-h-[82vh] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#0F766E] mb-1 tabular-nums">
              BoEdu Test Bank · {questions.length} verified questions
            </p>
            <h1 className="text-3xl font-bold text-[#172B4D]">{t('testBank')}</h1>
          </div>
        </div>

        {/* Mode Tabs — smooth horizontal scroll on phones, clean row on desktop */}
        <div className="flex overflow-x-auto no-scrollbar gap-1.5 bg-white border border-[#E2E8F0] rounded-xl p-1.5 mb-6 snap-x">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setMode(tab.id);
                setExamRunning(false);
              }}
              className={`px-3.5 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 snap-start transition-all active:scale-[0.98] cursor-pointer ${
                mode === tab.id
                  ? 'bg-[#172B4D] text-white shadow-xs'
                  : 'text-[#526071] hover:bg-[#F5F7FA] hover:text-[#172B4D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filters */}
        {(mode === 'practice' || mode === 'exam' || mode === 'solution') && !examRunning && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative lg:col-span-2">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Savol, mavzu yoki formula bo‘yicha qidirish..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <select
              aria-label="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value as SubjectKey | 'all')}
              className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
            >
              <option value="all">{t('all')} ({questions.length})</option>
              {SUBJECT_DISTRIBUTION.map((s) => (
                <option key={s.subject} value={s.subject}>
                  {SUBJECT_LABELS[s.subject][language]} ({s.count})
                </option>
              ))}
            </select>

            <select
              aria-label={t('difficulty')}
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty | 'all')}
              className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
            >
              <option value="all">{t('difficulty')}: {t('all')}</option>
              <option value="easy">{t('easy')}</option>
              <option value="medium">{t('medium')}</option>
              <option value="hard">{t('hard')}</option>
            </select>
          </div>
        )}

        {loading && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center text-sm text-[#526071]">
            {t('loading')}
          </div>
        )}

        {/* PRACTICE MODE */}
        {!loading && mode === 'practice' && (
          activePracticeQuestion ? (
            <div key={activePracticeQuestion.id} className="boedu-page-enter bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-8 max-w-4xl">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#526071] mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#0F766E]">
                    {SUBJECT_LABELS[activePracticeQuestion.subject][language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePracticeQuestion.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(activePracticeQuestion.difficulty)}</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <span>{practiceIndex + 1} / {filteredQuestions.length}</span>
                  <button
                    onClick={() => handleToggleQBookmark(activePracticeQuestion)}
                    className="inline-flex items-center gap-1 hover:text-[#172B4D] cursor-pointer"
                  >
                    <Bookmark className={`w-4 h-4 ${bookmarkedIds.has(activePracticeQuestion.id) ? 'fill-[#0F766E] text-[#0F766E]' : ''}`} />
                  </button>
                </div>
              </div>

              <h2 className="text-lg sm:text-xl font-semibold text-[#172B4D] leading-relaxed mb-6">
                <MathText text={activePracticeQuestion.prompt} />
              </h2>

              <div className="space-y-2.5 mb-6">
                {activePracticeQuestion.options.map((opt, idx) => {
                  const picked = practicePick === idx;
                  const isCorrect = idx === activePracticeQuestion.correctIndex;
                  let cls = 'border-[#E2E8F0] bg-white hover:border-[#94A3B8] text-[#1E293B]';
                  if (practiceChecked && isCorrect) cls = 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-semibold';
                  else if (practiceChecked && picked && !isCorrect) cls = 'border-red-400 bg-red-50 text-red-700';
                  else if (picked) cls = 'border-[#172B4D] bg-[#F5F7FA] text-[#172B4D] font-medium';
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        if (!practiceChecked) setPracticePick(idx);
                      }}
                      className={`w-full px-4 py-3.5 rounded-lg border text-sm text-left flex items-start gap-3 transition-colors cursor-pointer ${cls}`}
                    >
                      <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1"><MathText text={opt} /></span>
                    </button>
                  );
                })}
              </div>

              {practiceChecked && (
                <div className="mb-6 p-5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
                  <p className={`text-sm font-bold mb-1.5 flex items-center gap-2 ${
                    practicePick === activePracticeQuestion.correctIndex ? 'text-[#0F766E]' : 'text-red-700'
                  }`}>
                    {practicePick === activePracticeQuestion.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    {practicePick === activePracticeQuestion.correctIndex ? t('correct') : t('incorrect')}
                  </p>
                  <p className="text-xs font-semibold text-[#172B4D] mb-1">{t('explanation')}</p>
                  <p className="text-sm text-[#1E293B] leading-relaxed mb-2">
                    <MathText text={activePracticeQuestion.explanation} />
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {t('source')}: {activePracticeQuestion.source} · {activePracticeQuestion.attribution}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
                <button
                  disabled={practicePick === null || practiceChecked}
                  onClick={handleCheckPractice}
                  className="px-5 py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] disabled:opacity-40 cursor-pointer"
                >
                  {t('checkAnswer')}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    disabled={practiceIndex === 0}
                    onClick={() => {
                      setPracticeIndex((i) => Math.max(0, i - 1));
                      setPracticePick(null);
                      setPracticeChecked(false);
                    }}
                    className="px-4 py-2 border border-[#CBD5E1] text-xs font-semibold text-[#172B4D] rounded-lg disabled:opacity-40 cursor-pointer"
                  >
                    Oldingi
                  </button>
                  <button
                    disabled={practiceIndex >= filteredQuestions.length - 1}
                    onClick={() => {
                      setPracticeIndex((i) => Math.min(filteredQuestions.length - 1, i + 1));
                      setPracticePick(null);
                      setPracticeChecked(false);
                    }}
                    className="px-4 py-2 bg-[#172B4D] text-white text-xs font-semibold rounded-lg disabled:opacity-40 cursor-pointer"
                  >
                    Keyingi
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center text-sm text-[#526071]">
              {t('noResults')}
            </div>
          )
        )}

        {/* EXAM MODE */}
        {!loading && mode === 'exam' && !examRunning && !examResult && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 max-w-2xl">
            <h2 className="text-xl font-bold text-[#172B4D] mb-2">{t('examMode')}</h2>
            <p className="text-sm text-[#526071] mb-6">
              Tasodifiy savollar to‘plami, vaqt cheklovi va yakuniy avtomatik baholash. To‘g‘ri javoblar imtihon topshirilmaguncha ko‘rsatilmaydi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-[#172B4D] mb-1">Savollar soni</label>
                <select
                  value={examConfigCount}
                  onChange={(e) => setExamConfigCount(Number(e.target.value))}
                  className="w-full px-3 py-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                >
                  <option value={5}>5 savol</option>
                  <option value={10}>10 savol</option>
                  <option value={20}>20 savol</option>
                  <option value={30}>30 savol</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B4D] mb-1">Vaqt (daqiqa)</label>
                <select
                  value={examConfigMinutes}
                  onChange={(e) => setExamConfigMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                >
                  <option value={5}>5 daqiqa</option>
                  <option value={15}>15 daqiqa</option>
                  <option value={25}>25 daqiqa</option>
                  <option value={40}>40 daqiqa</option>
                </select>
              </div>
            </div>
            <button
              onClick={startExam}
              className="px-6 py-3 bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] cursor-pointer"
            >
              Imtihonni boshlash
            </button>
          </div>
        )}

        {!loading && mode === 'exam' && examRunning && examQuestions[examIndex] && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0]">
                <span className="text-xs font-semibold text-[#172B4D] tabular-nums">
                  Savol {examIndex + 1} / {examQuestions.length}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                    <Clock className="w-4 h-4" />
                    {formatTimer(examSecondsLeft)}
                  </span>
                  <button
                    onClick={() =>
                      setExamFlags((prev) => {
                        const next = new Set(prev);
                        const id = examQuestions[examIndex].id;
                        if (next.has(id)) next.delete(id);
                        else next.add(id);
                        return next;
                      })
                    }
                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded border cursor-pointer ${
                      examFlags.has(examQuestions[examIndex].id)
                        ? 'border-amber-400 bg-amber-50 text-amber-700'
                        : 'border-[#E2E8F0] text-[#526071]'
                    }`}
                  >
                    <Flag className="w-3.5 h-3.5" />
                    {t('flagQuestion')}
                  </button>
                </div>
              </div>

              <h2 className="text-lg font-semibold text-[#172B4D] mb-6">
                <MathText text={examQuestions[examIndex].prompt} />
              </h2>

              <div className="space-y-2.5 mb-8">
                {examQuestions[examIndex].options.map((opt, idx) => {
                  const picked = examAnswers[examQuestions[examIndex].id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        setExamAnswers((prev) => ({
                          ...prev,
                          [examQuestions[examIndex].id]: idx,
                        }))
                      }
                      className={`w-full px-4 py-3 rounded-lg border text-sm text-left flex items-start gap-3 cursor-pointer ${
                        picked
                          ? 'border-[#172B4D] bg-[#172B4D] text-white font-medium'
                          : 'border-[#E2E8F0] bg-white hover:border-[#94A3B8] text-[#1E293B]'
                      }`}
                    >
                      <span className="font-mono text-xs mt-0.5">{String.fromCharCode(65 + idx)}.</span>
                      <span><MathText text={opt} /></span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between">
                <button
                  disabled={examIndex === 0}
                  onClick={() => setExamIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 border border-[#CBD5E1] text-xs font-semibold rounded-lg disabled:opacity-40 cursor-pointer"
                >
                  Oldingi
                </button>
                {examIndex < examQuestions.length - 1 ? (
                  <button
                    onClick={() => setExamIndex((i) => i + 1)}
                    className="px-4 py-2 bg-[#172B4D] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Keyingi
                  </button>
                ) : (
                  <button
                    onClick={finishExam}
                    className="px-5 py-2.5 bg-[#0F766E] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    {t('submitExam')}
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-xl p-5 h-fit">
              <p className="text-xs font-semibold text-[#172B4D] mb-3">Savollar xaritasi</p>
              <div className="grid grid-cols-5 gap-2 mb-5">
                {examQuestions.map((q, idx) => {
                  const answered = examAnswers[q.id] !== undefined;
                  const flagged = examFlags.has(q.id);
                  return (
                    <button
                      key={q.id}
                      onClick={() => setExamIndex(idx)}
                      className={`h-9 rounded-md text-xs font-mono font-semibold border cursor-pointer ${
                        examIndex === idx
                          ? 'border-[#172B4D] ring-2 ring-[#0D9488]/30'
                          : 'border-[#E2E8F0]'
                      } ${
                        flagged
                          ? 'bg-amber-100 text-amber-800'
                          : answered
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-[#F5F7FA] text-[#526071]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={finishExam}
                className="w-full py-2.5 bg-[#0F766E] text-white text-xs font-semibold rounded-lg hover:bg-[#0D9488] cursor-pointer"
              >
                {t('submitExam')}
              </button>
            </div>
          </div>
        )}

        {!loading && mode === 'exam' && examResult && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1">Imtihon natijasi</p>
                <h2 className="text-3xl font-bold text-[#172B4D] tabular-nums">{examResult.percent}%</h2>
              </div>
              <button
                onClick={() => setExamResult(null)}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#CBD5E1] text-sm font-medium rounded-lg hover:bg-[#F5F7FA] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Yangi imtihon
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#526071]">Jami</p>
                <p className="text-xl font-bold text-[#172B4D]">{examResult.total}</p>
              </div>
              <div className="p-4 bg-[#F0FDFA] rounded-lg">
                <p className="text-xs text-[#0F766E]">{t('correct')}</p>
                <p className="text-xl font-bold text-[#0F766E]">{examResult.correct}</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <p className="text-xs text-red-700">{t('incorrect')}</p>
                <p className="text-xl font-bold text-red-700">{examResult.incorrect}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#526071]">Vaqt</p>
                <p className="text-xl font-bold text-[#172B4D]">{formatTimer(examResult.durationSec)}</p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              {examQuestions.map((q, idx) => {
                const picked = examAnswers[q.id];
                const ok = picked === q.correctIndex;
                return (
                  <div key={q.id} className="p-4 border border-[#E2E8F0] rounded-xl text-sm">
                    <p className="font-semibold text-[#172B4D] mb-2">
                      {idx + 1}. <MathText text={q.prompt} />
                    </p>
                    <p className={ok ? 'text-[#0F766E] font-medium' : 'text-red-700 font-medium'}>
                      Sizning javob: {picked !== undefined ? <MathText text={q.options[picked]} /> : t('unanswered')} · To‘g‘ri javob: <MathText text={q.options[q.correctIndex]} />
                    </p>
                    <p className="text-xs text-[#526071] mt-1.5">
                      <MathText text={q.explanation} />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SOLUTION MODE */}
        {!loading && mode === 'solution' && (
          <div className="space-y-4">
            <p className="text-xs text-[#526071] tabular-nums">
              {filteredQuestions.length} savoldan dastlabki 25 tasi ko‘rsatilmoqda
            </p>
            {filteredQuestions.slice(0, 25).map((q, idx) => (
              <div key={q.id} className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                <div className="text-xs text-[#526071] mb-2">
                  <span className="font-semibold text-[#0F766E]">{SUBJECT_LABELS[q.subject][language]}</span>
                  {' · '}{q.topic}{' · '}{t(q.difficulty)}
                </div>
                <h3 className="text-base font-semibold text-[#172B4D] mb-3">
                  {idx + 1}. <MathText text={q.prompt} />
                </h3>
                <p className="text-sm text-[#0F766E] font-semibold mb-2">
                  {t('correct')}: <MathText text={q.options[q.correctIndex]} />
                </p>
                <p className="text-sm text-[#526071] leading-relaxed mb-2">
                  <MathText text={q.explanation} />
                </p>
                <p className="text-xs text-[#64748B]">{t('source')}: {q.source}</p>
              </div>
            ))}
          </div>
        )}

        {/* MISTAKE REVIEW */}
        {!loading && mode === 'mistakes' && (
          <div className="space-y-4 max-w-4xl">
            {!user ? (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center">
                <p className="text-sm text-[#526071] mb-4">Xatolar ustida ishlash uchun hisobingizga kiring.</p>
                <button onClick={() => navigate('/login')} className="px-5 py-2.5 bg-[#172B4D] text-white text-sm font-medium rounded-lg cursor-pointer">
                  {t('login')}
                </button>
              </div>
            ) : mistakeQuestions.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center">
                <CheckCircle2 className="w-8 h-8 text-[#0F766E] mx-auto mb-2" />
                <p className="text-base font-semibold text-[#172B4D]">Hozircha hal qilinmagan xato savollar yo‘q</p>
                <p className="text-sm text-[#526071] mt-1">Mashq yoki imtihonda xato qilingan savollar avtomatik shu yerda to‘planadi.</p>
              </div>
            ) : (
              mistakeQuestions.map((q) => (
                <div key={q.id} className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                  <p className="text-xs font-semibold text-red-700 mb-2">
                    {SUBJECT_LABELS[q.subject][language]} · {q.topic}
                  </p>
                  <p className="text-base font-semibold text-[#172B4D] mb-3"><MathText text={q.prompt} /></p>
                  <p className="text-sm text-[#0F766E] font-medium mb-1">
                    {t('correct')}: <MathText text={q.options[q.correctIndex]} />
                  </p>
                  <p className="text-sm text-[#526071] mb-4"><MathText text={q.explanation} /></p>
                  <button
                    onClick={async () => {
                      await upsertMistake(q, true);
                      setMistakes((prev) => prev.filter((m) => m.questionId !== q.id));
                    }}
                    className="px-4 py-2 bg-[#0F766E] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Tushundim, yopish
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* DAILY CHALLENGE */}
        {!loading && mode === 'daily' && (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 max-w-4xl space-y-6">
            <div className="flex items-center gap-2 text-[#0F766E] text-xs font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>{t('dailyChallenge')} · {new Date().toISOString().slice(0, 10)}</span>
            </div>
            {dailyQuestions.map((q, idx) => (
              <div key={q.id} className="pb-6 border-b border-[#E2E8F0] last:border-b-0">
                <p className="text-sm font-semibold text-[#172B4D] mb-3">
                  {idx + 1}. <MathText text={q.prompt} />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = dailyAnswers[q.id] === oIdx;
                    const isCorrect = oIdx === q.correctIndex;
                    let cls = 'border-[#E2E8F0] hover:border-[#94A3B8]';
                    if (dailySubmitted && isCorrect) cls = 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-semibold';
                    else if (dailySubmitted && picked && !isCorrect) cls = 'border-red-400 bg-red-50 text-red-700';
                    else if (picked) cls = 'border-[#172B4D] bg-[#F5F7FA] font-medium';
                    return (
                      <button
                        key={oIdx}
                        onClick={() => {
                          if (!dailySubmitted) setDailyAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                        }}
                        className={`px-3.5 py-2.5 text-sm text-left border rounded-lg cursor-pointer ${cls}`}
                      >
                        <MathText text={opt} />
                      </button>
                    );
                  })}
                </div>
                {dailySubmitted && (
                  <p className="text-xs text-[#526071] mt-2"><MathText text={q.explanation} /></p>
                )}
              </div>
            ))}
            {!dailySubmitted ? (
              <button
                onClick={submitDaily}
                className="px-6 py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer"
              >
                Natijani tekshirish (+30 XP)
              </button>
            ) : (
              <p className="text-sm font-semibold text-[#0F766E]">
                Kunlik sinov yakunlandi!
              </p>
            )}
          </div>
        )}

        {/* TEST HISTORY */}
        {!loading && mode === 'history' && (
          <div className="space-y-6">
            {!user ? (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center">
                <History className="w-8 h-8 text-[#64748B] mx-auto mb-2" />
                <p className="text-sm text-[#526071] mb-4">Shaxsiy test tarixini ko‘rish uchun kiring.</p>
                <button onClick={() => navigate('/login')} className="px-5 py-2.5 bg-[#172B4D] text-white text-sm font-medium rounded-lg cursor-pointer">
                  {t('login')}
                </button>
              </div>
            ) : attempts.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center">
                <p className="text-base font-semibold text-[#172B4D]">Hali test natijalari yo‘q</p>
                <p className="text-sm text-[#526071] mt-1">Birinchi imtihon yoki kunlik sinovni yakunlaganingizdan so‘ng grafik va jadval shu yerda chiqadi.</p>
              </div>
            ) : (
              <>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                  <h2 className="text-sm font-bold text-[#172B4D] mb-4">Natijalar dinamikasi (%)</h2>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                        <Tooltip />
                        <Line type="monotone" dataKey="score" stroke="#0F766E" strokeWidth={2.5} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-sm tabular-nums">
                    <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-xs text-[#526071]">
                      <tr>
                        <th className="py-3 px-4 font-medium">Test</th>
                        <th className="py-3 px-4 font-medium">Rejim</th>
                        <th className="py-3 px-4 font-medium text-right">{t('correct')}</th>
                        <th className="py-3 px-4 font-medium text-right">{t('score')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {attempts.map((a) => (
                        <tr key={a.id}>
                          <td className="py-3 px-4 font-medium text-[#172B4D]">{a.title}</td>
                          <td className="py-3 px-4 text-[#526071]">{a.mode}</td>
                          <td className="py-3 px-4 text-right font-mono">{a.correctCount}/{a.totalQuestions}</td>
                          <td className="py-3 px-4 text-right font-mono font-semibold text-[#0F766E]">{a.scorePercent}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
