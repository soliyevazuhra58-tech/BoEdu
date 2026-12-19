import type { AchievementDef, AssignmentItem, ExamTemplate, Language } from '../types/boedu';

export const EXAM_TEMPLATES: ExamTemplate[] = [
  {
    id: 'exam-math-core',
    title: {
      uz: 'Matematika: Kompleks sinov imtihoni',
      en: 'Mathematics: Comprehensive Practice Exam',
      ru: 'Математика: Комплексный экзамен',
    },
    subject: 'mathematics',
    durationMinutes: 30,
    questionCount: 20,
    difficulty: 'mixed',
    description: {
      uz: 'Algebra, geometriya, logarifm, trigonometriya va hosila bo‘yicha 20 ta tasodifiy savol.',
      en: '20 randomized questions across algebra, geometry, logarithms, trigonometry, and calculus.',
      ru: '20 случайных вопросов по алгебре, геометрии, логарифмам, тригонометрии и анализу.',
    },
    passingScore: 65,
  },
  {
    id: 'exam-english-proficiency',
    title: {
      uz: 'Ingliz tili: B1–B2 Daraja testi',
      en: 'English: B1–B2 Proficiency Assessment',
      ru: 'Английский язык: Тест уровня B1–B2',
    },
    subject: 'english',
    durationMinutes: 25,
    questionCount: 20,
    difficulty: 'mixed',
    description: {
      uz: 'Grammatika, so‘z boyligi, o‘qish tushunish va xatoni topish bo‘limlari.',
      en: 'Grammar, vocabulary, sentence completion, and error-correction assessment.',
      ru: 'Оценка грамматики, лексики, дополнения предложений и поиска ошибок.',
    },
    passingScore: 70,
  },
  {
    id: 'exam-stem-mixed',
    title: {
      uz: 'Tabiiy fanlar aralash imtihoni',
      en: 'Combined STEM Diagnostic Exam',
      ru: 'Комплексный экзамен по естественным наукам',
    },
    subject: 'mixed',
    durationMinutes: 35,
    questionCount: 24,
    difficulty: 'mixed',
    description: {
      uz: 'Fizika, kimyo, biologiya va informatikadan aralash 24 ta savollik diagnostika.',
      en: '24 mixed questions spanning physics, chemistry, biology, and informatics.',
      ru: '24 смешанных вопроса по физике, химии, биологии и информатике.',
    },
    passingScore: 60,
  },
  {
    id: 'exam-physics-timed',
    title: {
      uz: 'Fizika: Vaqtli nazorat testi',
      en: 'Physics: Timed Subject Exam',
      ru: 'Физика: Контрольный тест на время',
    },
    subject: 'physics',
    durationMinutes: 20,
    questionCount: 15,
    difficulty: 'medium',
    description: {
      uz: 'Mexanika, elektr, termodinamika va optika mavzularidan 15 ta savol.',
      en: '15 timed questions covering mechanics, electricity, thermodynamics, and optics.',
      ru: '15 вопросов по механике, электричеству, термодинамике и оптике.',
    },
    passingScore: 60,
  },
  {
    id: 'exam-informatics',
    title: {
      uz: 'Informatika va algoritmlar sinovi',
      en: 'Informatics & Algorithms Exam',
      ru: 'Экзамен по информатике и алгоритмам',
    },
    subject: 'informatics',
    durationMinutes: 20,
    questionCount: 15,
    difficulty: 'mixed',
    description: {
      uz: 'Sanoq sistemalari, mantiqiy darvozalar va algoritm murakkabligi.',
      en: 'Number systems, Boolean logic, data structures, and Big-O complexity.',
      ru: 'Системы счисления, логика, структуры данных и сложность алгоритмов.',
    },
    passingScore: 65,
  },
  {
    id: 'exam-uzbek-history',
    title: {
      uz: 'O‘zbek tili va adabiyoti sinovi',
      en: 'Uzbek Language & Literature Exam',
      ru: 'Экзамен по узбекскому языку и литературе',
    },
    subject: 'uzbek_literature',
    durationMinutes: 20,
    questionCount: 15,
    difficulty: 'mixed',
    description: {
      uz: 'Fonetika, morfologiya, sintaksis va adabiy meros savollari.',
      en: 'Grammar norms, syntax analysis, and Uzbek literary heritage.',
      ru: 'Нормы грамматики, синтаксис и литературное наследие Узбекистана.',
    },
    passingScore: 65,
  },
];

export const DEFAULT_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'assign-math-quadratic',
    title: 'Kvadrat funksiyalar va grafik tahlili',
    subject: 'Matematika',
    description:
      'Quyidagi uchta kvadrat funksiyaning uchi koordinatalarini, o‘qlar bilan kesishish nuqtalarini va minimum/maksimum qiymatlarini topib, yechim qadamlarini yozib yuboring: 1) y = x² − 4x + 3, 2) y = −x² + 2x + 8, 3) y = 2x² − 8x + 6.',
    deadline: '2027-01-15',
  },
  {
    id: 'assign-english-essay',
    title: 'Short Essay: Why Continuous Learning Matters',
    subject: 'Ingliz tili',
    description:
      'Write a clear 150–200 word essay explaining how digital learning platforms help students in Uzbekistan prepare for exams and build practical career skills. Include at least two conditional sentences.',
    deadline: '2027-01-22',
  },
  {
    id: 'assign-informatics-algo',
    title: 'Ikkilik qidiruv algoritmini tushuntirish',
    subject: 'Informatika',
    description:
      'Saralangan massivda ikkilik qidiruv qanday ishlashini o‘z so‘zlaringiz bilan tushuntiring va 16 elementli massivda eng yomon holatda nechta tekshiruv kerakligini asoslang.',
    deadline: '2027-01-28',
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-lesson',
    title: { uz: 'Birinchi dars', en: 'First Lesson', ru: 'Первый урок' },
    description: { uz: 'Kamida 1 ta darsni tugallang.', en: 'Complete at least 1 lesson.', ru: 'Завершите хотя бы 1 урок.' },
    xpReward: 50,
    check: (s) => s.completedLessons >= 1,
  },
  {
    id: 'first-test',
    title: { uz: 'Birinchi test', en: 'First Test', ru: 'Первый тест' },
    description: { uz: 'Birinchi test yoki imtihonni yakunlang.', en: 'Finish your first practice or exam session.', ru: 'Завершите свой первый тест.' },
    xpReward: 60,
    check: (s) => s.testAttempts >= 1,
  },
  {
    id: 'ten-lessons',
    title: { uz: '10 ta dars', en: '10 Lessons Completed', ru: '10 уроков пройдено' },
    description: { uz: 'Jami 10 ta darsni muvaffaqiyatli yakunlang.', en: 'Complete 10 lessons across your courses.', ru: 'Завершите 10 уроков в курсах.' },
    xpReward: 150,
    check: (s) => s.completedLessons >= 10,
  },
  {
    id: 'hundred-questions',
    title: { uz: '100 ta savol', en: '100 Questions Solved', ru: '100 вопросов решено' },
    description: { uz: 'Test bankida 100 ta savolga javob bering.', en: 'Answer 100 questions in the Test Bank.', ru: 'Ответьте на 100 вопросов в банке тестов.' },
    xpReward: 250,
    check: (s) => s.questionsAnswered >= 100,
  },
  {
    id: 'seven-day-streak',
    title: { uz: '7 kunlik seriya', en: '7-Day Learning Streak', ru: 'Серия 7 дней' },
    description: { uz: 'Ketma-ket 7 kun davomida o‘rganing.', en: 'Stay active on BoEdu for 7 consecutive days.', ru: 'Учитесь 7 дней подряд.' },
    xpReward: 200,
    check: (s) => s.streakDays >= 7,
  },
  {
    id: 'course-completed',
    title: { uz: 'Kurs bitiruvchisi', en: 'Course Completed', ru: 'Курс завершён' },
    description: { uz: 'Istalgan bir kursni 100% yakunlang.', en: 'Finish 100% of any free BoEdu course.', ru: 'Полностью завершите любой курс.' },
    xpReward: 300,
    check: (s) => s.completedCourses >= 1,
  },
];

export const FAQ_ITEMS: Record<Language, { q: string; a: string }[]> = {
  uz: [
    {
      q: 'BoEdu platformasidagi kurslar haqiqatan ham bepulmi?',
      a: 'Ha. Joriy versiyada barcha kurslar, dars materiallari, 1000+ savollar bazasi, imtihonlar va sertifikatlar to‘liq bepul. Hech qanday to‘lov yoki obuna talab qilinmaydi.',
    },
    {
      q: 'Test bankidagi savollar manbasi va aniqligi qanday tekshiriladi?',
      a: 'Taxminan 50% savollar BoEdu jamoasi tomonidan yaratilgan, qolgan qismi esa ochiq ta’lim resurslaridan litsenziya talablariga rioya qilgan holda moslashtirilgan. Har bir savol batafsil yechim va manba bilan beriladi.',
    },
    {
      q: 'Sertifikatni qanday olish va tekshirish mumkin?',
      a: 'Kursdagi barcha darslarni 100% yakunlaganingizda shaxsiy kabinetingizda noyob ID va QR kodga ega sertifikat shakllanadi. Uni istalgan inson “Sertifikat tekshirish” sahifasida tekshirishi mumkin.',
    },
    {
      q: 'Platformada o‘qituvchi sifatida ro‘yxatdan o‘tish bormi?',
      a: 'Hozirgi MVP versiyada barcha kurslar va testlar administratorlar tomonidan boshqariladi. Foydalanuvchilar “O‘quvchi” sifatida barcha imkoniyatlardan foydalanishadi.',
    },
    {
      q: 'Telefon va planshetda qulay ishlaydimi?',
      a: 'Ha, BoEdu barcha ekran o‘lchamlari — noutbuk, planshet, Android va iPhone telefonlariga to‘liq moslashtirilgan.',
    },
  ],
  en: [
    {
      q: 'Are all courses on BoEdu really free?',
      a: 'Yes. In the current MVP version, every course, lesson, test bank question, exam simulator, and certificate is completely free with no subscriptions or payments.',
    },
    {
      q: 'Where do the 1000+ Test Bank questions come from?',
      a: 'Roughly half are original BoEdu questions and half are adapted from reusable open educational resources with attribution. Every item includes a verified answer and step-by-step explanation.',
    },
    {
      q: 'How are certificates issued and verified?',
      a: 'Once you complete 100% of a course’s lessons, you can generate a BoEdu completion certificate with a unique verification ID and scannable QR code on the public verification page.',
    },
    {
      q: 'Can teachers register separately?',
      a: 'Not in this version. All courses, exams, and assignments are curated and managed directly by platform administrators to maintain consistent quality.',
    },
    {
      q: 'Does BoEdu work on mobile devices?',
      a: 'Yes. All pages—including the classroom, LaTeX math renderer, exams, and analytics—are responsive across desktop, tablet, and mobile viewports.',
    },
  ],
  ru: [
    {
      q: 'Все ли курсы на BoEdu действительно бесплатные?',
      a: 'Да. В текущей версии все курсы, материалы уроков, банк из 1000+ вопросов, экзамены и сертификаты полностью бесплатны.',
    },
    {
      q: 'Откуда берутся вопросы в банке тестов?',
      a: 'Около половины вопросов созданы командой BoEdu, остальные адаптированы из открытых образовательных ресурсов с указанием источника и подробным решением.',
    },
    {
      q: 'Как получить и проверить сертификат?',
      a: 'После 100% прохождения курса вы получаете сертификат с уникальным ID и QR-кодом, который можно проверить на публичной странице проверки.',
    },
    {
      q: 'Есть ли кабинет преподавателя?',
      a: 'В этой версии все курсы и тесты управляются администраторами платформы для обеспечения единого стандарта качества.',
    },
    {
      q: 'Работает ли платформа на смартфонах?',
      a: 'Да, интерфейс полностью адаптирован под компьютеры, планшеты и мобильные телефоны.',
    },
  ],
};

export const SUBJECT_LABELS: Record<string, Record<Language, string>> = {
  mathematics: { uz: 'Matematika', en: 'Mathematics', ru: 'Математика' },
  english: { uz: 'Ingliz tili', en: 'English', ru: 'Английский язык' },
  physics: { uz: 'Fizika', en: 'Physics', ru: 'Физика' },
  chemistry: { uz: 'Kimyo', en: 'Chemistry', ru: 'Химия' },
  biology: { uz: 'Biologiya', en: 'Biology', ru: 'Биология' },
  history: { uz: 'Tarix', en: 'History', ru: 'История' },
  informatics: { uz: 'Informatika', en: 'Informatics', ru: 'Информатика' },
  uzbek_literature: { uz: 'Ona tili va adabiyot', en: 'Uzbek Language & Lit.', ru: 'Узбекский язык и лит.' },
  mixed: { uz: 'Aralash fanlar', en: 'Mixed Subjects', ru: 'Смешанные предметы' },
};
