import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, getAllLessonsCatalog, HERO_IMAGE, SEED_COURSES } from '../data/categoriesAndCourses';
import { SUBJECT_DISTRIBUTION, CORE_QUESTION_BANK } from '../data/questionBank';
import { FAQ_ITEMS, SUBJECT_LABELS } from '../data/examsAndAssignments';
import { CourseCard } from '../components/courses/CourseCard';
import { Reveal } from '../components/ui/Motion';

export function HomePage() {
  const { language, t, navigate } = useApp();
  const [heroSearch, setHeroSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = encodeURIComponent(heroSearch.trim());
    navigate(q ? `/explore?q=${q}` : '/explore');
  };

  const featuredCourses = SEED_COURSES.slice(0, 6);
  const topCategories = CATEGORIES.slice(0, 8);
  const faqs = FAQ_ITEMS[language];
  const totalLessonsCount = getAllLessonsCatalog(SEED_COURSES).length;

  const benefits = {
    uz: [
      { icon: BookOpen, title: 'To‘liq bepul kurs va darslar', text: `${totalLessonsCount}+ boyitilgan darslar, LaTeX formulalar va interaktiv mashqlar.` },
      { icon: ClipboardCheck, title: `${CORE_QUESTION_BANK.length}+ savollar va yechimlar`, text: 'Bosqichma-bosqich izohlar, mashq va vaqtli imtihon rejimlari.' },
      { icon: BarChart3, title: 'Haqiqiy o‘quv tahlili', text: 'O‘zlashtirilgan darslar, test natijalari, kunlik seriya va fanlar bo‘yicha kuchli tomonlar.' },
      { icon: Award, title: 'Tekshiriladigan sertifikat', text: 'Kursni to‘liq yakunlaganingizda noyob ID va QR kodga ega BoEdu sertifikatini yuklab oling.' },
    ],
    en: [
      { icon: BookOpen, title: 'Free Courses & Lessons', text: `${totalLessonsCount}+ structured interactive lessons across core academic and digital subjects.` },
      { icon: ClipboardCheck, title: `${CORE_QUESTION_BANK.length}+ Verified Questions`, text: 'LaTeX formulas, detailed step-by-step explanations, practice drills, and timed exams.' },
      { icon: BarChart3, title: 'Real Learning Analytics', text: 'Track completed lessons, actual exam scores, daily streaks, and subject mastery.' },
      { icon: Award, title: 'Verifiable Certificates', text: 'Generate printable PDF completion certificates with unique IDs and public QR verification.' },
    ],
    ru: [
      { icon: BookOpen, title: 'Бесплатные курсы и уроки', text: `${totalLessonsCount}+ подробных уроков с формулами и интерактивными упражнениями.` },
      { icon: ClipboardCheck, title: `${CORE_QUESTION_BANK.length}+ проверенных вопросов`, text: 'Формулы LaTeX, подробные решения, режим практики и экзамены с таймером.' },
      { icon: BarChart3, title: 'Реальная аналитика', text: 'Отслеживайте завершённые уроки, баллы за тесты, серии дней и прогресс по предметам.' },
      { icon: Award, title: 'Проверяемые сертификаты', text: 'Скачивайте сертификаты в PDF с уникальным ID и QR-кодом для публичной проверки.' },
    ],
  }[language];

  const steps = {
    uz: [
      { num: '01', title: 'Ro‘yxatdan o‘ting', desc: 'Google akkauntingiz orqali bir soniyada kiring va qiziqishlaringizni tanlang.' },
      { num: '02', title: 'Kurs va darslarni o‘rganing', desc: 'Darsxonada tushunarli darslar, formulalar va 5 ta savolli testlarni bajarib boring.' },
      { num: '03', title: 'Imtihon topshiring', desc: `${CORE_QUESTION_BANK.length}+ savol orasida bilimingizni sinang va xatolaringiz ustida ishlang.` },
      { num: '04', title: 'Sertifikat oling', desc: 'Kursni yakunlab, QR kodli BoEdu sertifikatingizni yuklab oling.' },
    ],
    en: [
      { num: '01', title: 'Create your profile', desc: 'Sign in with Google and select your target subjects and learning goals.' },
      { num: '02', title: 'Study in the classroom', desc: 'Watch lessons, read LaTeX notes, bookmark content, and complete exercises.' },
      { num: '03', title: 'Practice and take exams', desc: `Test yourself across ${CORE_QUESTION_BANK.length}+ questions with instant feedback or timed exams.` },
      { num: '04', title: 'Earn your certificate', desc: 'Complete 100% of a course to generate a publicly verifiable certificate.' },
    ],
    ru: [
      { num: '01', title: 'Создайте профиль', desc: 'Войдите через Google и выберите интересующие предметы.' },
      { num: '02', title: 'Занимайтесь в классе', desc: 'Изучайте уроки, делайте заметки и проходите встроенные упражнения.' },
      { num: '03', title: 'Сдавайте тесты и экзамены', desc: `Решайте задания из банка ${CORE_QUESTION_BANK.length}+ вопросов и разбирайте ошибки.` },
      { num: '04', title: 'Получите сертификат', desc: 'После 100% завершения курса сформируйте сертификат с QR-кодом.' },
    ],
  }[language];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center boedu-hero-enter">
              <p className="text-xs font-semibold text-[#0F766E] tracking-wide mb-3">
                {t('brandTagline')} · O‘zbekiston
              </p>
              <h1 className="text-[clamp(1.85rem,3.9vw,3.5rem)] font-bold text-[#172B4D] leading-[1.12] tracking-tight mb-4 sm:mb-5">
                {t('heroTitle')}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-[#526071] leading-relaxed mb-6 sm:mb-7 max-w-xl">
                {t('heroSubtitle')}
              </p>

              {/* Hero Search */}
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-col sm:flex-row sm:items-center gap-2 bg-[#F5F7FA] border border-[#E2E8F0] rounded-xl p-1.5 mb-5 sm:mb-6 max-w-xl focus-within:border-[#0D9488] transition-colors"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0 px-2">
                  <Search className="w-4 h-4 text-[#64748B] shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="flex-1 bg-transparent text-sm text-[#1E293B] placeholder:text-[#64748B] min-h-[40px] py-1 focus:outline-none min-w-0"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 min-h-[42px] bg-[#172B4D] text-white text-sm font-medium rounded-lg hover:bg-[#1E3A68] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t('searchBtn')}
                </button>
              </form>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 boedu-hero-enter-delay">
                <button
                  onClick={() => navigate('/register')}
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] bg-[#0F766E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D9488] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  {t('startFree')}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => navigate('/lessons')}
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] bg-white border border-[#CBD5E1] text-[#172B4D] text-sm font-semibold rounded-lg hover:bg-[#F5F7FA] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  {t('lessonsNav')} ({totalLessonsCount})
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex boedu-hero-media">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[400px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F5F7FA]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Uzbek university students studying at BoEdu modern library"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-[#172B4D] flex items-center justify-center p-10 text-white text-center">
                    <div>
                      <BookOpen className="w-12 h-12 mx-auto mb-4 text-[#2DD4BF]" />
                      <p className="text-lg font-semibold">BoEdu — Learn. Practice. Achieve.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width factual platform statistics row */}
          <Reveal className="mt-10 sm:mt-12 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 tabular-nums">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#172B4D]">{SEED_COURSES.length}</p>
              <p className="text-sm text-[#526071] mt-1">{t('statsCourses')} (100% {t('freeLabel')})</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#0F766E]">{totalLessonsCount}</p>
              <p className="text-sm text-[#526071] mt-1">{t('statsLessons')}</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#172B4D]">{CORE_QUESTION_BANK.length}</p>
              <p className="text-sm text-[#526071] mt-1">{t('statsQuestions')}</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#172B4D]">{SUBJECT_DISTRIBUTION.length}</p>
              <p className="text-sm text-[#526071] mt-1">{t('statsSubjects')} · UZ/EN/RU</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172B4D]">{t('popularCategories')}</h2>
              <p className="text-sm sm:text-base text-[#526071] mt-2">{t('popularCategoriesSub')}</p>
            </div>
            <button
              onClick={() => navigate('/categories')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('viewAllCategories')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topCategories.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 45}>
                <button
                  onClick={() => navigate(`/explore?cat=${cat.id}`)}
                  className="w-full h-full group boedu-card-interactive bg-white border border-[#E2E8F0] rounded-xl p-5 text-left hover:border-[#0D9488] cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <h3 className="text-base font-semibold text-[#172B4D] group-hover:text-[#0F766E] transition-colors truncate">
                      {cat.name[language]}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-xs text-[#526071] line-clamp-2 mb-3 leading-relaxed">
                    {cat.description[language]}
                  </p>
                  <p className="text-xs text-[#64748B] tabular-nums">
                    {cat.courseCount} {t('navExplore').toLowerCase()}
                    {cat.questionCount > 0 ? ` · ${cat.questionCount} savol` : ''}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#172B4D]">{t('featuredCourses')}</h2>
              <p className="text-sm sm:text-base text-[#526071] mt-2">{t('featuredCoursesSub')}</p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('viewAllCourses')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {featuredCourses.map((course, idx) => (
              <Reveal key={course.id} delayMs={idx * 60}>
                <CourseCard
                  course={course}
                  onOpen={(slug) => navigate(`/courses/${slug}`)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Test Bank 500+ Preview */}
      <section className="py-16 lg:py-20 bg-[#172B4D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#2DD4BF] mb-3 tracking-wide">
                Practice · Exam · Mistake Review
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {t('testBankPreviewTitle')}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {t('testBankPreviewSub')}
              </p>
              <ul className="space-y-2.5 text-sm text-slate-200 mb-8">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>LaTeX formula va bosqichma-bosqich yechimlar</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>Mashq, vaqtli imtihon va xatolar tahlili rejimlari</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>Manba va mualliflik ko‘rsatilgan ochiq ta’lim bazasi</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/test-bank')}
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] bg-[#0D9488] text-white text-sm font-semibold rounded-lg hover:bg-[#0F766E] active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto"
              >
                {t('openTestBank')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={100}>
              <div className="bg-white/5 border border-white/10 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs text-slate-300">
                      <th className="py-3 px-5 font-medium">{t('category')}</th>
                      <th className="py-3 px-5 font-medium text-right">{t('statsQuestions')}</th>
                      <th className="py-3 px-5 font-medium text-right hidden sm:table-cell">{t('practiceMode')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 tabular-nums">
                    {SUBJECT_DISTRIBUTION.map((row) => (
                      <tr key={row.subject} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-5 font-medium text-white">
                          {SUBJECT_LABELS[row.subject][language]}
                        </td>
                        <td className="py-3 px-5 text-right font-mono text-[#2DD4BF]">
                          {row.count}
                        </td>
                        <td className="py-3 px-5 text-right hidden sm:table-cell">
                          <button
                            onClick={() => navigate(`/test-bank?subject=${row.subject}`)}
                            className="text-xs font-medium text-slate-200 hover:text-white underline underline-offset-4 cursor-pointer"
                          >
                            {t('startFree')}
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-white/5 font-semibold">
                      <td className="py-3 px-5 text-white">TOTAL</td>
                      <td className="py-3 px-5 text-right font-mono text-white">{CORE_QUESTION_BANK.length}</td>
                      <td className="py-3 px-5 hidden sm:table-cell" />
                    </tr>
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Benefits & How It Works */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172B4D]">{t('benefitsTitle')}</h2>
            <p className="text-sm sm:text-base text-[#526071] mt-2">{t('benefitsSub')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <Reveal key={idx} delayMs={idx * 60}>
                  <div className="border-t border-[#E2E8F0] pt-6">
                    <Icon className="w-5 h-5 text-[#0F766E] mb-4" />
                    <h3 className="text-base font-semibold text-[#172B4D] mb-2">{b.title}</h3>
                    <p className="text-sm text-[#526071] leading-relaxed">{b.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-[#E2E8F0]">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mb-8 sm:mb-10">{t('howItWorksTitle')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((s, idx) => (
                <Reveal key={s.num} delayMs={idx * 65}>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#0F766E] mb-2">{s.num}</p>
                    <h3 className="text-base font-semibold text-[#172B4D] mb-2">{s.title}</h3>
                    <p className="text-sm text-[#526071] leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>BoEdu FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mb-8">{t('faqTitle')}</h2>
          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-transparent">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#172B4D]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="boedu-dropdown-enter pb-5 text-sm text-[#526071] leading-relaxed pr-4 sm:pr-6">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
