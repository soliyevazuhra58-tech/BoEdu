import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, CheckCircle2, Clock, FileText, Layers, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  addCourseReview,
  enrollInCourse,
  fetchAllCourses,
  fetchCourseReviews,
  fetchUserBookmarks,
  fetchUserEnrollments,
  toggleBookmark,
} from '../lib/firebase/services';
import { CATEGORIES, getAllLessonsFlat } from '../data/categoriesAndCourses';
import type { CourseItem, CourseReview, EnrollmentRecord } from '../types/boedu';

export function CourseDetailPage({ slug }: { slug: string }) {
  const { language, t, navigate, user, profile, awardXpAndActivity } = useApp();
  const [course, setCourse] = useState<CourseItem | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollmentRecord | null>(null);
  const [reviews, setReviews] = useState<CourseReview[]>([]);
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchAllCourses().then(async (list) => {
      const found = list.find((c) => c.slug === slug || c.id === slug) || null;
      if (!active) return;
      setCourse(found);
      if (found) {
        const revs = await fetchCourseReviews(found.id);
        if (active) setReviews(revs);
        if (user) {
          const [enrs, bms] = await Promise.all([
            fetchUserEnrollments(user.uid),
            fetchUserBookmarks(user.uid),
          ]);
          if (active) {
            setEnrollment(enrs.find((e) => e.courseId === found.id) || null);
            setBookmarked(bms.some((b) => b.itemType === 'course' && b.itemId === found.id));
          }
        }
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug, user]);

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-16 text-sm text-[#526071]">{t('loading')}</div>;
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#172B4D] mb-3">{t('noResults')}</h1>
        <button
          onClick={() => navigate('/explore')}
          className="px-5 py-2.5 bg-[#172B4D] text-white text-sm font-medium rounded-lg cursor-pointer"
        >
          {t('viewAllCourses')}
        </button>
      </div>
    );
  }

  const allLessons = getAllLessonsFlat(course);
  const cat = CATEGORIES.find((c) => c.id === course.category);
  const firstLessonId = allLessons[0]?.id || 'l1';

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setEnrolling(true);
    try {
      const enr = await enrollInCourse(course, firstLessonId);
      setEnrollment(enr);
      await awardXpAndActivity(25, 0);
      navigate(`/classroom/${course.id}/${enr.lastLessonId || firstLessonId}`);
    } finally {
      setEnrolling(false);
    }
  };

  const handleToggleBookmark = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    const nowBookmarked = await toggleBookmark('course', course.id, course.title[language], course.category);
    setBookmarked(nowBookmarked);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !comment.trim()) return;
    setSubmittingReview(true);
    try {
      await addCourseReview(course.id, rating, comment.trim(), profile?.fullName || user.displayName || 'Student');
      setComment('');
      const revs = await fetchCourseReviews(course.id);
      setReviews(revs);
      setFeedback(t('saved'));
      setTimeout(() => setFeedback(''), 2500);
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-[80vh] pb-16">
      {/* Header Band */}
      <div className="bg-[#172B4D] text-white py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('viewAllCourses')}
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-[#2DD4BF] mb-3">
                {cat ? cat.name[language] : course.category} · {t(course.difficulty)} · {t('freeLabel')}
              </p>
              <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight mb-4">
                {course.title[language]}
              </h1>
              <p className="text-base text-slate-300 leading-relaxed mb-6 max-w-2xl">
                {course.description[language]}
              </p>
              <div className="flex flex-wrap items-center gap-5 text-sm text-slate-200 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#2DD4BF]" />
                  {course.lessonCount} {t('lessons')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#2DD4BF]" />
                  {course.durationHours} {t('hours')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  {course.rating.toFixed(1)}
                </span>
                <span className="text-slate-300">{course.author}</span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white text-[#1E293B] rounded-xl p-6 border border-[#E2E8F0]">
              <p className="text-xs font-semibold text-[#0F766E] mb-1">{t('freeLabel')} (MVP)</p>
              <p className="text-2xl font-bold text-[#172B4D] mb-4">0 so‘m</p>
              {enrollment ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#526071]">
                    <span>{t('overallProgress')}</span>
                    <span className="font-mono font-semibold text-[#172B4D]">{enrollment.progressPercent}%</span>
                  </div>
                  <div className="h-2 bg-[#EDF1F6] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D9488] rounded-full"
                      style={{ width: `${enrollment.progressPercent}%` }}
                    />
                  </div>
                  <button
                    onClick={() => navigate(`/classroom/${course.id}/${enrollment.lastLessonId || firstLessonId}`)}
                    className="w-full py-3 bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] transition-colors cursor-pointer"
                  >
                    {t('continueLearning')}
                  </button>
                </div>
              ) : (
                <button
                  disabled={enrolling}
                  onClick={handleEnroll}
                  className="w-full py-3 bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {enrolling ? t('loading') : t('enrollFree')}
                </button>
              )}

              <button
                onClick={handleToggleBookmark}
                className="w-full mt-3 py-2.5 border border-[#CBD5E1] text-[#172B4D] text-sm font-medium rounded-lg hover:bg-[#F5F7FA] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#0F766E] text-[#0F766E]' : ''}`} />
                {bookmarked ? t('savedBookmark') : t('bookmark')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Objectives */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
            <h2 className="text-lg font-bold text-[#172B4D] mb-4">Nimalarni o‘rganasiz</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1E293B]">
              {course.objectives[language].map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
            <div className="p-6 border-b border-[#E2E8F0]">
              <h2 className="text-lg font-bold text-[#172B4D]">{t('curriculum')}</h2>
            </div>
            <div className="divide-y divide-[#E2E8F0]">
              {course.sections.map((sec) => (
                <div key={sec.id} className="p-6">
                  <h3 className="text-sm font-semibold text-[#172B4D] mb-3">{sec.title[language]}</h3>
                  <div className="space-y-2">
                    {sec.lessons.map((lesson) => {
                      const done = enrollment?.completedLessonIds?.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          onClick={() =>
                            enrollment
                              ? navigate(`/classroom/${course.id}/${lesson.id}`)
                              : handleEnroll()
                          }
                          className="w-full flex items-center justify-between gap-4 p-3 rounded-lg hover:bg-[#F5F7FA] text-left transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                            ) : (
                              <FileText className="w-4 h-4 text-[#64748B] shrink-0" />
                            )}
                            <span className="text-sm font-medium text-[#1E293B] truncate">
                              {lesson.title[language]}
                            </span>
                          </div>
                          <span className="text-xs text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
                            {lesson.durationMinutes} min
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
            <h2 className="text-lg font-bold text-[#172B4D] mb-4">Fikrlar va baholar</h2>
            {user && (
              <form onSubmit={handleReviewSubmit} className="mb-6 pb-6 border-b border-[#E2E8F0] space-y-3">
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating ? 'text-amber-500 fill-amber-500' : 'text-[#CBD5E1]'
                        }`}
                      />
                    </button>
                  ))}
                  {feedback && <span className="text-xs text-[#0F766E] ml-2">{feedback}</span>}
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={2}
                  placeholder="Kurs haqidagi fikringizni yozing..."
                  className="w-full p-3 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#0D9488]"
                />
                <button
                  disabled={submittingReview || !comment.trim()}
                  type="submit"
                  className="px-4 py-2 bg-[#172B4D] text-white text-xs font-semibold rounded-lg disabled:opacity-50 cursor-pointer"
                >
                  {t('saveChanges')}
                </button>
              </form>
            )}
            {reviews.length === 0 ? (
              <p className="text-sm text-[#526071]">Hozircha fikrlar yo‘q. Birinchi bo‘lib baho qoldiring.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-[#E2E8F0] pb-4 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#172B4D]">{rev.userName}</span>
                      <span className="text-amber-600 font-medium">{'★'.repeat(rev.rating)}</span>
                    </div>
                    <p className="text-sm text-[#526071]">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
            <h3 className="text-sm font-bold text-[#172B4D] mb-3">Talab etiladigan bilimlar</h3>
            <ul className="space-y-2 text-sm text-[#526071]">
              {course.prerequisites[language].map((p, i) => (
                <li key={i}>• {p}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
