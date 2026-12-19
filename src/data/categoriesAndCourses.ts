import type { CategoryItem, CourseItem, LessonItem, Language } from '../types/boedu';
import { EXTRA_COURSES, EXTRA_SECTIONS_BY_COURSE } from './extraLessons';
import { MEGA_STEM_SECTIONS } from './megaLessonsStem';
import { MEGA_HUM_SECTIONS } from './megaLessonsHumanities';
import { enrichCourseLessons } from './lessonEnricher';

export const HERO_IMAGE = '/src/assets/images/hero_boedu_students_1797660050885.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_campus_study_1797660050125.jpg';
export const MATH_IMAGE = '/src/assets/images/course_mathematics_1797660050183.jpg';
export const ENGLISH_IMAGE = '/src/assets/images/course_english_1797660050615.jpg';
export const INFORMATICS_IMAGE = '/src/assets/images/course_informatics_1797660049996.jpg';
export const SCIENCES_IMAGE = '/src/assets/images/course_sciences_1797660050435.jpg';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'mathematics',
    name: { uz: 'Matematika', en: 'Mathematics', ru: 'Математика' },
    description: { uz: 'Algebra, geometriya va matematik analiz asoslari', en: 'Algebra, geometry, and calculus foundations', ru: 'Основы алгебры, геометрии и анализа' },
    courseCount: 5,
    questionCount: 200,
  },
  {
    id: 'english',
    name: { uz: 'Ingliz tili', en: 'English Language', ru: 'Английский язык' },
    description: { uz: 'Grammatika, lug‘at boyligi va akademik o‘qish', en: 'Grammar, vocabulary, and academic reading', ru: 'Грамматика, лексика и академическое чтение' },
    courseCount: 3,
    questionCount: 190,
  },
  {
    id: 'uzbek',
    name: { uz: 'O‘zbek tili va adabiyoti', en: 'Uzbek Language', ru: 'Узбекский язык' },
    description: { uz: 'Imlo qoidalari, morfologiya va mumtoz adabiyot', en: 'Orthography, grammar, and classical literature', ru: 'Орфография, грамматика и классическая литература' },
    courseCount: 2,
    questionCount: 105,
  },
  {
    id: 'russian',
    name: { uz: 'Rus tili', en: 'Russian Language', ru: 'Русский язык' },
    description: { uz: 'Amaliy nutq, grammatika va matn tahlili', en: 'Practical communication and grammar', ru: 'Практическая речь, грамматика и анализ текста' },
    courseCount: 1,
    questionCount: 0,
  },
  {
    id: 'physics',
    name: { uz: 'Fizika', en: 'Physics', ru: 'Физика' },
    description: { uz: 'Mexanika, elektr, optika va zamonaviy fizika', en: 'Mechanics, electricity, optics, and modern physics', ru: 'Механика, электричество, оптика и современная физика' },
    courseCount: 2,
    questionCount: 120,
  },
  {
    id: 'chemistry',
    name: { uz: 'Kimyo', en: 'Chemistry', ru: 'Химия' },
    description: { uz: 'Anorganik, organik kimyo va stexiometriya', en: 'Inorganic, organic chemistry, and stoichiometry', ru: 'Неорганическая и органическая химия' },
    courseCount: 1,
    questionCount: 120,
  },
  {
    id: 'biology',
    name: { uz: 'Biologiya', en: 'Biology', ru: 'Биология' },
    description: { uz: 'Hujayra biologiyasi, genetika va anatomiya', en: 'Cell biology, genetics, and human anatomy', ru: 'Клеточная биология, генетика и анатомия' },
    courseCount: 1,
    questionCount: 110,
  },
  {
    id: 'history',
    name: { uz: 'Tarix', en: 'History', ru: 'История' },
    description: { uz: 'O‘zbekiston va jahon tarixi muhim bosqichlari', en: 'Key eras of Uzbekistan and world history', ru: 'Ключевые этапы истории Узбекистана и мира' },
    courseCount: 2,
    questionCount: 110,
  },
  {
    id: 'geography',
    name: { uz: 'Geografiya', en: 'Geography', ru: 'География' },
    description: { uz: 'Tabiiy va iqtisodiy geografiya asoslari', en: 'Physical and economic geography', ru: 'Физическая и экономическая география' },
    courseCount: 1,
    questionCount: 0,
  },
  {
    id: 'informatics',
    name: { uz: 'Informatika', en: 'Informatics', ru: 'Информатика' },
    description: { uz: 'Algoritmlar, sanoq sistemalari va mantiq', en: 'Algorithms, number systems, and digital logic', ru: 'Алгоритмы, системы счисления и логика' },
    courseCount: 2,
    questionCount: 105,
  },
  {
    id: 'programming',
    name: { uz: 'Dasturlash', en: 'Programming', ru: 'Программирование' },
    description: { uz: 'Python, veb dasturlash va ma’lumotlar tuzilmalari', en: 'Python, web development, and data structures', ru: 'Python, веб-разработка и структуры данных' },
    courseCount: 2,
    questionCount: 0,
  },
  {
    id: 'ai',
    name: { uz: 'Sun’iy intellekt', en: 'Artificial Intelligence', ru: 'Искусственный интеллект' },
    description: { uz: 'Mashinaviy o‘rganish va ma’lumotlar tahlili asoslari', en: 'Foundations of machine learning and data analysis', ru: 'Основы машинного обучения и анализа данных' },
    courseCount: 1,
    questionCount: 0,
  },
  {
    id: 'business',
    name: { uz: 'Biznes', en: 'Business', ru: 'Бизнес' },
    description: { uz: 'Tadbirkorlik, strategiya va loyiha boshqaruvi', en: 'Entrepreneurship, strategy, and project management', ru: 'Предпринимательство и управление проектами' },
    courseCount: 1,
    questionCount: 0,
  },
  {
    id: 'design',
    name: { uz: 'Dizayn', en: 'Design', ru: 'Дизайн' },
    description: { uz: 'UI/UX asoslari, tipografika va kompozitsiya', en: 'UI/UX principles, typography, and layout systems', ru: 'Основы UI/UX, типографики и композиции' },
    courseCount: 1,
    questionCount: 0,
  },
  {
    id: 'other',
    name: { uz: 'Boshqa fanlar', en: 'Other Subjects', ru: 'Другие предметы' },
    description: { uz: 'O‘qish ko‘nikmalari va vaqtni boshqarish', en: 'Study skills, research, and time management', ru: 'Навыки обучения и тайм-менеджмент' },
    courseCount: 1,
    questionCount: 0,
  },
];

const RAW_SEED_COURSES: CourseItem[] = [
  {
    id: 'algebra-va-analiz-asoslari',
    slug: 'algebra-va-analiz-asoslari',
    title: {
      uz: 'Algebra va matematik analiz asoslari',
      en: 'Foundations of Algebra and Calculus',
      ru: 'Основы алгебры и математического анализа',
    },
    shortDescription: {
      uz: 'Kvadrat tenglamalar, funksiyalar, logarifmlar va hosila mavzularini qadamma-qadam o‘rganing.',
      en: 'Master quadratic equations, functions, logarithms, and derivatives step by step.',
      ru: 'Изучите квадратные уравнения, функции, логарифмы и производные шаг за шагом.',
    },
    description: {
      uz: 'Ushbu bepul kurs maktab o‘quvchilari, abituriyentlar va universitet 1-kurs talabalari uchun mo‘ljallangan. Har bir bo‘lim nazariy tushuntirish, formulalar bilan ishlash va amaliy test mashqlarini o‘z ichiga oladi.',
      en: 'Designed for school students, university exam candidates, and first-year learners. Every module pairs concise theory, worked LaTeX examples, and interactive practice checks.',
      ru: 'Курс создан для школьников, абитуриентов и студентов первых курсов. Каждый модуль включает теорию, разобранные формулы и практические задания.',
    },
    category: 'mathematics',
    difficulty: 'intermediate',
    language: 'uz',
    durationHours: 14,
    lessonCount: 4,
    rating: 4.9,
    enrolledCount: 1840,
    thumbnailUrl: MATH_IMAGE,
    thumbnailTone: 'navy',
    author: 'BoEdu Akademik Jamoasi',
    objectives: {
      uz: [
        'Kvadrat va ratsional tenglamalarni tez va aniq yechish',
        'Funksiyalarning aniqlanish sohasi va grafiklarini tahlil qilish',
        'Ko‘rsatkichli va logarifmik tenglamalar xossalarini qo‘llash',
        'Hosila yordamida funksiyaning ekstremum nuqtalarini topish',
      ],
      en: [
        'Solve quadratic and rational equations accurately',
        'Analyze function domains and graphical behavior',
        'Apply exponential and logarithmic identities fluently',
        'Find extrema and monotonicity using derivatives',
      ],
      ru: [
        'Уверенно решать квадратные и рациональные уравнения',
        'Анализировать область определения и графики функций',
        'Применять свойства степеней и логарифмов',
        'Находить экстремумы с помощью производной',
      ],
    },
    prerequisites: {
      uz: ['Asosiy arifmetik amallar', 'Chiziqli tenglamalar haqida tushuncha'],
      en: ['Basic arithmetic operations', 'Familiarity with linear equations'],
      ru: ['Базовая арифметика', 'Понимание линейных уравнений'],
    },
    createdAtIso: '2026-10-12',
    sections: [
      {
        id: 'sec-math-1',
        title: { uz: '1-bo‘lim: Tenglamalar va tengsizliklar', en: 'Module 1: Equations & Inequalities', ru: 'Модуль 1: Уравнения и неравенства' },
        lessons: [
          {
            id: 'math-l1',
            title: { uz: 'Kvadrat tenglama va Viyet teoremasi', en: 'Quadratic Equations & Vieta’s Formulas', ru: 'Квадратные уравнения и теорема Виета' },
            type: 'text',
            durationMinutes: 22,
            summary: {
              uz: 'Diskriminant formula $D = b^2 - 4ac$ va Viyet teoremasining tezkor yechim usullari.',
              en: 'Understanding the discriminant $D = b^2 - 4ac$ and applying Vieta’s formulas quickly.',
              ru: 'Дискриминант $D = b^2 - 4ac$ и быстрое применение теоремы Виета.',
            },
            content: {
              uz: 'Kvadrat tenglama umumiy ko‘rinishda $ax^2 + bx + c = 0$ ($a \\neq 0$) shaklida yoziladi.\n\nDiskriminant: $$D = b^2 - 4ac$$\n\nAgar $D > 0$ bo‘lsa, tenglama ikkita har xil haqiqiy ildizga ega: $$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$$\n\nViyet teoremasiga ko‘ra, ildizlar yig‘indisi va ko‘paytmasi: $$x_1 + x_2 = -\\frac{b}{a}, \\qquad x_1 \\cdot x_2 = \\frac{c}{a}$$',
              en: 'A quadratic equation takes the standard form $ax^2 + bx + c = 0$ ($a \\neq 0$).\n\nDiscriminant: $$D = b^2 - 4ac$$\n\nWhen $D > 0$, there are two distinct real roots: $$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$$\n\nBy Vieta’s formulas: $$x_1 + x_2 = -\\frac{b}{a}, \\qquad x_1 \\cdot x_2 = \\frac{c}{a}$$',
              ru: 'Квадратное уравнение имеет вид $ax^2 + bx + c = 0$ ($a \\neq 0$).\n\nДискриминант: $$D = b^2 - 4ac$$\n\nЕсли $D > 0$, уравнение имеет два действительных корня: $$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$$\n\nПо теореме Виета: $$x_1 + x_2 = -\\frac{b}{a}, \\qquad x_1 \\cdot x_2 = \\frac{c}{a}$$',
            },
            resourceLabel: { uz: 'Formulalar varag‘i (PDF qo‘llanma)', en: 'Formula Sheet Reference', ru: 'Справочник формул' },
            exercisePrompt: {
              question: '$x^2 - 7x + 12 = 0$ tenglamaning ildizlari yig‘indisini toping.',
              options: ['5', '7', '12', '-7'],
              correctIndex: 1,
              explanation: 'Viyet teoremasiga ko‘ra $x_1 + x_2 = -(-7)/1 = 7$.',
            },
          },
          {
            id: 'math-l2',
            title: { uz: 'Logarifmlar va ularning asosiy xossalari', en: 'Logarithms & Core Properties', ru: 'Логарифмы и их основные свойства' },
            type: 'text',
            durationMinutes: 18,
            summary: {
              uz: 'Ko‘paytma, bo‘linma va daraja logarifmlarini hisoblash qoidalari.',
              en: 'Rules for evaluating product, quotient, and power logarithms.',
              ru: 'Правила вычисления логарифмов произведения, частного и степени.',
            },
            content: {
              uz: '$a > 0, a \\neq 1, b > 0$ bo‘lganda $\\log_a b = c \\iff a^c = b$.\n\nAsosiy xossalar:\n1. $\\log_a(xy) = \\log_a x + \\log_a y$\n2. $\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$\n3. $\\log_a(x^k) = k \\log_a x$\n4. Asosni o‘zgartirish: $$\\log_a b = \\frac{\\ln b}{\\ln a}$$',
              en: 'For $a > 0, a \\neq 1, b > 0$, $\\log_a b = c \\iff a^c = b$.\n\nKey properties:\n1. $\\log_a(xy) = \\log_a x + \\log_a y$\n2. $\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$\n3. $\\log_a(x^k) = k \\log_a x$\n4. Change of base: $$\\log_a b = \\frac{\\ln b}{\\ln a}$$',
              ru: 'При $a > 0, a \\neq 1, b > 0$, $\\log_a b = c \\iff a^c = b$.\n\nОсновные свойства:\n1. $\\log_a(xy) = \\log_a x + \\log_a y$\n2. $\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$\n3. $\\log_a(x^k) = k \\log_a x$\n4. Переход к новому основанию: $$\\log_a b = \\frac{\\ln b}{\\ln a}$$',
            },
          },
        ],
      },
      {
        id: 'sec-math-2',
        title: { uz: '2-bo‘lim: Hosila va tadbiqlari', en: 'Module 2: Derivatives & Applications', ru: 'Модуль 2: Производная и её применения' },
        lessons: [
          {
            id: 'math-l3',
            title: { uz: 'Asosiy funksiyalarning hosilalari', en: 'Derivatives of Elementary Functions', ru: 'Производные элементарных функций' },
            type: 'pdf',
            durationMinutes: 25,
            summary: {
              uz: 'Daraja, ko‘rsatkichli va trigonometrik funksiyalarning hosila jadvali.',
              en: 'Reference guide for power, exponential, and trigonometric derivatives.',
              ru: 'Таблица производных степенных, показательных и тригонометрических функций.',
            },
            content: {
              uz: 'Hosila — funksiyaning o‘zgarish tezligini ifodalaydi: $$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$\n\nEng muhim qoidalar:\n- $(x^n)\' = n x^{n-1}$\n- $(e^x)\' = e^x$\n- $(\\sin x)\' = \\cos x$\n- $(\\cos x)\' = -\\sin x$\n- $(\\ln x)\' = \\frac{1}{x}$',
              en: 'The derivative measures instantaneous rate of change: $$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$\n\nEssential rules:\n- $(x^n)\' = n x^{n-1}$\n- $(e^x)\' = e^x$\n- $(\\sin x)\' = \\cos x$\n- $(\\cos x)\' = -\\sin x$\n- $(\\ln x)\' = \\frac{1}{x}$',
              ru: 'Производная определяет мгновенную скорость изменения функции: $$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$\n\nОсновные формулы:\n- $(x^n)\' = n x^{n-1}$\n- $(e^x)\' = e^x$\n- $(\\sin x)\' = \\cos x$\n- $(\\cos x)\' = -\\sin x$\n- $(\\ln x)\' = \\frac{1}{x}$',
            },
          },
          {
            id: 'math-l4',
            title: { uz: 'Amaliy mashq: Ekstremum nuqtalar', en: 'Interactive Exercise: Local Extrema', ru: 'Практика: Точки экстремума' },
            type: 'exercise',
            durationMinutes: 15,
            summary: {
              uz: 'Stsionar nuqtalarni topish bo‘yicha tekshiriladigan mashq.',
              en: 'Self-check exercise on finding stationary points and maxima.',
              ru: 'Проверочное задание по поиску стационарных точек.',
            },
            content: {
              uz: 'Funksiyaning lokal maksimum va minimum nuqtalarini topish uchun $f\'(x) = 0$ tenglamani yechib, hosila ishorasi o‘zgarishini tekshiramiz.',
              en: 'To identify local extrema, solve $f\'(x) = 0$ and inspect the sign change of $f\'(x)$ around each critical point.',
              ru: 'Для поиска локальных экстремумов решите уравнение $f\'(x) = 0$ и проверьте смену знака производной.',
            },
            exercisePrompt: {
              question: '$f(x) = x^2 - 6x + 5$ funksiyaning minimum nuqtasi nechaga teng?',
              options: ['x = -3', 'x = 3', 'x = 5', 'x = 6'],
              correctIndex: 1,
              explanation: '$f\'(x) = 2x - 6 = 0 \\implies x = 3$. $x < 3$ da $f\'(x) < 0$, $x > 3$ da $f\'(x) > 0$, demak $x = 3$ minimum nuqta.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'ingliz-tili-grammatika-b1-b2',
    slug: 'ingliz-tili-grammatika-b1-b2',
    title: {
      uz: 'Ingliz tili: B1–B2 Grammatika va O‘qish',
      en: 'English Language: B1–B2 Grammar & Reading',
      ru: 'Английский язык: Грамматика и чтение B1–B2',
    },
    shortDescription: {
      uz: 'Zamonlar tizimi, modal fe’llar, shart gaplar va akademik matn tushunish ko‘nikmalari.',
      en: 'Tense consistency, modal verbs, conditionals, and structured reading comprehension.',
      ru: 'Система времён, модальные глаголы, условные предложения и понимание текстов.',
    },
    description: {
      uz: 'Ingliz tilini tizimli ravishda B1 dan B2 darajagacha ko‘tarish uchun yaratilgan bepul kurs. Har bir darsda aniq misollar va keng tarqalgan xatolar tahlil qilingan.',
      en: 'A structured free course built to advance learners from B1 to B2 proficiency through practical grammar comparisons, vocabulary collocations, and error-correction drills.',
      ru: 'Системный бесплатный курс для перехода с уровня B1 на B2 с разбором типичных ошибок и практикой.',
    },
    category: 'english',
    difficulty: 'intermediate',
    language: 'en',
    durationHours: 12,
    lessonCount: 3,
    rating: 4.8,
    enrolledCount: 2410,
    thumbnailUrl: ENGLISH_IMAGE,
    thumbnailTone: 'emerald',
    author: 'BoEdu Til Markazi',
    objectives: {
      uz: [
        'Present Perfect va Past Simple zamonlarini to‘g‘ri ajratish',
        '1, 2 va 3-tur shart gaplarni nutqda qo‘llash',
        'Akademik matnlardan asosiy g‘oyani tez topish',
      ],
      en: [
        'Distinguish accurately between Present Perfect and Past Simple',
        'Use Zero, First, Second, and Third Conditionals naturally',
        'Identify main arguments and details in academic passages',
      ],
      ru: [
        'Точно различать Present Perfect и Past Simple',
        'Использовать все типы условных предложений',
        'Быстро выделять главную мысль в академических текстах',
      ],
    },
    prerequisites: {
      uz: ['A2 darajadagi asosiy lug‘at boyligi'],
      en: ['Basic A2 vocabulary and sentence structure'],
      ru: ['Базовый словарный запас уровня A2'],
    },
    createdAtIso: '2026-10-18',
    sections: [
      {
        id: 'sec-en-1',
        title: { uz: '1-bo‘lim: Asosiy zamonlar', en: 'Module 1: Core Tenses', ru: 'Модуль 1: Основные времена' },
        lessons: [
          {
            id: 'en-l1',
            title: { uz: 'Present Perfect vs Past Simple', en: 'Present Perfect vs Past Simple', ru: 'Present Perfect и Past Simple' },
            type: 'text',
            durationMinutes: 19,
            summary: {
              uz: 'Aniq vaqt ko‘rsatilgan va natijasi muhim bo‘lgan holatlarni farqlash.',
              en: 'Distinguishing finished past time from present relevance.',
              ru: 'Разница между завершённым прошлым и связью с настоящим.',
            },
            content: {
              uz: 'Past Simple aniq o‘tgan vaqtda tugagan ish-harakat uchun ishlatiladi: "I finished the book yesterday."\n\nPresent Perfect esa natijasi hozirgi payt bilan bog‘liq bo‘lgan harakat uchun qo‘llanadi: "I have finished the book, so you can borrow it now."',
              en: 'Use Past Simple for finished actions at a specific time: "I finished the book yesterday."\n\nUse Present Perfect when the action connects to the present: "I have finished the book, so you can borrow it now."',
              ru: 'Past Simple используется для завершённых действий в конкретный момент прошлого. Present Perfect подчёркивает результат, важный сейчас.',
            },
            exercisePrompt: {
              question: 'Choose the correct option: "She ___ in Tashkent since 2021."',
              options: ['lived', 'has lived', 'lives', 'is living'],
              correctIndex: 1,
              explanation: '"Since 2021" signals an action starting in the past and continuing to the present, requiring Present Perfect ("has lived").',
            },
          },
          {
            id: 'en-l2',
            title: { uz: 'Shart gaplar (Conditionals 0–3)', en: 'Conditionals Overview (Types 0–3)', ru: 'Условные предложения (0–3)' },
            type: 'text',
            durationMinutes: 20,
            summary: {
              uz: 'Real va noreal shartlarni ifodalovchi gap tuzilmalari.',
              en: 'Forming real, hypothetical, and past-regret conditional clauses.',
              ru: 'Образование реальных и гипотетических условных предложений.',
            },
            content: {
              uz: '- Type 0: If + Present Simple, Present Simple (umumiy haqiqat)\n- Type 1: If + Present Simple, will + V1 (real kelajak)\n- Type 2: If + Past Simple, would + V1 (noreal hozir/kelajak)\n- Type 3: If + Past Perfect, would have + V3 (o‘tgan afsus)',
              en: '- Type 0: If + Present Simple, Present Simple (general truths)\n- Type 1: If + Present Simple, will + V1 (real future)\n- Type 2: If + Past Simple, would + V1 (hypothetical present/future)\n- Type 3: If + Past Perfect, would have + V3 (unreal past)',
              ru: '- Type 0: общие истины\n- Type 1: реальное будущее\n- Type 2: гипотетическая ситуация в настоящем\n- Type 3: нереальное условие в прошлом',
            },
          },
          {
            id: 'en-l3',
            title: { uz: 'Akademik o‘qish strategiyalari', en: 'Academic Reading Strategies', ru: 'Стратегии академического чтения' },
            type: 'resource',
            durationMinutes: 16,
            summary: {
              uz: 'Skimming, scanning va kontekstdan so‘z ma’nosini topish usullari.',
              en: 'Mastering skimming, scanning, and inference in timed exams.',
              ru: 'Освоение skimming, scanning и вывода смысла по контексту.',
            },
            content: {
              uz: 'Avval savollarni ko‘zdan kechiring, so‘ngra har bir xatboshining birinchi va oxirgi gapini o‘qib asosiy fikrni aniqlang.',
              en: 'Preview the question stems first, locate topic sentences, and verify keywords against synonyms rather than exact matches.',
              ru: 'Сначала просмотрите вопросы, найдите ключевые предложения абзацев и проверяйте синонимы.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'informatika-va-algoritmlar',
    slug: 'informatika-va-algoritmlar',
    title: {
      uz: 'Informatika va algoritmik fikrlash',
      en: 'Informatics & Algorithmic Thinking',
      ru: 'Информатика и алгоритмическое мышление',
    },
    shortDescription: {
      uz: 'Sanoq sistemalari, mantiqiy amallar, blok-sxemalar va Python asoslari.',
      en: 'Number systems, Boolean logic, flowcharts, and Python fundamentals.',
      ru: 'Системы счисления, булева логика, блок-схемы и основы Python.',
    },
    description: {
      uz: 'Axborot texnologiyalari yo‘nalishini boshlayotgan o‘quvchilar uchun fundamental bepul kurs. Sanoq sistemalaridan tortib dasturlash mantiqigacha.',
      en: 'A foundational computer science course covering binary/hex conversion, logic gates, complexity intuition, and problem decomposition.',
      ru: 'Фундаментальный курс по информатике: от двоичной системы до алгоритмов и оценки сложности.',
    },
    category: 'informatics',
    difficulty: 'beginner',
    language: 'uz',
    durationHours: 10,
    lessonCount: 3,
    rating: 4.9,
    enrolledCount: 1520,
    thumbnailUrl: INFORMATICS_IMAGE,
    thumbnailTone: 'teal',
    author: 'BoEdu IT Bo‘limi',
    objectives: {
      uz: [
        'Ikkilik, sakkizlik va o‘n oltilik sanoq sistemalari orasida konvertatsiya',
        'Mantiqiy ifodalar va rostlik jadvallarini tuzish',
        'Algoritmlarning vaqt murakkabligini Big-O orqali baholash',
      ],
      en: [
        'Convert fluently between binary, octal, decimal, and hex',
        'Construct truth tables for compound Boolean expressions',
        'Estimate algorithm time complexity using Big-O notation',
      ],
      ru: [
        'Свободно переводить числа между системами счисления',
        'Строить таблицы истинности для логических выражений',
        'Оценивать сложность алгоритмов в нотации Big-O',
      ],
    },
    prerequisites: {
      uz: ['Hech qanday dasturlash tajribasi talab qilinmaydi'],
      en: ['No prior programming experience required'],
      ru: ['Опыт программирования не требуется'],
    },
    createdAtIso: '2026-10-25',
    sections: [
      {
        id: 'sec-inf-1',
        title: { uz: '1-bo‘lim: Sanoq sistemalari va mantiq', en: 'Module 1: Number Systems & Logic', ru: 'Модуль 1: Системы счисления и логика' },
        lessons: [
          {
            id: 'inf-l1',
            title: { uz: 'Ikkilik va o‘n oltilik sanoq sistemalari', en: 'Binary & Hexadecimal Systems', ru: 'Двоичная и шестнадцатеричная системы' },
            type: 'text',
            durationMinutes: 17,
            summary: {
              uz: 'Kompyuter xotirasida sonlarni tasvirlash va tezkor o‘tkazish usullari.',
              en: 'How computers represent integers and fast base conversions.',
              ru: 'Представление чисел в памяти и быстрые переводы систем счисления.',
            },
            content: {
              uz: 'Masalan, $45_{10}$ sonini ikkilik sistemaga o‘tkazish uchun 2 ga bo‘lib qoldiqlarni teskari tartibda yozamiz: $45_{10} = 101101_2$.\n\nO‘n oltilikda esa 4 ta bit bitta belgiga mos keladi: $101101_2 = 0010\\,1101_2 = 2D_{16}$.',
              en: 'To convert $45_{10}$ to binary, repeatedly divide by 2 and read remainders from bottom to top: $45_{10} = 101101_2$.\n\nGroup 4 bits per hex digit: $0010\\,1101_2 = 2D_{16}$.',
              ru: 'Чтобы перевести $45_{10}$ в двоичную систему, последовательно делим на 2: $45_{10} = 101101_2 = 2D_{16}$.',
            },
            exercisePrompt: {
              question: '$1011_2$ soni o‘nlik sanoq sistemasida nechaga teng?',
              options: ['9', '11', '13', '14'],
              correctIndex: 1,
              explanation: '$1\\cdot 2^3 + 0\\cdot 2^2 + 1\\cdot 2^1 + 1\\cdot 2^0 = 8 + 0 + 2 + 1 = 11$.',
            },
          },
          {
            id: 'inf-l2',
            title: { uz: 'Big-O va algoritm samaradorligi', en: 'Big-O & Algorithm Efficiency', ru: 'Big-O и эффективность алгоритмов' },
            type: 'text',
            durationMinutes: 21,
            summary: {
              uz: 'Chiziqli va ikkilik qidiruv farqlari hamda samaradorlik tahlili.',
              en: 'Comparing linear search $O(n)$ with binary search $O(\\log n)$.',
              ru: 'Сравнение линейного $O(n)$ и бинарного $O(\\log n)$ поиска.',
            },
            content: {
              uz: 'Saralangan 1 024 elementli ro‘yxatda chiziqli qidiruv eng yomon holatda 1 024 ta qadam talab qiladi ($O(n)$), ikkilik qidiruv esa atigi $\\log_2(1024) = 10$ ta qadamda topadi ($O(\\log n)$).',
              en: 'On a sorted list of 1,024 items, linear search takes up to 1,024 checks ($O(n)$), whereas binary search needs at most $\\log_2(1024) = 10$ steps ($O(\\log n)$).',
              ru: 'В отсортированном массиве из 1024 элементов бинарный поиск находит значение не более чем за 10 шагов.',
            },
          },
          {
            id: 'inf-l3',
            title: { uz: 'Amaliy topshiriq: Blok-sxema tuzish', en: 'Practice: Designing a Flowchart', ru: 'Практика: Построение блок-схемы' },
            type: 'exercise',
            durationMinutes: 14,
            summary: {
              uz: 'Uch sondan kattasini topish algoritmi tahlili.',
              en: 'Structuring conditional branches to find the maximum value.',
              ru: 'Построение ветвлений для поиска максимума из трёх чисел.',
            },
            content: {
              uz: 'Tarmoqlanuvchi algoritmlarda har bir shart (if/else) aniq va bir ma’noli natijaga olib kelishi kerak.',
              en: 'Every decision node in a flowchart must resolve unambiguously into clear execution branches.',
              ru: 'Каждый блок условия должен однозначно определять дальнейшую ветвь выполнения.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'fizika-mexanika-va-optika',
    slug: 'fizika-mexanika-va-optika',
    title: {
      uz: 'Fizika: Mexanika, Elektr va Optika',
      en: 'Physics: Mechanics, Electricity & Optics',
      ru: 'Физика: Механика, электричество и оптика',
    },
    shortDescription: {
      uz: 'Nyuton qonunlari, energiya saqlanishi, Om qonuni va yorug‘lik sinishi.',
      en: 'Newton’s laws, conservation of energy, Ohm’s law, and refraction.',
      ru: 'Законы Ньютона, сохранение энергии, закон Ома и оптика.',
    },
    description: {
      uz: 'Formulalarni yodlash emas, balki ularning fizik ma’nosini tushunish va masala yechishga o‘rgatuvchi amaliy kurs.',
      en: 'A practical course focused on conceptual intuition and structured problem-solving across core physics topics.',
      ru: 'Практический курс, направленный на понимание физического смысла формул и решение задач.',
    },
    category: 'physics',
    difficulty: 'intermediate',
    language: 'uz',
    durationHours: 11,
    lessonCount: 2,
    rating: 4.8,
    enrolledCount: 980,
    thumbnailUrl: SCIENCES_IMAGE,
    thumbnailTone: 'slate',
    author: 'BoEdu Tabiiy Fanlar',
    objectives: {
      uz: ['Kinematika va dinamika masalalarini erkin yechish', 'Zanjir qonunlarini amalda qo‘llash'],
      en: ['Solve kinematics and dynamics problems methodically', 'Analyze basic DC circuits using Ohm’s law'],
      ru: ['Системно решать задачи по кинематике и динамике', 'Рассчитывать простые электрические цепи'],
    },
    prerequisites: {
      uz: ['Trigonometriya va vektorlar asoslari'],
      en: ['Basic trigonometry and vectors'],
      ru: ['Основы тригонометрии и векторов'],
    },
    createdAtIso: '2026-11-02',
    sections: [
      {
        id: 'sec-phy-1',
        title: { uz: '1-bo‘lim: Klassik mexanika', en: 'Module 1: Classical Mechanics', ru: 'Модуль 1: Классическая механика' },
        lessons: [
          {
            id: 'phy-l1',
            title: { uz: 'Nyuton qonunlari va kuchlar balansi', en: 'Newton’s Laws & Force Balance', ru: 'Законы Ньютона и баланс сил' },
            type: 'text',
            durationMinutes: 20,
            summary: {
              uz: 'Inertsiya, teng ta’sir etuvchi kuch va $\\vec{F} = m\\vec{a}$ formulasi.',
              en: 'Inertia, net force diagrams, and applying $\\vec{F} = m\\vec{a}$.',
              ru: 'Инерция, равнодействующая сила и применение $\\vec{F} = m\\vec{a}$.',
            },
            content: {
              uz: 'Nyutonning ikkinchi qonuniga ko‘ra, jismning tezlanishi unga ta’sir qilayotgan teng ta’sir etuvchi kuchga to‘g‘ri proporsional: $$\\vec{F}_{net} = m\\vec{a}$$\n\nKinetik energiya: $$E_k = \\frac{mv^2}{2}$$',
              en: 'Newton’s second law links net force to acceleration: $$\\vec{F}_{net} = m\\vec{a}$$\n\nKinetic energy: $$E_k = \\frac{mv^2}{2}$$',
              ru: 'Второй закон Ньютона: $$\\vec{F}_{net} = m\\vec{a}$$\n\nКинетическая энергия: $$E_k = \\frac{mv^2}{2}$$',
            },
            exercisePrompt: {
              question: 'Massasi 4 kg bo‘lgan jismga 12 N kuch ta’sir etmoqda. Tezlanishni toping.',
              options: ['2 m/s²', '3 m/s²', '4 m/s²', '48 m/s²'],
              correctIndex: 1,
              explanation: '$a = F / m = 12 / 4 = 3\\text{ m/s}^2$.',
            },
          },
          {
            id: 'phy-l2',
            title: { uz: 'Om qonuni va ketma-ket ulanish', en: 'Ohm’s Law & Series Circuits', ru: 'Закон Ома и последовательное соединение' },
            type: 'text',
            durationMinutes: 18,
            summary: {
              uz: 'Tok kuchi, kuchlanish va qarshilik bog‘liqligi.',
              en: 'Relating current, voltage, and equivalent resistance.',
              ru: 'Связь силы тока, напряжения и сопротивления.',
            },
            content: {
              uz: 'Zanjirning bir qismi uchun Om qonuni: $$I = \\frac{U}{R}$$\n\nKetma-ket ulanganda umumiy qarshilik: $R = R_1 + R_2$. Parallel ulanganda: $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$.',
              en: 'Ohm’s law for a circuit segment: $$I = \\frac{U}{R}$$\n\nSeries resistance: $R = R_1 + R_2$. Parallel resistance: $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$.',
              ru: 'Закон Ома для участка цепи: $$I = \\frac{U}{R}$$.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'kimyo-umumiy-asoslar',
    slug: 'kimyo-umumiy-asoslar',
    title: {
      uz: 'Umumiy kimyo: Mol, reaksiyalar va eritmalar',
      en: 'General Chemistry: Moles, Reactions & Solutions',
      ru: 'Общая химия: Моль, реакции и растворы',
    },
    shortDescription: {
      uz: 'Atom tuzilishi, davriy qonun, kimyoviy bog‘lanish va molyar hisob-kitoblar.',
      en: 'Atomic structure, periodic trends, bonding, and stoichiometric calculations.',
      ru: 'Строение атома, периодический закон, связи и стехиометрия.',
    },
    description: {
      uz: 'Kimyo fanidan asosiy tushunchalarni tizimli o‘zlashtirish va masalalar yechishni o‘rganing.',
      en: 'Build a reliable foundation in general chemistry with step-by-step stoichiometry exercises.',
      ru: 'Сформируйте уверенную базу по общей химии с пошаговым разбором расчётных задач.',
    },
    category: 'chemistry',
    difficulty: 'beginner',
    language: 'uz',
    durationHours: 9,
    lessonCount: 2,
    rating: 4.7,
    enrolledCount: 740,
    thumbnailUrl: SCIENCES_IMAGE,
    thumbnailTone: 'emerald',
    author: 'BoEdu Tabiiy Fanlar',
    objectives: {
      uz: ['Modda miqdori ($n = m/M$) formulasi bilan ishlash', 'Kimyoviy tenglamalarni tenglashtirish'],
      en: ['Perform mole and molar mass calculations', 'Balance chemical reaction equations accurately'],
      ru: ['Выполнять расчёты количества вещества', 'Правильно уравнивать химические реакции'],
    },
    prerequisites: {
      uz: ['Asosiy matematika ko‘nikmalari'],
      en: ['Basic arithmetic and ratios'],
      ru: ['Базовая арифметика и пропорции'],
    },
    createdAtIso: '2026-11-08',
    sections: [
      {
        id: 'sec-chm-1',
        title: { uz: '1-bo‘lim: Stexiometriya', en: 'Module 1: Stoichiometry', ru: 'Модуль 1: Стехиометрия' },
        lessons: [
          {
            id: 'chm-l1',
            title: { uz: 'Avogadro soni va molyar massa', en: 'Avogadro’s Number & Molar Mass', ru: 'Число Авогадро и молярная масса' },
            type: 'text',
            durationMinutes: 16,
            summary: {
              uz: '1 mol modda tushunchasi va gaz hajmi qonunlari.',
              en: 'Understanding the mole and standard molar gas volume.',
              ru: 'Понятие моля и молярный объём газа при н.у.',
            },
            content: {
              uz: '1 mol har qanday moddada $N_A \\approx 6.02 \\times 10^{23}$ ta zarracha mavjud.\n\nNormal sharoitda (n.sh.) 1 mol gaz $22.4\\text{ L}$ hajmni egallaydi: $$n = \\frac{m}{M} = \\frac{V}{22.4}$$',
              en: 'One mole contains $N_A \\approx 6.02 \\times 10^{23}$ particles.\n\nAt STP, 1 mole of an ideal gas occupies $22.4\\text{ L}$: $$n = \\frac{m}{M} = \\frac{V}{22.4}$$',
              ru: 'Один моль вещества содержит $6.02 \\times 10^{23}$ частиц и занимает $22.4$ л (при н.у.).',
            },
          },
          {
            id: 'chm-l2',
            title: { uz: 'Eritmalarning foiz konsentratsiyasi', en: 'Percent Concentration of Solutions', ru: 'Процентная концентрация растворов' },
            type: 'exercise',
            durationMinutes: 14,
            summary: {
              uz: 'Eritma va erigan modda massasini hisoblash.',
              en: 'Computing solute mass fraction in aqueous solutions.',
              ru: 'Вычисление массовой доли растворённого вещества.',
            },
            content: {
              uz: 'Massa ulushi formula: $$\\omega = \\frac{m_{\\text{erigan modda}}}{m_{\\text{eritma}}} \\times 100\\%$$',
              en: 'Mass fraction formula: $$\\omega = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100\\%$$',
              ru: 'Массовая доля: $$\\omega = \\frac{m_{\\text{вещества}}}{m_{\\text{раствора}}} \\times 100\\%$$',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'ona-tili-va-adabiyot',
    slug: 'ona-tili-va-adabiyot',
    title: {
      uz: 'O‘zbek tili va adabiyoti: Imlo va Tahlil',
      en: 'Uzbek Language & Literature Mastery',
      ru: 'Узбекский язык и литература',
    },
    shortDescription: {
      uz: 'Fonetika, morfologiya, sintaksis qoidalari hamda mumtoz va zamonaviy adabiyot namunalari.',
      en: 'Phonetics, morphology, syntax, and key figures of classical and modern Uzbek literature.',
      ru: 'Фонетика, морфология, синтаксис и произведения классической литературы.',
    },
    description: {
      uz: 'Lotin alifbosiga asoslangan to‘g‘ri yozish qoidalari, gap bo‘laklari va Alisher Navoiy, Abdulla Qodiriy ijodini tizimli o‘rganing.',
      en: 'Comprehensive free course covering Uzbek grammar standards alongside seminal works from Alisher Navoi to Abdulla Qodiriy.',
      ru: 'Полный бесплатный курс по нормам узбекского языка и знаковым произведениям литературы.',
    },
    category: 'uzbek',
    difficulty: 'beginner',
    language: 'uz',
    durationHours: 8,
    lessonCount: 2,
    rating: 4.9,
    enrolledCount: 1630,
    thumbnailUrl: ENGLISH_IMAGE,
    thumbnailTone: 'navy',
    author: 'BoEdu Filologiya Bo‘limi',
    objectives: {
      uz: ['So‘z turkumlari va gap bo‘laklarini bexato ajratish', 'Mumtoz adabiyot janrlarini tahlil qilish'],
      en: ['Identify parts of speech and syntactic roles accurately', 'Recognize classical literary forms and authors'],
      ru: ['Безошибочно определять части речи и члены предложения', 'Знать жанры классической литературы'],
    },
    prerequisites: {
      uz: ['O‘zbek tilida erkin o‘qish ko‘nikmasi'],
      en: ['Fluent Uzbek reading ability'],
      ru: ['Свободное чтение на узбекском языке'],
    },
    createdAtIso: '2026-11-14',
    sections: [
      {
        id: 'sec-uz-1',
        title: { uz: '1-bo‘lim: Tilshunoslik asoslari', en: 'Module 1: Grammar Foundations', ru: 'Модуль 1: Основы грамматики' },
        lessons: [
          {
            id: 'uz-l1',
            title: { uz: 'Fonetika va imlo me’yorlari', en: 'Phonetics & Orthography Rules', ru: 'Фонетика и правила правописания' },
            type: 'text',
            durationMinutes: 15,
            summary: {
              uz: 'Unli va undosh tovushlar tasnifi, urg‘u va bo‘g‘in ko‘chirish.',
              en: 'Classification of vowels and consonants, stress, and spelling standards.',
              ru: 'Классификация гласных и согласных, ударение и нормы правописания.',
            },
            content: {
              uz: 'O‘zbek tilida 6 ta unli tovush va 24 ta undosh tovush mavjud. Qo‘sh unlilar va tutuq belgisi (’) ishlatilishiga alohida e’tibor bering: *ma’no, san’at, ta’lim*.',
              en: 'Uzbek comprises 6 vowel sounds and 24 consonant sounds. Pay attention to the glottal stop sign (’) in words like *ma’no, san’at, ta’lim*.',
              ru: 'В узбекском языке 6 гласных и 24 согласных звука. Обращайте внимание на апостроф в словах *ma’no, san’at, ta’lim*.',
            },
          },
          {
            id: 'uz-l2',
            title: { uz: 'Alisher Navoiy “Xamsa” dostoni', en: 'Alisher Navoi’s Khamsa', ru: '«Хамса» Алишера Навои' },
            type: 'text',
            durationMinutes: 18,
            summary: {
              uz: 'Besh doston tarkibi va g‘oyaviy-badiiy xususiyatlari.',
              en: 'Overview of the five epic poems and their literary legacy.',
              ru: 'Состав пяти поэм и их художественное значение.',
            },
            content: {
              uz: '“Xamsa” (1483–1485) besh dostondan iborat:\n1. Hayrat ul-abror\n2. Farhod va Shirin\n3. Layli va Majnun\n4. Sab’ai sayyor\n5. Saddi Iskandariy',
              en: 'The Khamsa (1483–1485) comprises five interconnected epics: Hayrat ul-abror, Farhod va Shirin, Layli va Majnun, Sab’ai sayyor, and Saddi Iskandariy.',
              ru: '«Хамса» состоит из пяти поэм: Хайрат уль-аброр, Фархад и Ширин, Лейли и Меджнун, Семь планет и Стена Искандера.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'python-dasturlash-asoslari',
    slug: 'python-dasturlash-asoslari',
    title: {
      uz: 'Python dasturlash tili: Noldan amaliyotgacha',
      en: 'Python Programming: From Zero to Practice',
      ru: 'Программирование на Python: с нуля до практики',
    },
    shortDescription: {
      uz: 'O‘zgaruvchilar, shart operatorlari, sikllar, funksiyalar va ma’lumotlar tuzilmalari.',
      en: 'Variables, conditionals, loops, functions, lists, and dictionaries.',
      ru: 'Переменные, условия, циклы, функции, списки и словари.',
    },
    description: {
      uz: 'Dasturlash olamiga ilk qadam qo‘yish uchun eng qulay va amaliy bepul kurs.',
      en: 'The cleanest starting point for learning modern software logic with Python.',
      ru: 'Удобный бесплатный курс для первого шага в разработку на Python.',
    },
    category: 'programming',
    difficulty: 'beginner',
    language: 'uz',
    durationHours: 16,
    lessonCount: 2,
    rating: 4.9,
    enrolledCount: 2150,
    thumbnailUrl: INFORMATICS_IMAGE,
    thumbnailTone: 'navy',
    author: 'BoEdu IT Bo‘limi',
    objectives: {
      uz: ['Toza va o‘qilishi oson Python kodi yozish', 'Sikl va funksiyalardan foydalanib masalalar yechish'],
      en: ['Write readable, structured Python programs', 'Use loops, functions, and collections effectively'],
      ru: ['Писать чистый и понятный код на Python', 'Решать задачи с помощью циклов и функций'],
    },
    prerequisites: {
      uz: ['Kompyuter savodxonligi asoslari'],
      en: ['Basic computer literacy'],
      ru: ['Базовая компьютерная грамотность'],
    },
    createdAtIso: '2026-11-20',
    sections: [
      {
        id: 'sec-py-1',
        title: { uz: '1-bo‘lim: Asosiy sintaksis', en: 'Module 1: Core Syntax', ru: 'Модуль 1: Базовый синтаксис' },
        lessons: [
          {
            id: 'py-l1',
            title: { uz: 'O‘zgaruvchilar va ma’lumot turlari', en: 'Variables & Data Types', ru: 'Переменные и типы данных' },
            type: 'text',
            durationMinutes: 19,
            summary: { uz: 'int, float, str, bool turlari bilan ishlash.', en: 'Working with int, float, str, and bool types.', ru: 'Работа с типами int, float, str и bool.' },
            content: {
              uz: 'Python tilida o‘zgaruvchi turini oldindan e’lon qilish shart emas:\n\n```python\nism = "Aziza"\nyosh = 19\nball = 94.5\nfaol = True\n```',
              en: 'Python infers variable types dynamically:\n\n```python\nname = "Aziza"\nage = 19\nscore = 94.5\nactive = True\n```',
              ru: 'Python определяет типы переменных динамически.',
            },
          },
          {
            id: 'py-l2',
            title: { uz: 'Ro‘yxatlar va for sikli', en: 'Lists & For Loops', ru: 'Списки и цикл for' },
            type: 'exercise',
            durationMinutes: 22,
            summary: { uz: 'Ma’lumotlar to‘plamini qayta ishlash.', en: 'Iterating cleanly over collections.', ru: 'Перебор элементов коллекций.' },
            content: {
              uz: '```python\nsonlar = [2, 4, 6, 8]\nyigindi = sum(sonlar)\nprint(yigindi)  # 20\n```',
              en: '```python\nnumbers = [2, 4, 6, 8]\nprint(sum(numbers))  # 20\n```',
              ru: '```python\nnumbers = [2, 4, 6, 8]\nprint(sum(numbers))  # 20\n```',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'biologiya-genetika-va-hujayra',
    slug: 'biologiya-genetika-va-hujayra',
    title: {
      uz: 'Biologiya: Hujayra va Genetika asoslari',
      en: 'Biology: Cell Structure & Genetics',
      ru: 'Биология: Клетка и основы генетики',
    },
    shortDescription: {
      uz: 'Organoidlar vazifasi, mitoz va meyoz, DNK tuzilishi hamda Mendel qonunlari.',
      en: 'Organelles, mitosis and meiosis, DNA replication, and Mendelian inheritance.',
      ru: 'Органоиды, митоз и мейоз, структура ДНК и законы Менделя.',
    },
    description: {
      uz: 'Tibbiyot va tabiiy fanlar yo‘nalishiga tayyorlanayotganlar uchun aniq, tizimli bepul kurs.',
      en: 'A clear, visually structured biology course for exam candidates and science enthusiasts.',
      ru: 'Чёткий и системный курс по биологии для абитуриентов и интересующихся наукой.',
    },
    category: 'biology',
    difficulty: 'intermediate',
    language: 'uz',
    durationHours: 8,
    lessonCount: 2,
    rating: 4.8,
    enrolledCount: 890,
    thumbnailUrl: SCIENCES_IMAGE,
    thumbnailTone: 'teal',
    author: 'BoEdu Tabiiy Fanlar',
    objectives: {
      uz: ['Mitoxondriya, ribosoma va yadro vazifalarini farqlash', 'Genetika masalalarini yechish'],
      en: ['Identify eukaryotic cell organelles and functions', 'Predict inheritance ratios with Punnett squares'],
      ru: ['Различать функции органоидов клетки', 'Решать задачи на законы Менделя'],
    },
    prerequisites: {
      uz: ['Maktab biologiyasi boshlang‘ich bilimlari'],
      en: ['Introductory school biology'],
      ru: ['Базовые знания школьной биологии'],
    },
    createdAtIso: '2026-11-28',
    sections: [
      {
        id: 'sec-bio-1',
        title: { uz: '1-bo‘lim: Sitologiya', en: 'Module 1: Cell Biology', ru: 'Модуль 1: Цитология' },
        lessons: [
          {
            id: 'bio-l1',
            title: { uz: 'Hujayra organoidlari', en: 'Cellular Organelles', ru: 'Органоиды клетки' },
            type: 'text',
            durationMinutes: 16,
            summary: { uz: 'Energiya ishlab chiqarish va oqsil sintezi markazlari.', en: 'ATP generation and protein synthesis.', ru: 'Синтез АТФ и белков в клетке.' },
            content: {
              uz: 'Mitoxondriya — hujayraning energiya stansiyasi (ATF sintez qiladi). Ribosoma — oqsil sintezi uchun javobgar.',
              en: 'Mitochondria generate cellular ATP via aerobic respiration, while ribosomes synthesize polypeptide chains.',
              ru: 'Митохондрии синтезируют АТФ, а рибосомы отвечают за синтез белков.',
            },
          },
          {
            id: 'bio-l2',
            title: { uz: 'DNK va genetik kod', en: 'DNA & Genetic Code', ru: 'ДНК и генетический код' },
            type: 'text',
            durationMinutes: 18,
            summary: { uz: 'Komplementarlik qoidasi: A–T, G–S.', en: 'Base pairing rules: A–T and G–C.', ru: 'Принцип комплементарности: А–Т, Г–Ц.' },
            content: {
              uz: 'Chargaq qoidasiga ko‘ra DNK molekulasida adenin miqdori timinga, guanin miqdori sitozinga teng bo‘ladi.',
              en: 'Chargaff’s rule states that in double-stranded DNA, the proportion of adenine equals thymine and guanine equals cytosine.',
              ru: 'По правилу Чаргаффа количество аденина равно тимину, а гуанина — цитозину.',
            },
          },
        ],
      },
    ],
  },
];

export const SEED_COURSES: CourseItem[] = [...RAW_SEED_COURSES, ...EXTRA_COURSES].map((course) => {
  const extraSecs = EXTRA_SECTIONS_BY_COURSE[course.id] || [];
  const megaStem = MEGA_STEM_SECTIONS[course.id] || [];
  const megaHum = MEGA_HUM_SECTIONS[course.id] || [];
  const mergedSections = [...course.sections, ...extraSecs, ...megaStem, ...megaHum];
  return enrichCourseLessons({
    ...course,
    sections: mergedSections,
  });
});

export function getAllLessonsFlat(course: CourseItem) {
  return course.sections.flatMap((sec) => sec.lessons.map((lesson) => ({ ...lesson, sectionTitle: sec.title })));
}

export interface CatalogLessonEntry extends LessonItem {
  courseId: string;
  courseSlug: string;
  courseTitle: Record<Language, string>;
  category: string;
  sectionTitle: Record<Language, string>;
  lessonOrder: number;
}

export function getAllLessonsCatalog(courses: CourseItem[] = SEED_COURSES): CatalogLessonEntry[] {
  const out: CatalogLessonEntry[] = [];
  for (const c of courses) {
    let idx = 1;
    for (const sec of c.sections) {
      for (const lesson of sec.lessons) {
        out.push({
          ...lesson,
          courseId: c.id,
          courseSlug: c.slug,
          courseTitle: c.title,
          category: c.category,
          sectionTitle: sec.title,
          lessonOrder: idx++,
        });
      }
    }
  }
  return out;
}
