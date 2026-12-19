import React, { useEffect, useState } from 'react';
import { Clock, FileCheck2, Play, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXAM_TEMPLATES, SUBJECT_LABELS } from '../data/examsAndAssignments';
import { fetchAllQuestions, recordTestAttempt, fetchUserAttempts } from '../lib/firebase/services';
import { MathText } from '../components/ui/MathText';
import { Reveal } from '../components/ui/Motion';
import type { ExamTemplate, TestAttemptRecord, TestQuestion } from '../types/boedu';

export function ExamsPage() {
  const { user, language, t, navigate, awardXpAndActivity } = useApp();
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [history, setHistory] = useState<TestAttemptRecord[]>([]);
  const [activeExam, setActiveExam] = useState<ExamTemplate | null>(null);
  const [examQuestions, setExamQuestions] = useState<TestQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState<{ correct: number; incorrect: number; unanswered: number; percent: number; timeUsed: number } | null>(null);

  useEffect(() => {
    fetchAllQuestions().then(setQuestions);
  }, []);

  useEffect(() => {
    if (!user) return;
    fetchUserAttempts(user.uid).then((list) => setHistory(list.filter((a) => a.mode === 'exam')));
  }, [user]);

  useEffect(() => {
    if (!activeExam || result) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, result]);

  useEffect(() => {
    if (activeExam && !result && secondsLeft === 0 && examQuestions.length > 0) {
      submitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, result, secondsLeft]);

  const startTemplate = (tpl: ExamTemplate) => {
    const pool = tpl.subject === 'mixed' ? questions : questions.filter((q) => q.subject === tpl.subject);
    const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(tpl.questionCount, pool.length));
    setExamQuestions(picked);
    setAnswers({});
    setResult(null);
    setSecondsLeft(tpl.durationMinutes * 60);
    setActiveExam(tpl);
  };

  const submitExam = async () => {
    if (!activeExam) return;
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    examQuestions.forEach((q) => {
      const p = answers[q.id];
      if (p === undefined) unanswered++;
      else if (p === q.correctIndex) correct++;
      else incorrect++;
    });
    const total = Math.max(1, examQuestions.length);
    const percent = Math.round((correct / total) * 100);
    const timeUsed = Math.max(1, activeExam.durationMinutes * 60 - secondsLeft);
    setResult({ correct, incorrect, unanswered, percent, timeUsed });

    if (user) {
      await recordTestAttempt({
        mode: 'exam',
        subject: activeExam.subject,
        title: activeExam.title[language],
        totalQuestions: total,
        correctCount: correct,
        incorrectCount: incorrect,
        unansweredCount: unanswered,
        scorePercent: percent,
        durationSeconds: timeUsed,
      });
      await awardXpAndActivity(correct * 15, Math.ceil(timeUsed / 60));
      const updated = await fetchUserAttempts(user.uid);
      setHistory(updated.filter((a) => a.mode === 'exam'));
    }
  };

  const fmt = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  if (activeExam && !result) {
    return (
      <div className="boedu-page-enter bg-[#F5F7FA] min-h-[82vh] py-5 sm:py-8">
        <div className="max-w-4xl mx-auto px-3 sm:px-6">
          <div className="sticky top-14 sm:top-16 z-20 bg-white/95 backdrop-blur border border-[#E2E8F0] rounded-xl px-3.5 sm:px-5 py-2.5 sm:py-3 mb-5 sm:mb-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-4 shadow-sm">
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-bold text-[#172B4D] truncate">{activeExam.title[language]}</p>
              <p className="text-[11px] sm:text-xs text-[#526071] tabular-nums">
                {Object.keys(answers).length} / {examQuestions.length} javob berildi
              </p>
            </div>
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <span className="font-mono text-xs sm:text-sm font-bold text-[#0F766E] tabular-nums inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {fmt(secondsLeft)}
              </span>
              <button
                onClick={submitExam}
                className="px-3.5 sm:px-4 min-h-[38px] sm:min-h-[40px] bg-[#0F766E] text-white text-xs font-semibold rounded-lg hover:bg-[#0D9488] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                {t('submitExam')}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {examQuestions.map((q, idx) => (
              <div key={q.id} className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-6">
                <p className="text-xs text-[#526071] mb-2">{SUBJECT_LABELS[q.subject][language]} · {q.topic}</p>
                <p className="text-sm sm:text-base font-semibold text-[#172B4D] mb-4 leading-relaxed">
                  {idx + 1}. <MathText text={q.prompt} />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const picked = answers[q.id] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`px-4 py-2.5 min-h-[44px] text-sm text-left border rounded-lg transition-colors cursor-pointer ${
                          picked
                            ? 'border-[#172B4D] bg-[#172B4D] text-white font-medium'
                            : 'border-[#E2E8F0] hover:border-[#94A3B8] text-[#1E293B]'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. <MathText text={opt} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeExam && result) {
    const passed = result.percent >= activeExam.passingScore;
    return (
      <div className="boedu-page-enter bg-[#F5F7FA] min-h-[82vh] py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <p className={`text-xs font-semibold mb-1 ${passed ? 'text-[#0F766E]' : 'text-amber-700'}`}>
                  {passed ? 'Muvaffaqiyatli topshirildi' : 'Takrorlash tavsiya etiladi'} (O‘tish balli: {activeExam.passingScore}%)
                </p>
                <h1 className="text-3xl font-bold text-[#172B4D] tabular-nums">{result.percent}%</h1>
              </div>
              <button
                onClick={() => {
                  setActiveExam(null);
                  setResult(null);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#CBD5E1] text-sm font-medium rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Imtihonlar ro‘yxati
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums mb-6">
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#526071]">{t('correct')}</p>
                <p className="text-xl font-bold text-[#0F766E]">{result.correct}</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <p className="text-xs text-red-700">{t('incorrect')}</p>
                <p className="text-xl font-bold text-red-700">{result.incorrect}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#526071]">{t('unanswered')}</p>
                <p className="text-xl font-bold text-[#172B4D]">{result.unanswered}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#526071]">Sarflangan vaqt</p>
                <p className="text-xl font-bold text-[#172B4D]">{fmt(result.timeUsed)}</p>
              </div>
            </div>

            <p className="text-sm text-[#526071]">
              {passed
                ? 'Ajoyib natija! Qiyinroq darajadagi savollarda mashqni davom ettiring.'
                : 'Test bankining “Xatolar ustida ishlash” va “Yechimlar” bo‘limlarida mavzularni qayta ko‘rib chiqing.'}
            </p>
          </div>

          <div className="space-y-3">
            {examQuestions.map((q, idx) => (
              <div key={q.id} className="bg-white border border-[#E2E8F0] rounded-xl p-5 text-sm">
                <p className="font-semibold text-[#172B4D] mb-2">{idx + 1}. <MathText text={q.prompt} /></p>
                <p className={answers[q.id] === q.correctIndex ? 'text-[#0F766E] font-medium' : 'text-red-700 font-medium'}>
                  To‘g‘ri javob: <MathText text={q.options[q.correctIndex]} />
                </p>
                <p className="text-xs text-[#526071] mt-1"><MathText text={q.explanation} /></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F7FA] min-h-[82vh] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold text-[#0F766E] mb-1.5">BoEdu Examination Center</p>
          <h1 className="text-3xl font-bold text-[#172B4D] mb-2">{t('exams')}</h1>
          <p className="text-sm text-[#526071]">
            Fanlar bo‘yicha vaqtli sinov imtihonlari, avtomatik baholash va batafsil natija tahlili.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {EXAM_TEMPLATES.map((tpl, idx) => (
            <Reveal key={tpl.id} delayMs={idx * 55}>
              <div className="h-full boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0F766E] mb-2">
                    {SUBJECT_LABELS[tpl.subject][language]} · {tpl.durationMinutes} min · {tpl.questionCount} savol
                  </p>
                  <h2 className="text-lg font-semibold text-[#172B4D] mb-2">{tpl.title[language]}</h2>
                  <p className="text-sm text-[#526071] leading-relaxed mb-6">{tpl.description[language]}</p>
                </div>
                <button
                  onClick={() => startTemplate(tpl)}
                  className="w-full min-h-[44px] py-2.5 bg-[#172B4D] text-white text-sm font-semibold rounded-lg hover:bg-[#1E3A68] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Imtihonni boshlash
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[#E2E8F0] flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-[#0F766E]" />
            <h2 className="text-base font-bold text-[#172B4D]">Imtihonlar tarixi</h2>
          </div>
          {!user ? (
            <div className="p-8 text-center text-sm text-[#526071]">
              Tarixni saqlash va ko‘rish uchun{' '}
              <button onClick={() => navigate('/login')} className="text-[#0F766E] font-semibold underline cursor-pointer">
                tizimga kiring
              </button>.
            </div>
          ) : history.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#526071]">Hali imtihon topshirilmagan.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm tabular-nums">
                <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-xs text-[#526071]">
                  <tr>
                    <th className="py-3 px-5 font-medium">Imtihon</th>
                    <th className="py-3 px-5 font-medium text-right">{t('correct')}</th>
                    <th className="py-3 px-5 font-medium text-right">{t('score')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {history.map((h) => (
                    <tr key={h.id}>
                      <td className="py-3 px-5 font-medium text-[#172B4D]">{h.title}</td>
                      <td className="py-3 px-5 text-right font-mono">{h.correctCount}/{h.totalQuestions}</td>
                      <td className="py-3 px-5 text-right font-mono font-semibold text-[#0F766E]">{h.scorePercent}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
