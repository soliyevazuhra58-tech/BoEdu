import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fetchAllCourses, fetchUserEnrollments } from '../lib/firebase/services';
import { getAllLessonsCatalog, SEED_COURSES } from '../data/categoriesAndCourses';
import { Reveal } from '../components/ui/Motion';
import type { CourseItem, EnrollmentRecord, LessonType } from '../types/boedu';

type TypeFilter = 'all' | LessonType;

export function LessonsPage({ initialCourseId = '' }: { initialCourseId?: string }) {
  const { user, language, t, navigate } = useApp();
  const [courses, setCourses] = useState<CourseItem[]>(SEED_COURSES);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [query, setQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(initialCourseId || 'all');
  const [selectedType, setSelectedType] = useState<TypeFilter>('all');
  const [visibleCount, setVisibleCount] = useState(36);

  useEffect(() => {
    setSelectedCourse(initialCourseId || 'all');
  }, [initialCourseId]);

  useEffect(() => {
    setVisibleCount(36);
  }, [query, selectedCourse, selectedType]);

  useEffect(() => {
    let active = true;
    fetchAllCourses()
      .then((cs) => {
        if (active && cs.length > 0) setCourses(cs);
      })
      .catch(() => {
        // Fallback to bundled SEED_COURSES gracefully
      });
    if (user) {
      fetchUserEnrollments(user.uid)
        .then((enrs) => {
          if (active) setEnrollments(enrs);
        })
        .catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [user]);

  const completedMap = useMemo(() => {
    const map = new Set<string>();
    for (const e of enrollments) {
      for (const lid of e.completedLessonIds || []) {
        map.add(`${e.courseId}::${lid}`);
      }
    }
    return map;
  }, [enrollments]);

  const allLessons = useMemo(() => getAllLessonsCatalog(courses), [courses]);

  const totalMinutes = useMemo(
    () => allLessons.reduce((sum, l) => sum + l.durationMinutes, 0),
    [allLessons]
  );

  const completedCount = useMemo(
    () => allLessons.filter((l) => completedMap.has(`${l.courseId}::${l.id}`)).length,
    [allLessons, completedMap]
  );

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allLessons.filter((l) => {
      if (selectedCourse !== 'all' && l.courseId !== selectedCourse) return false;
      if (selectedType !== 'all' && l.type !== selectedType) return false;
      if (!q) return true;
      return (
        l.title[language].toLowerCase().includes(q) ||
        l.summary[language].toLowerCase().includes(q) ||
        l.courseTitle[language].toLowerCase().includes(q) ||
        l.sectionTitle[language].toLowerCase().includes(q)
      );
    });
  }, [allLessons, selectedCourse, selectedType, query, language]);

  const typeMeta: Record<LessonType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
    text: {
      label: language === 'ru' ? 'Конспект' : language === 'en' ? 'Reading' : 'Nazariy dars',
      icon: BookOpen,
    },
    exercise: {
      label: language === 'ru' ? 'Практика' : language === 'en' ? 'Practice' : 'Amaliy mashq',
      icon: Code2,
    },
    pdf: {
      label: 'PDF',
      icon: FileText,
    },
    resource: {
      label: language === 'ru' ? 'Ресурс' : language === 'en' ? 'Resource' : 'Resurs',
      icon: Layers,
    },
  };

  const typeTabs: Array<{ id: TypeFilter; label: string }> = [
    { id: 'all', label: t('all') },
    { id: 'text', label: language === 'ru' ? 'Текст' : language === 'en' ? 'Reading' : 'Matn' },
    { id: 'exercise', label: language === 'ru' ? 'Практика' : language === 'en' ? 'Practice' : 'Mashq' },
    { id: 'pdf', label: 'PDF' },
    { id: 'resource', label: language === 'ru' ? 'Ресурсы' : language === 'en' ? 'Resources' : 'Resurs' },
  ];

  const resetFilters = () => {
    setQuery('');
    setSelectedCourse('all');
    setSelectedType('all');
  };

  const labels = {
    uz: {
      title: 'Barcha darslar',
      subtitle: 'Har bir fan va kurs bo‘yicha bosqichma-bosqich bepul darslar, LaTeX formulalar va interaktiv mashqlar.',
      search: 'Dars, mavzu yoki kurs qidiring...',
      allCourses: 'Barcha kurslar',
      totalLessons: 'Jami darslar',
      totalCourses: 'Kurslar soni',
      totalHours: 'Umumiy hajm',
      completed: 'Tugatilgan',
      openLesson: 'Darsni ochish',
      reviewLesson: 'Qayta ko‘rish',
      interactive: 'Interaktiv mashq',
      min: 'daq',
      viewSyllabus: 'Kurs dasturi',
    },
    en: {
      title: 'All Lessons',
      subtitle: 'Browse every free lesson across all BoEdu courses with step-by-step explanations, formulas, and self-checks.',
      search: 'Search lessons, topics, or courses...',
      allCourses: 'All courses',
      totalLessons: 'Total lessons',
      totalCourses: 'Courses',
      totalHours: 'Study time',
      completed: 'Completed',
      openLesson: 'Open lesson',
      reviewLesson: 'Review',
      interactive: 'Interactive quiz',
      min: 'min',
      viewSyllabus: 'Course syllabus',
    },
    ru: {
      title: 'Все уроки',
      subtitle: 'Полный каталог бесплатных уроков по всем курсам с формулами, примерами и интерактивной проверкой.',
      search: 'Поиск урока, темы или курса...',
      allCourses: 'Все курсы',
      totalLessons: 'Всего уроков',
      totalCourses: 'Курсов',
      totalHours: 'Объём',
      completed: 'Пройдено',
      openLesson: 'Открыть урок',
      reviewLesson: 'Повторить',
      interactive: 'Интерактивный тест',
      min: 'мин',
      viewSyllabus: 'Программа курса',
    },
  }[language];

  return (
    <div className="bg-[#F5F7FA] min-h-[75vh] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-7 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0F766E] tracking-wide mb-2">
                BoEdu Classroom · 100% {t('freeLabel')}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#172B4D] tracking-tight">
                {labels.title}
              </h1>
              <p className="text-sm sm:text-base text-[#526071] mt-2 leading-relaxed">
                {labels.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 tabular-nums shrink-0">
              <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl px-4 py-3">
                <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{allLessons.length}</p>
                <p className="text-xs text-[#526071]">{labels.totalLessons}</p>
              </div>
              <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl px-4 py-3">
                <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{courses.length}</p>
                <p className="text-xs text-[#526071]">{labels.totalCourses}</p>
              </div>
              <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl px-4 py-3">
                <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{Math.round(totalMinutes / 60)}+</p>
                <p className="text-xs text-[#526071]">{labels.totalHours}</p>
              </div>
              <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl px-4 py-3">
                <p className="text-xl sm:text-2xl font-bold text-[#0F766E]">{completedCount}</p>
                <p className="text-xs text-[#0F766E]">{labels.completed}</p>
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-6 pt-5 border-t border-[#E2E8F0] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-7 relative">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={labels.search}
                  className="w-full min-h-[44px] pl-10 pr-4 bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl text-sm text-[#1E293B] placeholder:text-[#64748B] focus:outline-none focus:border-[#0D9488]"
                />
              </div>
              <div className="md:col-span-5">
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  aria-label={t('category')}
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl text-sm text-[#1E293B] focus:outline-none focus:border-[#0D9488] cursor-pointer"
                >
                  <option value="all">{labels.allCourses} ({courses.length})</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title[language]} ({c.lessonCount})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {typeTabs.map((tab) => {
                  const active = selectedType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedType(tab.id)}
                      className={`px-3.5 min-h-[36px] rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#172B4D] text-white'
                          : 'bg-[#F5F7FA] text-[#526071] hover:bg-[#E2E8F0] hover:text-[#172B4D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {(query || selectedCourse !== 'all' || selectedType !== 'all') && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#0F766E] hover:text-[#172B4D] cursor-pointer"
                >
                  {t('resetFilters')}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Lessons Grid */}
        {filteredLessons.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-12 text-center">
            <BookOpen className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
            <h2 className="text-lg font-semibold text-[#172B4D]">{t('noResults')}</h2>
            <p className="text-sm text-[#526071] mt-1 mb-5">{t('noResultsSub')}</p>
            <button
              onClick={resetFilters}
              className="px-5 min-h-[42px] bg-[#172B4D] text-white text-sm font-medium rounded-lg hover:bg-[#1E3A68] cursor-pointer"
            >
              {t('resetFilters')}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredLessons.slice(0, visibleCount).map((lesson, idx) => {
                const meta = typeMeta[lesson.type] || typeMeta.text;
                const TypeIcon = meta.icon;
                const isDone = completedMap.has(`${lesson.courseId}::${lesson.id}`);

                const handleOpen = () => {
                  if (user) {
                    navigate(`/classroom/${lesson.courseId}/${lesson.id}`);
                  } else {
                    navigate(`/courses/${lesson.courseSlug}`);
                  }
                };

                return (
                  <Reveal key={`${lesson.courseId}-${lesson.id}`} delayMs={Math.min((idx % 12) * 20, 180)}>
                    <article className="boedu-lesson-card h-full bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col boedu-card-interactive hover:border-[#0D9488]">
                      {/* Top row */}
                      <div className="flex items-center justify-between gap-2 text-xs mb-3">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E]">
                          <TypeIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{meta.label}</span>
                        </span>
                        <div className="flex items-center gap-2 text-[#64748B] tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {lesson.durationMinutes} {labels.min}
                          </span>
                          {isDone && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#0D9488]"
                              aria-label={t('lessonCompleted')}
                            />
                          )}
                        </div>
                      </div>

                      {/* Course & Section */}
                      <p className="text-[11px] font-medium text-[#64748B] mb-1 truncate">
                        #{String(lesson.lessonOrder).padStart(2, '0')} · {lesson.courseTitle[language]}
                      </p>

                      {/* Title & Summary */}
                      <h2 className="text-base font-semibold text-[#172B4D] leading-snug mb-2">
                        {lesson.title[language]}
                      </h2>
                      <p className="text-sm text-[#526071] leading-relaxed line-clamp-2 mb-4 flex-1">
                        {lesson.summary[language]}
                      </p>

                      {/* Footer actions */}
                      <div className="pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          {lesson.quizQuestions && lesson.quizQuestions.length > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E]">
                              <Sparkles className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">
                                {language === 'ru'
                                  ? `${lesson.quizQuestions.length} тестов`
                                  : language === 'en'
                                  ? `${lesson.quizQuestions.length}-question quiz`
                                  : `${lesson.quizQuestions.length} ta test`}
                              </span>
                            </span>
                          ) : lesson.exercisePrompt ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E]">
                              <Sparkles className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{labels.interactive}</span>
                            </span>
                          ) : (
                            <button
                              onClick={() => navigate(`/courses/${lesson.courseSlug}`)}
                              className="text-[11px] font-medium text-[#64748B] hover:text-[#172B4D] cursor-pointer truncate block max-w-[140px]"
                            >
                              {labels.viewSyllabus}
                            </button>
                          )}
                        </div>

                        <button
                          onClick={handleOpen}
                          className={`inline-flex items-center gap-1.5 px-3.5 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isDone
                              ? 'bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]'
                              : 'bg-[#172B4D] text-white hover:bg-[#1E3A68]'
                          }`}
                        >
                          <span>{isDone ? labels.reviewLesson : labels.openLesson}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {visibleCount < filteredLessons.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + 36)}
                  className="px-6 min-h-[44px] rounded-xl bg-white border border-[#CBD5E1] text-sm font-semibold text-[#172B4D] hover:border-[#0D9488] hover:text-[#0F766E] active:scale-[0.98] transition-all cursor-pointer"
                >
                  {language === 'ru'
                    ? `Показать ещё (${filteredLessons.length - visibleCount})`
                    : language === 'en'
                    ? `Load more (${filteredLessons.length - visibleCount} remaining)`
                    : `Yana ko‘rsatish (${filteredLessons.length - visibleCount} ta qoldi)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
