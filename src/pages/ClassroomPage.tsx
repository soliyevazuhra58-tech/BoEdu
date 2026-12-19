import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  List,
  Maximize2,
  Minimize2,
  Save,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  enrollInCourse,
  fetchAllCourses,
  fetchUserBookmarks,
  fetchUserEnrollments,
  fetchUserNotes,
  issueCertificate,
  saveUserNote,
  toggleBookmark,
  updateLessonProgress,
} from '../lib/firebase/services';
import { getAllLessonsFlat } from '../data/categoriesAndCourses';
import { MarkdownLesson } from '../components/ui/MarkdownLesson';
import { LessonQuiz } from '../components/ui/LessonQuiz';
import type { CourseItem, EnrollmentRecord } from '../types/boedu';

export function ClassroomPage({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const { user, profile, language, t, navigate, awardXpAndActivity } = useApp();
  const [course, setCourse] = useState<CourseItem | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollmentRecord | null>(null);
  const [noteText, setNoteText] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState('');
  const [notesOpen, setNotesOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [certMsg, setCertMsg] = useState('');
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    let active = true;
    setLoading(true);
    setCertMsg('');
    setReadProgress(0);
    window.scrollTo({ top: 0, behavior: 'auto' });

    fetchAllCourses().then(async (courses) => {
      const found = courses.find((c) => c.id === courseId || c.slug === courseId) || null;
      if (!active) return;
      setCourse(found);
      if (found) {
        const [enrs, notes, bms] = await Promise.all([
          fetchUserEnrollments(user.uid),
          fetchUserNotes(user.uid),
          fetchUserBookmarks(user.uid),
        ]);
        if (!active) return;
        let enr = enrs.find((e) => e.courseId === found.id) || null;
        if (!enr) {
          enr = await enrollInCourse(found, lessonId);
        }
        setEnrollment(enr);
        const existingNote = notes.find((n) => n.courseId === found.id && n.lessonId === lessonId);
        setNoteText(existingNote?.content || '');
        setBookmarked(bms.some((b) => b.itemType === 'lesson' && b.itemId === lessonId));
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [courseId, lessonId, user, navigate]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [lessonId]);

  const flatLessons = useMemo(() => (course ? getAllLessonsFlat(course) : []), [course]);
  const currentIdx = Math.max(0, flatLessons.findIndex((l) => l.id === lessonId));
  const lesson = flatLessons[currentIdx];

  if (loading || !course || !lesson) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-6 text-sm text-[#526071]">
        {t('loading')}
      </div>
    );
  }

  const completedIds = enrollment?.completedLessonIds || [];
  const isCompleted = completedIds.includes(lesson.id);
  const prevLesson = currentIdx > 0 ? flatLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx < flatLessons.length - 1 ? flatLessons[currentIdx + 1] : null;

  const handleMarkComplete = async () => {
    const res = await updateLessonProgress(course.id, lesson.id, flatLessons.length, true);
    setEnrollment((prev) =>
      prev
        ? { ...prev, progressPercent: res.progressPercent, completedLessonIds: res.completedLessonIds, status: res.status }
        : prev
    );
    await awardXpAndActivity(isCompleted ? 0 : 40, lesson.durationMinutes);

    if (res.progressPercent >= 100 && user) {
      const cert = await issueCertificate({
        studentName: profile?.fullName || user.displayName || 'BoEdu Learner',
        title: course.title[language],
        certificateType: 'course_completion',
        referenceId: course.id,
      });
      setCertMsg(`Tabriklaymiz! Kurs yakunlandi. Sertifikat ID: ${cert.id}`);
    }
  };

  const handleSaveNote = async () => {
    if (!noteText.trim()) return;
    await saveUserNote(course.id, lesson.id, lesson.title[language], noteText);
    setNoteSavedMsg(t('saved'));
    setTimeout(() => setNoteSavedMsg(''), 2500);
  };

  const handleToggleBookmark = async () => {
    const state = await toggleBookmark('lesson', lesson.id, `${course.title[language]} — ${lesson.title[language]}`, course.category);
    setBookmarked(state);
  };

  const handleDownloadMarkdown = () => {
    const md = `# ${lesson.title[language]}\n\n> ${lesson.summary[language]}\n\n${lesson.content[language]}\n`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.id}-${lesson.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollToQuiz = () => {
    const el = document.getElementById('lesson-quiz');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const quizList =
    lesson.quizQuestions && lesson.quizQuestions.length > 0
      ? lesson.quizQuestions
      : lesson.exercisePrompt
      ? [
          {
            id: `${lesson.id}-q1`,
            question: lesson.exercisePrompt.question,
            options: lesson.exercisePrompt.options,
            correctIndex: lesson.exercisePrompt.correctIndex,
            explanation: lesson.exercisePrompt.explanation,
          },
        ]
      : [];

  const renderSectionedCurriculum = (onSelect: (id: string) => void) => (
    <div className="divide-y divide-[#E2E8F0]">
      {course.sections.map((sec) => (
        <div key={sec.id}>
          <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] truncate">
              {sec.title[language]}
            </p>
          </div>
          <div className="divide-y divide-[#F1F5F9]">
            {sec.lessons.map((item) => {
              const globalIdx = flatLessons.findIndex((f) => f.id === item.id);
              const active = item.id === lesson.id;
              const done = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className={`w-full px-4 py-3 min-h-[48px] flex items-start gap-3 text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#F0FDFA] border-l-2 border-l-[#0D9488]' : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  ) : (
                    <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-[#0F766E]' : 'text-[#94A3B8]'}`} />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className={`text-[13px] leading-snug ${active ? 'font-semibold text-[#0F766E]' : 'font-medium text-[#1E293B]'}`}>
                      {globalIdx + 1}. {item.title[language]}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5 tabular-nums">{item.durationMinutes} min</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Minimal Sticky Topbar + Reading Progress Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
        <div className="h-14 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => navigate('/lessons')}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-lg text-xs font-semibold text-[#172B4D] hover:bg-[#F1F5F9] transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{t('lessonsNav')}</span>
            </button>
            <span className="text-[#CBD5E1] hidden sm:inline">/</span>
            <button
              onClick={() => navigate(`/courses/${course.slug}`)}
              className="text-xs font-medium text-[#526071] hover:text-[#172B4D] truncate max-w-[150px] sm:max-w-xs cursor-pointer"
            >
              {course.title[language]}
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="hidden md:inline text-xs font-mono font-semibold text-[#0F766E] tabular-nums mr-1">
              {completedIds.length}/{flatLessons.length}
            </span>
            <button
              onClick={() => setFocusMode((v) => !v)}
              title={focusMode ? 'Oddiy rejim' : 'Diqqat rejimi'}
              className="hidden lg:inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-[#526071] hover:text-[#172B4D] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              {focusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={handleToggleBookmark}
              aria-label={bookmarked ? t('savedBookmark') : t('bookmark')}
              className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-[#526071] hover:text-[#172B4D] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#0D9488] text-[#0D9488]' : ''}`} />
            </button>
            <button
              onClick={() => setCurriculumOpen(true)}
              aria-label={t('curriculum')}
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg bg-[#172B4D] text-xs font-medium text-white cursor-pointer"
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">{t('curriculum')}</span>
            </button>
          </div>
        </div>
        {/* Thin Reading Progress Line */}
        <div className="h-[2px] w-full bg-[#E2E8F0]">
          <div
            className="h-full bg-[#0D9488] transition-[width] duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </header>

      <div
        className={`flex-1 w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 gap-6 ${
          focusMode ? 'max-w-3xl' : 'max-w-7xl lg:grid-cols-12'
        }`}
      >
        {/* Main Distraction-Free Reader */}
        <main className={focusMode ? 'space-y-6' : 'lg:col-span-8 space-y-6 min-w-0'}>
          {certMsg && (
            <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#0F766E]">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Award className="w-5 h-5" />
                {certMsg}
              </span>
              <button
                onClick={() => navigate('/certificates')}
                className="px-3.5 py-1.5 bg-[#0F766E] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {t('certificates')}
              </button>
            </div>
          )}

          <article key={lesson.id} className="boedu-page-enter bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="px-5 py-7 sm:px-9 sm:py-9">
              {/* Clean Eyebrow & Quick Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#64748B]">
                  <span className="text-[#0F766E] font-semibold">
                    {currentIdx + 1} / {flatLessons.length} · {lesson.sectionTitle[language]}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {lesson.durationMinutes} min
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {quizList.length > 0 && (
                    <button
                      type="button"
                      onClick={scrollToQuiz}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg bg-[#F0FDFA] border border-[#99F6E4] text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{quizList.length} ta test</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Balanced Editorial Title */}
              <h1 className="text-2xl sm:text-3xl font-bold text-[#172B4D] leading-tight tracking-tight mb-4">
                {lesson.title[language]}
              </h1>

              {/* Concise Summary Lead */}
              <p className="text-[15px] text-[#526071] leading-relaxed pl-4 border-l-2 border-[#0D9488] mb-7">
                {lesson.summary[language]}
              </p>

              {/* Rich Markdown + LaTeX + Syntax-Highlighted Lesson Body */}
              <MarkdownLesson content={lesson.content[language]} />

              {/* 5-Question Interactive Post-Lesson Quiz */}
              {quizList.length > 0 && (
                <LessonQuiz
                  lessonId={lesson.id}
                  questions={quizList}
                  language={language}
                  isLessonCompleted={isCompleted}
                  onCompleteLesson={handleMarkComplete}
                />
              )}

              {/* Lesson Footer Navigation */}
              <div className="mt-9 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  onClick={handleMarkComplete}
                  className={`inline-flex items-center justify-center gap-2 px-5 min-h-[44px] text-sm font-semibold rounded-xl active:scale-[0.98] transition-all cursor-pointer ${
                    isCompleted
                      ? 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]'
                      : 'bg-[#0F766E] text-white hover:bg-[#0D9488]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {isCompleted ? t('lessonCompleted') : t('markComplete')}
                </button>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  {prevLesson && (
                    <button
                      onClick={() => navigate(`/classroom/${course.id}/${prevLesson.id}`)}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] border border-[#CBD5E1] text-xs font-semibold text-[#172B4D] rounded-xl hover:bg-[#F5F7FA] transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      {t('prevLesson')}
                    </button>
                  )}
                  {nextLesson && (
                    <button
                      onClick={() => navigate(`/classroom/${course.id}/${nextLesson.id}`)}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] bg-[#172B4D] text-white text-xs font-semibold rounded-xl hover:bg-[#1E3A68] transition-all cursor-pointer"
                    >
                      {t('nextLesson')}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>

          {/* Compact Collapsible Utilities Row (Notes + Markdown Export) */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 flex items-center justify-between gap-3">
              <button
                onClick={() => setNotesOpen((v) => !v)}
                className="text-sm font-semibold text-[#172B4D] hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                {t('notes')} {noteText.trim() ? '· ●' : ''}
              </button>
              <button
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#526071] hover:text-[#172B4D] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>.md yuklash</span>
              </button>
            </div>
            {notesOpen && (
              <div className="px-5 pb-5 pt-2 border-t border-[#F1F5F9]">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  rows={4}
                  placeholder={t('notePlaceholder')}
                  className="w-full p-3 text-sm border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#0D9488] mb-3"
                />
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleSaveNote}
                    className="inline-flex items-center gap-2 px-4 min-h-[38px] bg-[#172B4D] text-white text-xs font-semibold rounded-lg hover:bg-[#1E3A68] cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {t('saveNote')}
                  </button>
                  {noteSavedMsg && <span className="text-xs font-semibold text-[#0F766E]">{noteSavedMsg}</span>}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Clean Sectioned Curriculum Sidebar */}
        {!focusMode && (
          <aside className="hidden lg:block lg:col-span-4">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden sticky top-20">
              <div className="px-4 py-3.5 border-b border-[#E2E8F0]">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm font-bold text-[#172B4D]">{t('curriculum')}</h2>
                  <span className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                    {enrollment?.progressPercent || 0}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0D9488] rounded-full transition-all duration-300"
                    style={{ width: `${enrollment?.progressPercent || 0}%` }}
                  />
                </div>
              </div>
              <div className="max-h-[72vh] overflow-y-auto">
                {renderSectionedCurriculum((id) => navigate(`/classroom/${course.id}/${id}`))}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Mobile Curriculum Slide-In Drawer */}
      {curriculumOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="boedu-drawer-left w-[86vw] max-w-xs bg-white h-full border-r border-[#E2E8F0] flex flex-col shadow-xl">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E2E8F0] shrink-0">
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#172B4D] truncate">{t('curriculum')}</h2>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {completedIds.length} / {flatLessons.length}
                </p>
              </div>
              <button
                onClick={() => setCurriculumOpen(false)}
                aria-label="Close curriculum"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5 text-[#172B4D]" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderSectionedCurriculum((id) => {
                setCurriculumOpen(false);
                navigate(`/classroom/${course.id}/${id}`);
              })}
            </div>
          </div>
          <div
            className="boedu-backdrop-enter flex-1 bg-black/40"
            onClick={() => setCurriculumOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
