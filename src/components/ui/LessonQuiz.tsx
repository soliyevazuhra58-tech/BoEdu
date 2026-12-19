import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';
import type { Language, LessonQuizQuestion } from '../../types/boedu';

export function LessonQuiz({
  lessonId,
  questions,
  language,
  isLessonCompleted,
  onCompleteLesson,
}: {
  lessonId: string;
  questions: LessonQuizQuestion[];
  language: Language;
  isLessonCompleted: boolean;
  onCompleteLesson: () => void;
}) {
  const [viewMode, setViewMode] = useState<'step' | 'all'>('step');
  const [activeIdx, setActiveIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveIdx(0);
    setAnswers({});
    setChecked({});
  }, [lessonId]);

  if (!questions || questions.length === 0) return null;

  const total = questions.length;
  const checkedCount = questions.filter((q) => checked[q.id]).length;
  const correctCount = questions.filter(
    (q) => checked[q.id] && answers[q.id] === q.correctIndex
  ).length;
  const allDone = checkedCount === total;
  const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const passed = scorePercent >= 60;

  const copy = {
    uz: {
      heading: `Dars yuzasidan test (${total} ta savol)`,
      subtitle: 'Har bir savolga javob bering va batafsil tushuntirishni ko‘rib chiqing.',
      stepBtn: 'Birin-ketin',
      allBtn: 'Hammasi',
      questionOf: (i: number) => `${i + 1}-savol / ${total}`,
      checkBtn: 'Javobni tekshirish',
      checkAllBtn: 'Barchasini tekshirish',
      correct: 'To‘g‘ri javob!',
      incorrect: 'Noto‘g‘ri javob',
      prev: 'Oldingi',
      next: 'Keyingi savol',
      retry: 'Testni qayta ishlash',
      resultTitle: passed ? 'Ajoyib natija!' : 'Yana bir bor urinib ko‘ring',
      resultSub: `Siz ${total} ta savoldan ${correctCount} tasiga to‘g‘ri javob berdingiz (${scorePercent}%).`,
      finishLesson: 'Darsni yakunlash (+40 XP)',
      alreadyDone: 'Dars yakunlangan',
      scoreBadge: 'Natija',
    },
    en: {
      heading: `Post-Lesson Quiz (${total} questions)`,
      subtitle: 'Check your understanding with instant feedback and full explanations.',
      stepBtn: 'One by one',
      allBtn: 'Show all',
      questionOf: (i: number) => `Question ${i + 1} of ${total}`,
      checkBtn: 'Check answer',
      checkAllBtn: 'Check all answers',
      correct: 'Correct!',
      incorrect: 'Not quite right',
      prev: 'Previous',
      next: 'Next question',
      retry: 'Retry quiz',
      resultTitle: passed ? 'Great job!' : 'Keep practicing',
      resultSub: `You answered ${correctCount} out of ${total} correctly (${scorePercent}%).`,
      finishLesson: 'Complete Lesson (+40 XP)',
      alreadyDone: 'Lesson completed',
      scoreBadge: 'Score',
    },
    ru: {
      heading: `Тест по уроку (${total} вопросов)`,
      subtitle: 'Проверьте понимание темы с мгновенным разбором каждого ответа.',
      stepBtn: 'По одному',
      allBtn: 'Показать все',
      questionOf: (i: number) => `Вопрос ${i + 1} из ${total}`,
      checkBtn: 'Проверить ответ',
      checkAllBtn: 'Проверить все',
      correct: 'Верно!',
      incorrect: 'Неверно',
      prev: 'Назад',
      next: 'Следующий',
      retry: 'Пройти заново',
      resultTitle: passed ? 'Отличный результат!' : 'Попробуйте ещё раз',
      resultSub: `Вы правильно ответили на ${correctCount} из ${total} вопросов (${scorePercent}%).`,
      finishLesson: 'Завершить урок (+40 XP)',
      alreadyDone: 'Урок завершён',
      scoreBadge: 'Балл',
    },
  }[language];

  const handleSelect = (qId: string, optIdx: number) => {
    if (checked[qId]) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleCheckOne = (qId: string) => {
    if (answers[qId] === undefined) return;
    setChecked((prev) => ({ ...prev, [qId]: true }));
  };

  const handleCheckAll = () => {
    const next: Record<string, boolean> = { ...checked };
    for (const q of questions) {
      if (answers[q.id] !== undefined) next[q.id] = true;
    }
    setChecked(next);
  };

  const handleRetry = () => {
    setAnswers({});
    setChecked({});
    setActiveIdx(0);
  };

  const renderQuestionCard = (q: LessonQuizQuestion, idx: number) => {
    const picked = answers[q.id];
    const isChecked = !!checked[q.id];
    const isRight = isChecked && picked === q.correctIndex;

    return (
      <div
        key={q.id}
        className="rounded-xl bg-white border border-[#E2E8F0] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
            {copy.questionOf(idx)}
          </span>
          {q.topic && (
            <span className="text-[11px] font-medium text-[#64748B] truncate max-w-[240px]">
              {q.topic}
            </span>
          )}
        </div>

        <div className="text-[15px] font-semibold text-[#172B4D] leading-relaxed">
          <MathText text={q.question} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {q.options.map((opt, optIdx) => {
            const isPicked = picked === optIdx;
            const isCorrectOpt = optIdx === q.correctIndex;
            let cls = 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0D9488]/60 hover:bg-white text-[#1E293B]';
            if (isChecked && isCorrectOpt) {
              cls = 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-semibold';
            } else if (isChecked && isPicked && !isCorrectOpt) {
              cls = 'border-red-400 bg-red-50 text-red-700';
            } else if (isPicked) {
              cls = 'border-[#172B4D] bg-[#EFF6FF] text-[#172B4D] font-medium';
            }
            return (
              <button
                key={optIdx}
                type="button"
                disabled={isChecked}
                onClick={() => handleSelect(q.id, optIdx)}
                className={`px-3.5 py-3 rounded-xl border text-sm text-left transition-all flex items-start gap-2.5 ${
                  isChecked ? 'cursor-default' : 'cursor-pointer'
                } ${cls}`}
              >
                <span className="shrink-0 w-5 h-5 rounded-md border border-current/25 inline-flex items-center justify-center text-[11px] font-bold mt-0.5">
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span className="flex-1 min-w-0">
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {!isChecked ? (
            <button
              type="button"
              disabled={picked === undefined}
              onClick={() => handleCheckOne(q.id)}
              className="px-4 min-h-[38px] bg-[#172B4D] text-white text-xs font-semibold rounded-lg disabled:opacity-40 hover:bg-[#1E3A68] transition-colors cursor-pointer"
            >
              {copy.checkBtn}
            </button>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                isRight ? 'text-[#0F766E]' : 'text-red-600'
              }`}
            >
              {isRight ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {isRight ? copy.correct : copy.incorrect}
            </span>
          )}

          {viewMode === 'step' && (
            <div className="flex items-center gap-2">
              {idx > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx - 1)}
                  className="inline-flex items-center gap-1 px-3 min-h-[36px] rounded-lg border border-[#CBD5E1] text-xs font-semibold text-[#172B4D] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {copy.prev}
                </button>
              )}
              {idx < total - 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx + 1)}
                  className="inline-flex items-center gap-1 px-3 min-h-[36px] rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0D9488] cursor-pointer"
                >
                  {copy.next}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {isChecked && (
          <div
            className={`p-3.5 rounded-xl border text-sm leading-relaxed ${
              isRight
                ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#134E4A]'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            <MathText text={q.explanation} />
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="lesson-quiz"
      className="mt-10 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-6 scroll-mt-20"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-1">
            <Sparkles className="w-4 h-4" />
            <span>{copy.heading}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#526071]">{copy.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex p-0.5 rounded-lg bg-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setViewMode('step')}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'step' ? 'bg-white text-[#172B4D] shadow-xs' : 'text-[#526071]'
              }`}
            >
              {copy.stepBtn}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'all' ? 'bg-white text-[#172B4D] shadow-xs' : 'text-[#526071]'
              }`}
            >
              {copy.allBtn}
            </button>
          </div>
          <span className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-xs font-mono font-bold text-[#172B4D] tabular-nums">
            {copy.scoreBadge}: {correctCount}/{total}
          </span>
        </div>
      </div>

      {/* Numbered Progress Pills */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto no-scrollbar pb-0.5">
        {questions.map((q, idx) => {
          const isChecked = !!checked[q.id];
          const isRight = isChecked && answers[q.id] === q.correctIndex;
          const isActive = viewMode === 'step' && activeIdx === idx;
          let cls = 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0D9488]';
          if (isChecked && isRight) cls = 'bg-[#0F766E] border-[#0F766E] text-white';
          else if (isChecked && !isRight) cls = 'bg-red-500 border-red-500 text-white';
          else if (isActive) cls = 'bg-[#172B4D] border-[#172B4D] text-white';
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setViewMode('step');
                setActiveIdx(idx);
              }}
              className={`min-w-[38px] h-9 px-3 rounded-lg border text-xs font-bold tabular-nums transition-all cursor-pointer ${cls}`}
            >
              {idx + 1}
            </button>
          );
        })}
        <div className="flex-1 min-w-[60px] h-2 bg-[#E2E8F0] rounded-full overflow-hidden ml-2">
          <div
            className="h-full bg-[#0D9488] rounded-full transition-all duration-300"
            style={{ width: `${(checkedCount / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Cards */}
      {viewMode === 'step' ? (
        renderQuestionCard(questions[activeIdx], activeIdx)
      ) : (
        <div className="space-y-4">
          {questions.map((q, idx) => renderQuestionCard(q, idx))}
          {!allDone && (
            <button
              type="button"
              disabled={Object.keys(answers).length === 0}
              onClick={handleCheckAll}
              className="inline-flex items-center gap-2 px-5 min-h-[42px] bg-[#172B4D] text-white text-xs font-semibold rounded-xl disabled:opacity-40 hover:bg-[#1E3A68] cursor-pointer"
            >
              <ListChecks className="w-4 h-4" />
              {copy.checkAllBtn}
            </button>
          )}
        </div>
      )}

      {/* Final Result Summary */}
      {allDone && (
        <div
          className={`mt-5 rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            passed
              ? 'bg-[#F0FDFA] border-[#99F6E4]'
              : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                passed ? 'bg-[#0F766E] text-white' : 'bg-amber-500 text-white'
              }`}
            >
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172B4D]">{copy.resultTitle}</h3>
              <p className="text-sm text-[#334155] mt-0.5">{copy.resultSub}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#172B4D] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {copy.retry}
            </button>
            {!isLessonCompleted && (
              <button
                type="button"
                onClick={onCompleteLesson}
                className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-xl bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0D9488] cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {copy.finishLesson}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
