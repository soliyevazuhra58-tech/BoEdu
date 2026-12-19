import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Send,
  Sparkles,
  Trash2,
  Trophy,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useApp } from '../context/AppContext';
import {
  addComment,
  createDiscussion,
  deleteUserNote,
  fetchAllCourses,
  fetchAssignments,
  fetchComments,
  fetchDiscussions,
  fetchLeaderboard,
  fetchUserAttempts,
  fetchUserBookmarks,
  fetchUserCertificates,
  fetchUserEnrollments,
  fetchUserMistakes,
  fetchUserNotes,
  fetchUserSubmissions,
  issueCertificate,
  submitAssignment,
} from '../lib/firebase/services';
import { ACHIEVEMENTS, SUBJECT_LABELS } from '../data/examsAndAssignments';
import { CourseCard } from '../components/courses/CourseCard';
import { DashboardShell } from '../components/layout/DashboardShell';
import type {
  AssignmentItem,
  BookmarkRecord,
  CertificateRecord,
  CourseItem,
  DiscussionComment,
  DiscussionThread,
  EnrollmentRecord,
  Language,
  LeaderboardEntry,
  MistakeItem,
  StudentStats,
  StudyNote,
  SubmissionRecord,
  TestAttemptRecord,
} from '../types/boedu';

export type DashboardSection =
  | 'overview'
  | 'my-learning'
  | 'my-tests'
  | 'assignments'
  | 'certificates'
  | 'achievements'
  | 'bookmarks'
  | 'notes'
  | 'calendar'
  | 'community'
  | 'settings';

export function DashboardPage({ section = 'overview' }: { section?: DashboardSection }) {
  const { user, profile, language, setLanguage, t, navigate, updateUserProfile } = useApp();
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>([]);
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [discussions, setDiscussions] = useState<DiscussionThread[]>([]);
  const [loading, setLoading] = useState(true);

  // Assignment modal/inline state
  const [activeAssignId, setActiveAssignId] = useState<string | null>(null);
  const [assignText, setAssignText] = useState('');
  const [assignSaved, setAssignSaved] = useState('');

  // Community state
  const [discTitle, setDiscTitle] = useState('');
  const [discBody, setDiscBody] = useState('');
  const [discCat, setDiscCat] = useState('Matematika');
  const [expandedDiscId, setExpandedDiscId] = useState<string | null>(null);
  const [commentsMap, setCommentsMap] = useState<Record<string, DiscussionComment[]>>({});
  const [replyText, setReplyText] = useState('');

  // Settings state
  const [editName, setEditName] = useState(profile?.fullName || '');
  const [editGoal, setEditGoal] = useState(profile?.goal || '');
  const [settingsSaved, setSettingsSaved] = useState('');

  useEffect(() => {
    setEditName(profile?.fullName || '');
    setEditGoal(profile?.goal || '');
  }, [profile?.fullName, profile?.goal]);

  const [offlineBanner, setOfflineBanner] = useState(false);

  const loadData = async () => {
    if (!user) return;
    setLoading(true);
    setOfflineBanner(false);
    try {
      const results = await Promise.allSettled([
        fetchAllCourses(),
        fetchUserEnrollments(user.uid),
        fetchUserAttempts(user.uid),
        fetchUserMistakes(user.uid),
        fetchUserNotes(user.uid),
        fetchUserBookmarks(user.uid),
        fetchAssignments(),
        fetchUserSubmissions(user.uid),
        fetchUserCertificates(user.uid),
        fetchLeaderboard(),
        fetchDiscussions(),
      ]);
      const [cs, enrs, atts, mists, nts, bms, asgs, subs, certs, lb, discs] = results;
      if (cs.status === 'fulfilled') setCourses(cs.value);
      if (enrs.status === 'fulfilled') setEnrollments(enrs.value);
      if (atts.status === 'fulfilled') setAttempts(atts.value);
      if (mists.status === 'fulfilled') setMistakes(mists.value.filter((m) => !m.resolved));
      if (nts.status === 'fulfilled') setNotes(nts.value);
      if (bms.status === 'fulfilled') setBookmarks(bms.value);
      if (asgs.status === 'fulfilled') setAssignments(asgs.value);
      if (subs.status === 'fulfilled') setSubmissions(subs.value);
      if (certs.status === 'fulfilled') setCertificates(certs.value);
      if (lb.status === 'fulfilled') setLeaderboard(lb.value);
      if (discs.status === 'fulfilled') setDiscussions(discs.value);

      if (results.some((r) => r.status === 'rejected')) {
        setOfflineBanner(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const stats: StudentStats = useMemo(() => {
    const completedLessons = enrollments.reduce((sum, e) => sum + (e.completedLessonIds?.length || 0), 0);
    const completedCourses = enrollments.filter((e) => e.status === 'completed' || e.progressPercent >= 100).length;
    const questionsAnswered = attempts.reduce((sum, a) => sum + a.totalQuestions, 0);
    return {
      enrolledCount: enrollments.length,
      completedCourses,
      completedLessons,
      testAttempts: attempts.length,
      questionsAnswered,
      streakDays: profile?.streakDays || 0,
      certificatesCount: certificates.length,
      xp: profile?.xp || 0,
    };
  }, [enrollments, attempts, profile, certificates]);

  const avgProgress = useMemo(() => {
    if (enrollments.length === 0) return 0;
    return Math.round(enrollments.reduce((s, e) => s + (e.progressPercent || 0), 0) / enrollments.length);
  }, [enrollments]);

  const subjectChartData = useMemo(() => {
    const map: Record<string, { sum: number; count: number }> = {};
    attempts.forEach((a) => {
      const key = a.subject || 'mixed';
      if (!map[key]) map[key] = { sum: 0, count: 0 };
      map[key].sum += a.scorePercent;
      map[key].count += 1;
    });
    return Object.entries(map).map(([k, v]) => ({
      name: SUBJECT_LABELS[k]?.[language] || k,
      score: Math.round(v.sum / v.count),
    }));
  }, [attempts, language]);

  const testSummary = useMemo(() => {
    const totalAttempts = attempts.length;
    const avgScore =
      totalAttempts === 0
        ? 0
        : Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / totalAttempts);
    const totalCorrect = attempts.reduce((s, a) => s + a.correctCount, 0);
    return { totalAttempts, avgScore, totalCorrect, unresolvedMistakes: mistakes.length };
  }, [attempts, mistakes]);

  const handleAssignSubmit = async (assign: AssignmentItem) => {
    if (!user || !assignText.trim()) return;
    await submitAssignment(assign, profile?.fullName || user.displayName || 'Student', assignText);
    setAssignText('');
    setActiveAssignId(null);
    setAssignSaved('Topshiriq muvaffaqiyatli yuborildi.');
    const subs = await fetchUserSubmissions(user.uid);
    setSubmissions(subs);
    setTimeout(() => setAssignSaved(''), 3000);
  };

  const handleClaimAchievementCert = async (achId: string, achTitle: string) => {
    if (!user) return;
    await issueCertificate({
      studentName: profile?.fullName || user.displayName || 'BoEdu Learner',
      title: achTitle,
      certificateType: 'achievement',
      referenceId: achId,
    });
    const certs = await fetchUserCertificates(user.uid);
    setCertificates(certs);
  };

  const handleCreateDiscussion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !discTitle.trim() || !discBody.trim()) return;
    await createDiscussion(profile?.fullName || user.displayName || 'Student', discCat, discTitle, discBody);
    setDiscTitle('');
    setDiscBody('');
    setDiscussions(await fetchDiscussions());
  };

  const handleToggleComments = async (id: string) => {
    if (expandedDiscId === id) {
      setExpandedDiscId(null);
      return;
    }
    setExpandedDiscId(id);
    const cmts = await fetchComments(id);
    setCommentsMap((prev) => ({ ...prev, [id]: cmts }));
  };

  const handleReply = async (discId: string) => {
    if (!user || !replyText.trim()) return;
    await addComment(discId, profile?.fullName || user.displayName || 'Student', replyText);
    setReplyText('');
    const [cmts, discs] = await Promise.all([fetchComments(discId), fetchDiscussions()]);
    setCommentsMap((prev) => ({ ...prev, [discId]: cmts }));
    setDiscussions(discs);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateUserProfile({ fullName: editName, goal: editGoal, language });
    setSettingsSaved(t('saved'));
    setTimeout(() => setSettingsSaved(''), 2500);
  };

  if (!user) return null;

  const enrolledCourseItems = enrollments
    .map((e) => {
      const c = courses.find((item) => item.id === e.courseId);
      return c ? { course: c, enrollment: e } : null;
    })
    .filter(Boolean) as Array<{ course: CourseItem; enrollment: EnrollmentRecord }>;

  const recommended = courses.filter((c) => !enrollments.some((e) => e.courseId === c.id)).slice(0, 3);
  const learningHours = ((profile?.totalStudyMinutes || 0) / 60).toFixed(1);

  return (
    <DashboardShell activeKey={section}>
      <main className="p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto min-w-0">
          {offlineBanner && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-800">
              <span>
                {language === 'ru'
                  ? 'Некоторые данные не удалось загрузить. Проверьте подключение к интернету.'
                  : language === 'en'
                  ? 'Some data could not be loaded. Check your internet connection.'
                  : 'Ba’zi ma’lumotlarni yuklab bo‘lmadi. Internet aloqasini tekshiring.'}
              </span>
              <button
                onClick={loadData}
                className="px-3 py-1.5 bg-amber-700 text-white text-xs font-semibold rounded-lg hover:bg-amber-800 transition-colors cursor-pointer shrink-0"
              >
                {language === 'ru' ? 'Повторить' : language === 'en' ? 'Retry' : 'Qayta urinish'}
              </button>
            </div>
          )}
          {loading ? (
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center text-sm text-[#526071]">
              {t('loading')}
            </div>
          ) : (
            <div key={section} className="boedu-page-enter min-w-0">
              {/* OVERVIEW */}
              {section === 'overview' && (
                <div className="space-y-6 sm:space-y-8">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 tabular-nums">
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">{t('enrolledCourses')}</p>
                      <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{stats.enrolledCount}</p>
                    </div>
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">{t('completedCourses')}</p>
                      <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{stats.completedCourses}</p>
                    </div>
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">{t('learningHours')}</p>
                      <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{learningHours} h</p>
                    </div>
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">{t('currentStreak')}</p>
                      <p className="text-xl sm:text-2xl font-bold text-[#0F766E]">{stats.streakDays} {t('days')}</p>
                    </div>
                  </div>

                  {/* Overall progress & Daily Challenge */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 min-w-0">
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="text-base font-bold text-[#172B4D]">{t('overallProgress')}</h2>
                        <span className="font-mono text-sm font-bold text-[#0F766E] tabular-nums">{avgProgress}%</span>
                      </div>
                      <div className="h-2.5 bg-[#EDF1F6] rounded-full overflow-hidden mb-5">
                        <div className="h-full bg-[#0D9488] rounded-full transition-all" style={{ width: `${avgProgress}%` }} />
                      </div>
                      {subjectChartData.length > 0 ? (
                        <div className="h-48 w-full min-w-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={subjectChartData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
                              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                              <Tooltip />
                              <Bar dataKey="score" fill="#172B4D" radius={[4, 4, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      ) : (
                        <p className="text-sm text-[#526071]">
                          Fanlar bo‘yicha natijalar grafigini ko‘rish uchun Test bankida kamida bitta test topshiring.
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-5 bg-[#172B4D] text-white rounded-xl p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#2DD4BF] mb-2">{t('dailyChallenge')}</p>
                        <h2 className="text-xl font-bold mb-2">Bugungi 5 savollik sinov</h2>
                        <p className="text-sm text-slate-300 leading-relaxed mb-6">
                          Kunlik seriyangizni saqlab qolish va qo‘shimcha XP olish uchun 5 ta tasodifiy savolga javob bering.
                        </p>
                      </div>
                      <button
                        onClick={() => navigate('/test-bank?mode=daily')}
                        className="w-full min-h-[44px] py-2.5 bg-[#0D9488] text-white text-sm font-semibold rounded-lg hover:bg-[#0F766E] active:scale-[0.98] transition-all cursor-pointer"
                      >
                        {t('startDailyChallenge')}
                      </button>
                    </div>
                  </div>

                  {/* Empty state for new learners OR Enrolled */}
                  {enrolledCourseItems.length === 0 ? (
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center">
                      <h2 className="text-lg font-bold text-[#172B4D] mb-2">{t('emptyDashboardTitle')}</h2>
                      <p className="text-sm text-[#526071] mb-5">{t('emptyDashboardSub')}</p>
                      <button
                        onClick={() => navigate('/explore')}
                        className="px-5 py-2.5 bg-[#172B4D] text-white text-sm font-semibold rounded-lg cursor-pointer"
                      >
                        {t('viewCourses')}
                      </button>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-lg font-bold text-[#172B4D] mb-4">{t('myLearning')}</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {enrolledCourseItems.slice(0, 3).map(({ course, enrollment }) => (
                          <CourseCard
                            key={course.id}
                            course={course}
                            progressPercent={enrollment.progressPercent}
                            onOpen={() => navigate(`/classroom/${course.id}/${enrollment.lastLessonId || course.sections[0]?.lessons[0]?.id || 'l1'}`)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recent Test Results */}
                  <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-base font-bold text-[#172B4D]">{t('recentTestResults')}</h2>
                      <div className="flex items-center gap-3 text-xs font-semibold">
                        <button onClick={() => navigate('/dashboard/my-tests')} className="text-[#172B4D] hover:text-[#0F766E] cursor-pointer">
                          {t('myTests')}
                        </button>
                        <button onClick={() => navigate('/test-bank')} className="text-[#0F766E] hover:underline cursor-pointer">
                          {t('openTestBank')}
                        </button>
                      </div>
                    </div>
                    {attempts.length === 0 ? (
                      <p className="p-6 text-sm text-[#526071]">Hali test natijalari mavjud emas.</p>
                    ) : (
                      <div className="divide-y divide-[#E2E8F0] tabular-nums">
                        {attempts.slice(0, 5).map((a) => (
                          <div key={a.id} className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                            <span className="font-medium text-[#172B4D] truncate">{a.title}</span>
                            <span className="font-mono font-semibold text-[#0F766E] shrink-0">
                              {a.correctCount}/{a.totalQuestions} ({a.scorePercent}%)
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Recommended */}
                  {recommended.length > 0 && (
                    <div>
                      <h2 className="text-lg font-bold text-[#172B4D] mb-4">{t('recommendedCourses')}</h2>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {recommended.map((c) => (
                          <CourseCard key={c.id} course={c} onOpen={(slug) => navigate(`/courses/${slug}`)} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MY LEARNING */}
              {section === 'my-learning' && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <h1 className="text-2xl font-bold text-[#172B4D]">{t('myLearning')}</h1>
                    <button
                      onClick={() => navigate('/lessons')}
                      className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] bg-white border border-[#CBD5E1] text-[#172B4D] text-sm font-semibold rounded-lg hover:border-[#0D9488] hover:text-[#0F766E] transition-colors cursor-pointer"
                    >
                      {t('lessonsNav')}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  {enrolledCourseItems.length === 0 ? (
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center">
                      <p className="text-sm text-[#526071] mb-4">Siz hali birorta kursga yozilmagansiz.</p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button onClick={() => navigate('/explore')} className="px-5 py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer">
                          {t('exploreCourses')}
                        </button>
                        <button onClick={() => navigate('/lessons')} className="px-5 py-2.5 bg-white border border-[#CBD5E1] text-[#172B4D] text-sm font-semibold rounded-lg cursor-pointer">
                          {t('lessonsNav')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {enrolledCourseItems.map(({ course, enrollment }) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          progressPercent={enrollment.progressPercent}
                          onOpen={() => navigate(`/classroom/${course.id}/${enrollment.lastLessonId || course.sections[0]?.lessons[0]?.id || 'l1'}`)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* MY TESTS */}
              {section === 'my-tests' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold text-[#172B4D]">{t('myTests')}</h1>
                      <p className="text-sm text-[#526071] mt-1">
                        {language === 'ru'
                          ? 'История всех попыток, статистика по предметам и работа над ошибками.'
                          : language === 'en'
                          ? 'Your complete test history, subject performance, and mistake review.'
                          : 'Barcha test urinishlaringiz, fanlar kesimidagi natijalar va xatolar tahlili.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => navigate('/test-bank')}
                        className="inline-flex items-center gap-1.5 px-4 min-h-[40px] bg-[#0F766E] text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-[#0D9488] transition-colors cursor-pointer"
                      >
                        <ClipboardCheck className="w-4 h-4" />
                        {t('testBank')}
                      </button>
                      <button
                        onClick={() => navigate('/test-bank?mode=daily')}
                        className="inline-flex items-center gap-1.5 px-4 min-h-[40px] bg-white border border-[#CBD5E1] text-[#172B4D] text-xs sm:text-sm font-semibold rounded-lg hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-[#0F766E]" />
                        {t('dailyChallenge')}
                      </button>
                      <button
                        onClick={() => navigate('/exams')}
                        className="inline-flex items-center gap-1.5 px-4 min-h-[40px] bg-[#172B4D] text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-[#1E3A68] transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {t('exams')}
                      </button>
                    </div>
                  </div>

                  {/* Summary Stats */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 tabular-nums">
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">
                        {language === 'ru' ? 'Всего попыток' : language === 'en' ? 'Total Attempts' : 'Jami urinishlar'}
                      </p>
                      <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{testSummary.totalAttempts}</p>
                    </div>
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">
                        {language === 'ru' ? 'Средний балл' : language === 'en' ? 'Average Score' : 'O‘rtacha ball'}
                      </p>
                      <p className="text-xl sm:text-2xl font-bold text-[#0F766E]">{testSummary.avgScore}%</p>
                    </div>
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">{t('correct')}</p>
                      <p className="text-xl sm:text-2xl font-bold text-[#172B4D]">{testSummary.totalCorrect}</p>
                    </div>
                    <div className="boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5">
                      <p className="text-xs text-[#526071] mb-1 truncate">{t('mistakeReview')}</p>
                      <p className="text-xl sm:text-2xl font-bold text-amber-600">{testSummary.unresolvedMistakes}</p>
                    </div>
                  </div>

                  {/* Subject Performance Chart */}
                  {subjectChartData.length > 0 && (
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 min-w-0">
                      <h2 className="text-base font-bold text-[#172B4D] mb-4">
                        {language === 'ru'
                          ? 'Успеваемость по предметам (%)'
                          : language === 'en'
                          ? 'Average Score by Subject (%)'
                          : 'Fanlar bo‘yicha o‘rtacha natija (%)'}
                      </h2>
                      <div className="h-56 w-full min-w-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={subjectChartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                            <Tooltip />
                            <Bar dataKey="score" fill="#0F766E" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {/* Active Mistakes Review Banner */}
                  {mistakes.length > 0 && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <h3 className="text-sm font-bold text-[#172B4D]">
                            {mistakes.length} ta hal qilinmagan xato savol mavjud
                          </h3>
                          <p className="text-xs text-[#526071] mt-0.5">
                            Ularni qayta ishlab, mavzularni mustahkamlang.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => navigate('/test-bank?mode=mistakes')}
                        className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] bg-amber-600 text-white text-xs font-semibold rounded-lg hover:bg-amber-700 transition-colors cursor-pointer shrink-0"
                      >
                        {t('mistakeReview')}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Full History Table */}
                  <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
                      <h2 className="text-base font-bold text-[#172B4D]">{t('testHistory')}</h2>
                      <span className="text-xs text-[#64748B] tabular-nums">{attempts.length}</span>
                    </div>
                    {attempts.length === 0 ? (
                      <div className="p-10 text-center">
                        <ClipboardCheck className="w-9 h-9 text-[#94A3B8] mx-auto mb-3" />
                        <p className="text-sm text-[#526071] mb-4">
                          {language === 'ru'
                            ? 'Вы еще не проходили тесты.'
                            : language === 'en'
                            ? 'You have not completed any tests yet.'
                            : 'Siz hali birorta test topshirmagansiz.'}
                        </p>
                        <button
                          onClick={() => navigate('/test-bank')}
                          className="px-5 py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer"
                        >
                          {t('openTestBank')}
                        </button>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm tabular-nums">
                          <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-xs text-[#526071]">
                            <tr>
                              <th className="py-3 px-5 font-medium">Test</th>
                              <th className="py-3 px-4 font-medium hidden sm:table-cell">{t('category')}</th>
                              <th className="py-3 px-4 font-medium hidden md:table-cell">Rejim</th>
                              <th className="py-3 px-4 font-medium text-right">{t('correct')}</th>
                              <th className="py-3 px-5 font-medium text-right">{t('score')}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2E8F0]">
                            {attempts.map((a) => (
                              <tr key={a.id} className="hover:bg-[#F5F7FA]/60 transition-colors">
                                <td className="py-3 px-5 font-medium text-[#172B4D]">{a.title}</td>
                                <td className="py-3 px-4 text-[#526071] hidden sm:table-cell">
                                  {SUBJECT_LABELS[a.subject]?.[language] || a.subject}
                                </td>
                                <td className="py-3 px-4 text-xs text-[#64748B] capitalize hidden md:table-cell">
                                  {a.mode}
                                </td>
                                <td className="py-3 px-4 text-right font-mono text-[#1E293B]">
                                  {a.correctCount}/{a.totalQuestions}
                                </td>
                                <td className="py-3 px-5 text-right font-mono font-semibold text-[#0F766E]">
                                  {a.scorePercent}%
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ASSIGNMENTS */}
              {section === 'assignments' && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('assignments')}</h1>
                  {assignSaved && (
                    <div className="p-3 bg-[#F0FDFA] border border-[#99F6E4] rounded-lg text-sm text-[#0F766E]">{assignSaved}</div>
                  )}
                  <div className="space-y-4">
                    {assignments.map((a) => {
                      const sub = submissions.find((s) => s.assignmentId === a.id);
                      const isOpen = activeAssignId === a.id;
                      return (
                        <div key={a.id} className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                            <span className="font-semibold text-[#0F766E]">{a.subject} · Muddat: {a.deadline}</span>
                            {sub && <span className="font-semibold text-[#172B4D]">Holat: {sub.status}</span>}
                          </div>
                          <h2 className="text-lg font-bold text-[#172B4D] mb-2">{a.title}</h2>
                          <p className="text-sm text-[#526071] mb-4">{a.description}</p>
                          {sub && !isOpen && (
                            <div className="p-3.5 bg-[#F5F7FA] rounded-lg text-xs text-[#1E293B] mb-3">
                              <p className="font-semibold mb-1">Sizning javobingiz:</p>
                              <p>{sub.answerText}</p>
                            </div>
                          )}
                          {isOpen ? (
                            <div className="space-y-3">
                              <textarea
                                value={assignText}
                                onChange={(e) => setAssignText(e.target.value)}
                                rows={4}
                                placeholder="Yechim yoki matnli javobingizni yozing..."
                                className="w-full p-3 text-sm border border-[#CBD5E1] rounded-lg"
                              />
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleAssignSubmit(a)}
                                  className="px-4 py-2 bg-[#0F766E] text-white text-xs font-semibold rounded-lg cursor-pointer"
                                >
                                  Yuborish
                                </button>
                                <button
                                  onClick={() => setActiveAssignId(null)}
                                  className="px-4 py-2 border border-[#CBD5E1] text-xs font-semibold rounded-lg cursor-pointer"
                                >
                                  {t('cancel')}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActiveAssignId(a.id);
                                setAssignText(sub?.answerText || '');
                              }}
                              className="px-4 py-2 bg-[#172B4D] text-white text-xs font-semibold rounded-lg cursor-pointer"
                            >
                              {sub ? 'Javobni tahrirlash' : 'Javob yuborish'}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* CERTIFICATES */}
              {section === 'certificates' && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('certificates')}</h1>
                  {certificates.length === 0 ? (
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center">
                      <Award className="w-10 h-10 text-[#64748B] mx-auto mb-3" />
                      <h2 className="text-base font-bold text-[#172B4D] mb-1">Hozircha sertifikatlar yo‘q</h2>
                      <p className="text-sm text-[#526071] mb-4">
                        Istalgan bir kursni 100% yakunlang yoki yutuq shartini bajaring — sertifikat shu yerda paydo bo‘ladi.
                      </p>
                      <button onClick={() => navigate('/explore')} className="px-5 py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer">
                        {t('exploreCourses')}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {certificates.map((cert) => {
                        const url = `${window.location.origin}/#/verify-certificate/${cert.id}`;
                        return (
                          <div key={cert.id} className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#0F766E] mb-1">
                                {cert.certificateType === 'course_completion' ? 'Kurs sertifikati' : 'Yutuq sertifikati'}
                              </p>
                              <h2 className="text-base font-bold text-[#172B4D] mb-1">{cert.title}</h2>
                              <p className="text-xs text-[#526071] mb-2">{cert.studentName}</p>
                              <p className="text-xs font-mono text-[#64748B] mb-4">{cert.id}</p>
                              <button
                                onClick={() => navigate(`/verify-certificate/${cert.id}`)}
                                className="px-3.5 py-2 bg-[#172B4D] text-white text-xs font-semibold rounded-lg cursor-pointer"
                              >
                                Ochish / PDF yuklab olish
                              </button>
                            </div>
                            <div className="p-2 border border-[#E2E8F0] rounded-lg shrink-0">
                              <QRCodeSVG value={url} size={68} fgColor="#172B4D" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ACHIEVEMENTS & LEADERBOARD */}
              {section === 'achievements' && (
                <div className="space-y-8">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('achievements')}</h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ACHIEVEMENTS.map((ach) => {
                      const unlocked = ach.check(stats);
                      const claimed = certificates.some((c) => c.referenceId === ach.id);
                      return (
                        <div
                          key={ach.id}
                          className={`boedu-card-interactive border rounded-xl p-5 ${
                            unlocked ? 'bg-white border-[#0D9488]' : 'bg-[#F5F7FA] border-[#E2E8F0] opacity-75'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <Trophy className={`w-5 h-5 ${unlocked ? 'text-[#0F766E]' : 'text-[#94A3B8]'}`} />
                            <span className="text-xs font-mono font-semibold text-[#526071]">+{ach.xpReward} XP</span>
                          </div>
                          <h3 className="text-sm font-bold text-[#172B4D] mb-1">{ach.title[language]}</h3>
                          <p className="text-xs text-[#526071] mb-3">{ach.description[language]}</p>
                          {unlocked && !claimed && (
                            <button
                              onClick={() => handleClaimAchievementCert(ach.id, ach.title[language])}
                              className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                            >
                              Yutuq sertifikatini olish
                            </button>
                          )}
                          {claimed && <p className="text-xs font-semibold text-[#0F766E]">Sertifikat olingan</p>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-[#E2E8F0] font-bold text-base text-[#172B4D]">
                      O‘quvchilar reytingi (Leaderboard)
                    </div>
                    {leaderboard.length === 0 ? (
                      <p className="p-6 text-sm text-[#526071]">Hozircha reyting ma’lumotlari yo‘q.</p>
                    ) : (
                      <div className="divide-y divide-[#E2E8F0] tabular-nums">
                        {leaderboard.map((entry, idx) => (
                          <div key={entry.uid} className="px-5 py-3 flex items-center justify-between text-sm">
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs text-[#64748B] w-6">#{idx + 1}</span>
                              <span className="font-medium text-[#172B4D]">{entry.displayName}</span>
                            </div>
                            <span className="font-mono font-semibold text-[#0F766E]">{entry.xp} XP · {entry.streakDays}d</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* BOOKMARKS */}
              {section === 'bookmarks' && (
                <div className="space-y-4">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('bookmarks')}</h1>
                  {bookmarks.length === 0 ? (
                    <p className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-sm text-[#526071]">Saqlangan elementlar yo‘q.</p>
                  ) : (
                    <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
                      {bookmarks.map((b) => (
                        <div key={b.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                          <div className="min-w-0">
                            <p className="text-xs text-[#0F766E] font-medium capitalize">{b.itemType}{b.subject ? ` · ${b.subject}` : ''}</p>
                            <p className="font-medium text-[#172B4D] truncate">{b.title}</p>
                          </div>
                          {b.itemType === 'course' && (
                            <button
                              onClick={() => navigate(`/courses/${b.itemId}`)}
                              className="text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Ochish
                            </button>
                          )}
                          {b.itemType === 'question' && (
                            <button
                              onClick={() => navigate(b.subject ? `/test-bank?subject=${b.subject}` : '/test-bank')}
                              className="text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Test banki
                            </button>
                          )}
                          {b.itemType === 'lesson' && (
                            <button
                              onClick={() => navigate('/dashboard/my-learning')}
                              className="text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {t('myLearning')}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* NOTES */}
              {section === 'notes' && (
                <div className="space-y-4">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('notes')}</h1>
                  {notes.length === 0 ? (
                    <p className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-sm text-[#526071]">
                      Darsxonada yozilgan shaxsiy qaydlaringiz shu yerda saqlanadi.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {notes.map((n) => (
                        <div key={n.id} className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-between gap-3">
                          <div>
                            <h3 className="text-sm font-bold text-[#172B4D] mb-2">{n.title}</h3>
                            <p className="text-sm text-[#526071] whitespace-pre-wrap">{n.content}</p>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
                            <button
                              onClick={() => navigate(`/classroom/${n.courseId}/${n.lessonId}`)}
                              className="text-xs font-semibold text-[#0F766E] cursor-pointer"
                            >
                              Darsga o‘tish
                            </button>
                            <button
                              onClick={async () => {
                                await deleteUserNote(n.id);
                                setNotes((prev) => prev.filter((item) => item.id !== n.id));
                              }}
                              className="text-[#64748B] hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* CALENDAR */}
              {section === 'calendar' && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('calendar')}</h1>
                  <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
                    {assignments.map((a) => (
                      <div key={a.id} className="p-5 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#0F766E]">{a.subject}</p>
                          <p className="text-sm font-bold text-[#172B4D]">{a.title}</p>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#172B4D] tabular-nums">{a.deadline}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COMMUNITY */}
              {section === 'community' && (
                <div className="space-y-6">
                  <h1 className="text-2xl font-bold text-[#172B4D]">{t('community')}</h1>
                  <form onSubmit={handleCreateDiscussion} className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
                    <h2 className="text-sm font-bold text-[#172B4D]">Savol yoki muhokama boshlash</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input value={discTitle} onChange={(e) => setDiscTitle(e.target.value)} required placeholder="Sarlavha" className="sm:col-span-2 px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
                      <select value={discCat} onChange={(e) => setDiscCat(e.target.value)} className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white">
                        <option>Matematika</option>
                        <option>Ingliz tili</option>
                        <option>Fizika</option>
                        <option>Informatika</option>
                        <option>Umumiy</option>
                      </select>
                    </div>
                    <textarea value={discBody} onChange={(e) => setDiscBody(e.target.value)} required rows={3} placeholder="Savolingizni batafsil yozing..." className="w-full p-3 text-sm border border-[#CBD5E1] rounded-lg" />
                    <button type="submit" className="px-4 py-2 bg-[#0F766E] text-white text-xs font-semibold rounded-lg cursor-pointer">
                      Nashr etish
                    </button>
                  </form>

                  <div className="space-y-4">
                    {discussions.length === 0 ? (
                      <p className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-sm text-[#526071]">
                        Hali muhokamalar yo‘q. Birinchi bo‘lib savol qoldiring!
                      </p>
                    ) : (
                      discussions.map((d) => {
                        const expanded = expandedDiscId === d.id;
                        const cmts = commentsMap[d.id] || [];
                        return (
                          <div key={d.id} className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                            <p className="text-xs text-[#526071] mb-1">
                              <span className="font-semibold text-[#0F766E]">{d.category}</span> · {d.authorName}
                            </p>
                            <h3 className="text-base font-bold text-[#172B4D] mb-2">{d.title}</h3>
                            <p className="text-sm text-[#526071] mb-4">{d.body}</p>
                            <button
                              onClick={() => handleToggleComments(d.id)}
                              className="text-xs font-semibold text-[#172B4D] hover:text-[#0F766E] cursor-pointer"
                            >
                              {expanded ? 'Javoblarni yopish' : `Javoblarni ko‘rish (${d.replyCount})`}
                            </button>
                            {expanded && (
                              <div className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-3">
                                {cmts.map((c) => (
                                  <div key={c.id} className="bg-[#F5F7FA] p-3 rounded-lg text-sm">
                                    <p className="text-xs font-semibold text-[#172B4D] mb-0.5">{c.authorName}</p>
                                    <p className="text-[#526071]">{c.body}</p>
                                  </div>
                                ))}
                                <div className="flex gap-2">
                                  <input
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    placeholder="Javob yozing..."
                                    className="flex-1 px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg"
                                  />
                                  <button
                                    onClick={() => handleReply(d.id)}
                                    className="px-3.5 py-2 bg-[#172B4D] text-white rounded-lg cursor-pointer"
                                  >
                                    <Send className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* SETTINGS */}
              {section === 'settings' && (
                <div className="max-w-xl bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
                  <h1 className="text-2xl font-bold text-[#172B4D] mb-6">{t('settings')}</h1>
                  <form onSubmit={handleSaveSettings} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">To‘liq ism</label>
                      <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">Email</label>
                      <input value={profile?.email || user.email || ''} disabled className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] bg-[#F5F7FA] text-[#64748B] rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">O‘quv maqsadi</label>
                      <input value={editGoal} onChange={(e) => setEditGoal(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">{t('language')}</label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value as Language)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white"
                      >
                        <option value="uz">O‘zbekcha</option>
                        <option value="en">English</option>
                        <option value="ru">Русский</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      <button type="submit" className="px-5 py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer">
                        {t('saveChanges')}
                      </button>
                      {settingsSaved && <span className="text-sm font-medium text-[#0F766E]">{settingsSaved}</span>}
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </main>
    </DashboardShell>
  );
}
