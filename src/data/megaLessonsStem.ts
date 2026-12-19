import type { CourseSection, LessonItem, LessonType } from '../types/boedu';

interface CompactLessonSpec {
  id: string;
  uzTitle: string;
  enTitle: string;
  ruTitle?: string;
  ru?: string;
  type: LessonType;
  min: number;
  uzSummary: string;
  enSummary: string;
  ruSummary: string;
  formula?: string;
  tableMd?: string;
  codeBlock?: { lang: string; code: string };
  uzKeyPoints: string[];
  uzExample: string;
  uzTip: string;
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

function buildLesson(spec: CompactLessonSpec): LessonItem {
  const partsUz: string[] = [
    `## Asosiy tushuncha`,
    spec.uzSummary,
    spec.formula ? `\n$$${spec.formula}$$\n` : '',
    spec.tableMd ? `\n${spec.tableMd}\n` : '',
    spec.codeBlock ? `\n\`\`\`${spec.codeBlock.lang}\n${spec.codeBlock.code}\n\`\`\`\n` : '',
    `## Muhim qoidalar`,
    spec.uzKeyPoints.map((p) => `- ${p}`).join('\n'),
    `## Yechilgan misol`,
    spec.uzExample,
    `> **Eslatma:** ${spec.uzTip}`,
  ];

  const partsEn: string[] = [
    `## Key Concept`,
    spec.enSummary,
    spec.formula ? `\n$$${spec.formula}$$\n` : '',
    spec.tableMd ? `\n${spec.tableMd}\n` : '',
    spec.codeBlock ? `\n\`\`\`${spec.codeBlock.lang}\n${spec.codeBlock.code}\n\`\`\`\n` : '',
    `## Highlights`,
    spec.uzKeyPoints.map((p) => `- ${p}`).join('\n'),
    `## Worked Example`,
    spec.uzExample,
    `> **Tip:** ${spec.uzTip}`,
  ];

  const partsRu: string[] = [
    `## Основная идея`,
    spec.ruSummary,
    spec.formula ? `\n$$${spec.formula}$$\n` : '',
    spec.tableMd ? `\n${spec.tableMd}\n` : '',
    spec.codeBlock ? `\n\`\`\`${spec.codeBlock.lang}\n${spec.codeBlock.code}\n\`\`\`\n` : '',
    `## Ключевые правила`,
    spec.uzKeyPoints.map((p) => `- ${p}`).join('\n'),
    `## Пример разбора`,
    spec.uzExample,
    `> **Совет:** ${spec.uzTip}`,
  ];

  return {
    id: spec.id,
    title: { uz: spec.uzTitle, en: spec.enTitle, ru: spec.ruTitle || spec.ru || spec.enTitle },
    type: spec.type,
    durationMinutes: spec.min,
    summary: { uz: spec.uzSummary, en: spec.enSummary, ru: spec.ruSummary },
    content: {
      uz: partsUz.filter(Boolean).join('\n\n'),
      en: partsEn.filter(Boolean).join('\n\n'),
      ru: partsRu.filter(Boolean).join('\n\n'),
    },
    exercisePrompt: spec.quiz,
  };
}

function makeSec(
  id: string,
  uz: string,
  en: string,
  ru: string,
  specs: CompactLessonSpec[]
): CourseSection {
  return {
    id,
    title: { uz, en, ru },
    lessons: specs.map(buildLesson),
  };
}

const MATH_MEGA: CompactLessonSpec[] = [
  {
    id: 'm-ex-1', uzTitle: 'Natural, butun va ratsional sonlar', enTitle: 'Natural, Integer & Rational Numbers', ru: 'Натуральные, целые и рациональные числа',
    type: 'text', min: 14,
    uzSummary: 'Son to‘plamlari orasidagi bog‘liqlik va kasrlarni qisqartirish qoidalari.',
    enSummary: 'Understanding number sets and simplifying fractions.',
    ruSummary: 'Связь числовых множеств и сокращение дробей.',
    formula: '\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}',
    tableMd: '| To‘plam | Belgi | Misollar |\n|---|---|---|\n| Natural | $\\mathbb{N}$ | $1, 2, 3, \\dots$ |\n| Butun | $\\mathbb{Z}$ | $-2, -1, 0, 1, 2$ |\n| Ratsional | $\\mathbb{Q}$ | $\\frac{1}{2}, -0.75, 4$ |',
    uzKeyPoints: ['Har bir natural son butun sondir.', 'Har bir ratsional son $\\frac{p}{q}$ ($q \\neq 0$) ko‘rinishida yoziladi.', 'Irratsional sonlar ($\\sqrt{2}, \\pi$) davriy bo‘lmagan cheksiz o‘nli kasrlardir.'],
    uzExample: '$\\frac{18}{24}$ kasrini qisqartiring: $\\text{EKUB}(18, 24) = 6$, demak $\\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$.',
    uzTip: 'Nolga bo‘lish matematikada aniqlanmagan.',
    quiz: { question: 'Qaysi son **irratsional** son hisoblanadi?', options: ['$\\sqrt{2}$', '$0.25$', '$-7$', '$\\frac{3}{5}$'], correctIndex: 0, explanation: '$\\sqrt{2} \\approx 1.4142135\\dots$ kasr ko‘rinishida yozilmaydi.' },
  },
  {
    id: 'm-ex-2', uzTitle: 'EKUB va EKUK ni tez topish usullari', enTitle: 'Fast GCD & LCM Techniques', ru: 'Быстрый поиск НОД и НОК',
    type: 'exercise', min: 16,
    uzSummary: 'Sonlarni tub ko‘paytuvchilarga ajratib EKUB va EKUK hisoblash.',
    enSummary: 'Prime factorization for GCD and LCM.',
    ruSummary: 'Разложение на простые множители для НОД и НОК.',
    formula: '\\text{EKUB}(a, b) \\cdot \\text{EKUK}(a, b) = a \\cdot b',
    uzKeyPoints: ['**EKUB** — umumiy tub ko‘paytuvchilarning eng kichik darajalari ko‘paytmasi.', '**EKUK** — barcha tub ko‘paytuvchilarning eng katta darajalari ko‘paytmasi.', 'O‘zaro tub sonlar uchun $\\text{EKUB}(a, b) = 1$.'],
    uzExample: '$12 = 2^2 \\cdot 3$ va $18 = 2 \\cdot 3^2$. $\\text{EKUB} = 2 \\cdot 3 = 6$, $\\text{EKUK} = 2^2 \\cdot 3^2 = 36$.',
    uzTip: 'Tekshirish: $6 \\cdot 36 = 216$ va $12 \\cdot 18 = 216$.',
    quiz: { question: '$\\text{EKUB}(24, 36)$ nechaga teng?', options: ['12', '6', '18', '72'], correctIndex: 0, explanation: '$24 = 2^3\\cdot 3$, $36 = 2^2\\cdot 3^2 \\implies 2^2\\cdot 3 = 12$.' },
  },
  {
    id: 'm-ex-3', uzTitle: 'Darajalar va ildizlar xossalari', enTitle: 'Exponent & Radical Laws', ru: 'Свойства степеней и корней',
    type: 'text', min: 17,
    uzSummary: 'Algebraik ifodalarni soddalashtirish uchun eng ko‘p ishlatiladigan daraja qoidalari.',
    enSummary: 'Core rules for manipulating powers and roots.',
    ruSummary: 'Основные формулы работы со степенями и корнями.',
    formula: 'a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}',
    uzKeyPoints: ['Ixtiyoriy $a \\neq 0$ uchun $a^0 = 1$.', 'Manfiy daraja: $a^{-n} = \\frac{1}{a^n}$.', 'Kasr daraja: $a^{m/n} = \\sqrt[n]{a^m}$.'],
    uzExample: '$\\frac{2^7 \\cdot 2^3}{2^6} = 2^{7+3-6} = 2^4 = 16$.',
    uzTip: 'Asoslar bir xil bo‘lgandagina darajalarni qo‘shish yoki ayirish mumkin.',
    quiz: { question: '$\\frac{3^8}{3^5}$ ifodaning qiymatini toping.', options: ['27', '9', '81', '3'], correctIndex: 0, explanation: '$3^{8-5} = 3^3 = 27$.' },
  },
  {
    id: 'm-ex-4', uzTitle: 'Qisqa ko‘paytirish formulalari', enTitle: 'Special Algebraic Identities', ru: 'Формулы сокращённого умножения',
    type: 'text', min: 18,
    uzSummary: 'Kvadratlar ayirmasi, yig‘indi va ayirmaning kvadrati hamda kubi.',
    enSummary: 'Factoring polynomials quickly with algebraic identities.',
    ruSummary: 'Разность квадратов, квадрат и куб суммы.',
    formula: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2, \\qquad a^2 - b^2 = (a - b)(a + b)',
    tableMd: '| Formula | Yoyilma |\n|---|---|\n| $(a+b)^2$ | $a^2 + 2ab + b^2$ |\n| $(a-b)^2$ | $a^2 - 2ab + b^2$ |\n| $a^2-b^2$ | $(a-b)(a+b)$ |\n| $a^3+b^3$ | $(a+b)(a^2-ab+b^2)$ |',
    uzKeyPoints: ['Sonlarni tez hisoblashda formulalar katta yordam beradi.', 'Kasrlarni qisqartirishda avval ko‘paytuvchilarga ajrating.'],
    uzExample: '$99^2 = (100 - 1)^2 = 10000 - 200 + 1 = 9801$.',
    uzTip: '$(a+b)^2 \\neq a^2 + b^2$ — o‘rtadagi $2ab$ hadni unutmang!',
    quiz: { question: '$53^2 - 47^2$ qiymatini hisoblang.', options: ['600', '360', '500', '400'], correctIndex: 0, explanation: '$(53-47)(53+47) = 6 \\cdot 100 = 600$.' },
  },
  {
    id: 'm-ex-5', uzTitle: 'Chiziqli tenglamalar sistemasi', enTitle: 'Systems of Linear Equations', ru: 'Системы линейных уравнений',
    type: 'exercise', min: 19,
    uzSummary: 'Qo‘shish va o‘rniga qo‘yish usullari orqali ikki noma’lumli sistemani yechish.',
    enSummary: 'Solving 2×2 systems by elimination and substitution.',
    ruSummary: 'Методы сложения и подстановки для систем 2×2.',
    formula: '\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases} \\implies x = 7,\\ y = 3',
    uzKeyPoints: ['Qo‘shish usulida bir noma’lumli hadlar o‘zaro yo‘qotiladi.', 'O‘rniga qo‘yish usulida bitta o‘zgaruvchi ikkinchisi orqali ifodalanadi.'],
    uzExample: 'Yuqoridagi ikki tenglamani qo‘shsak: $2x = 14 \\implies x = 7$, undan $y = 3$.',
    uzTip: 'Topilgan javobni doim ikkala tenglamaga qo‘yib tekshiring.',
    quiz: { question: '$x + y = 12$ va $x - y = 2$ bo‘lsa, $x$ nechaga teng?', options: ['7', '5', '6', '8'], correctIndex: 0, explanation: '$2x = 14 \\implies x = 7$.' },
  },
  {
    id: 'm-ex-6', uzTitle: 'Diskriminant va kvadrat tenglama ildizlari', enTitle: 'Discriminant & Quadratic Roots', ru: 'Дискриминант и корни квадратного уравнения',
    type: 'text', min: 16,
    uzSummary: '$ax^2 + bx + c = 0$ tenglamaning nechta haqiqiy ildizi borligini aniqlash.',
    enSummary: 'Using $D = b^2 - 4ac$ to count and compute roots.',
    ruSummary: 'Анализ числа корней по знаку дискриминанта.',
    formula: 'D = b^2 - 4ac, \\qquad x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}',
    tableMd: '| Diskriminant | Ildizlar soni |\n|---|---|\n| $D > 0$ | 2 ta turli haqiqiy ildiz |\n| $D = 0$ | 1 ta qo‘sh (teng) ildiz |\n| $D < 0$ | Haqiqiy ildiz yo‘q |',
    uzKeyPoints: ['$a$ nolga teng bo‘lmasligi shart.', '$a = 1$ bo‘lsa Viyet teoremasini qo‘llash tezroq.'],
    uzExample: '$x^2 - 6x + 9 = 0$: $D = 36 - 36 = 0 \\implies x = 3$.',
    uzTip: 'Agar $b = 2k$ juft bo‘lsa, $D_1 = k^2 - ac$ qisqa formulasi ishlatiladi.',
  },
  {
    id: 'm-ex-7', uzTitle: 'Funksiyaning aniqlanish va qiymatlar sohasi', enTitle: 'Domain & Range of Functions', ru: 'Область определения и значений функции',
    type: 'text', min: 18,
    uzSummary: 'Kasr, juft ildiz va logarifmik funksiyalar uchun $D(f)$ ni topish.',
    enSummary: 'Finding valid inputs for rational, radical, and log functions.',
    ruSummary: 'Ограничения для дробей, корней и логарифмов.',
    formula: '\\sqrt{f(x)} \\implies f(x) \\ge 0, \\qquad \\frac{1}{g(x)} \\implies g(x) \\neq 0',
    uzKeyPoints: ['Maxraj nolga teng bo‘la olmaydi.', 'Juft darajali ildiz ostidagi ifoda manfiy bo‘la olmaydi.', 'Logarifm ostidagi ifoda qat’iy musbat bo‘lishi shart.'],
    uzExample: '$y = \\sqrt{x - 4}$ uchun $x - 4 \\ge 0 \\implies D(y) = [4; +\\infty)$.',
    uzTip: 'Bir nechta cheklov bo‘lsa, ularning **kesishmasini** oling.',
  },
  {
    id: 'm-ex-8', uzTitle: 'Chiziqli va kvadratik funksiyalar grafigi', enTitle: 'Graphs of Linear & Quadratic Functions', ru: 'Графики линейной и квадратичной функций',
    type: 'text', min: 20,
    uzSummary: 'Parabola uchi, simmetriya o‘qi va to‘g‘ri chiziq burchak koeffitsiyenti.',
    enSummary: 'Slope-intercept lines and parabola vertex coordinates.',
    ruSummary: 'Угловой коэффициент прямой и вершина параболы.',
    formula: 'x_0 = -\\frac{b}{2a}, \\qquad y_0 = f(x_0)',
    uzKeyPoints: ['$y = kx + b$ da $k$ qiyalik, $b$ esa $OY$ o‘qi bilan kesishish nuqtasi.', '$a > 0$ bo‘lsa parabola shoxlari yuqoriga, $a < 0$ bo‘lsa pastga qaraydi.'],
    uzExample: '$y = x^2 - 4x + 3$ uchun $x_0 = 2, y_0 = -1$.',
    uzTip: 'Parallel to‘g‘ri chiziqlarning $k$ koeffitsiyentlari teng.',
  },
  {
    id: 'm-ex-9', uzTitle: 'Ko‘rsatkichli tenglamalar', enTitle: 'Exponential Equations', ru: 'Показательные уравнения',
    type: 'exercise', min: 17,
    uzSummary: 'Bir xil asosga keltirish va belgilash kiritish usuli.',
    enSummary: 'Rewriting terms to the same base and substitution.',
    ruSummary: 'Приведение к общему основанию и замена переменной.',
    formula: 'a^{f(x)} = a^{g(x)} \\iff f(x) = g(x) \\quad (a > 0, a \\neq 1)',
    uzKeyPoints: ['$4 = 2^2, 8 = 2^3, 9 = 3^2, 27 = 3^3$ almashtirishlarini yodda tuting.', '$a^x > 0$ har qanday haqiqiy $x$ uchun.'],
    uzExample: '$2^{x+1} = 16 \\implies 2^{x+1} = 2^4 \\implies x = 3$.',
    uzTip: 'Manfiy songa teng $2^x = -4$ tenglamaning yechimi yo‘q.',
    quiz: { question: '$3^{x-1} = 27$ tenglamani yeching.', options: ['4', '3', '2', '5'], correctIndex: 0, explanation: '$27 = 3^3 \\implies x - 1 = 3 \\implies x = 4$.' },
  },
  {
    id: 'm-ex-10', uzTitle: 'Logarifm xossalari va asosni almashtirish', enTitle: 'Logarithm Properties & Change of Base', ru: 'Свойства логарифмов и переход к новому основанию',
    type: 'text', min: 19,
    uzSummary: 'Ko‘paytma, bo‘linma va daraja logarifmi qoidalari.',
    enSummary: 'Product, quotient, power, and base-change rules.',
    ruSummary: 'Логарифм произведения, частного и степени.',
    formula: '\\log_a(bc) = \\log_a b + \\log_a c, \\qquad \\log_a b = \\frac{\\ln b}{\\ln a}',
    uzKeyPoints: ['$\\log_a 1 = 0$ va $\\log_a a = 1$.', '$\\log_a(b^k) = k \\cdot \\log_a b$.', 'Asos darajasi oldinga teskari ko‘rinishda chiqadi: $\\log_{a^n} b = \\frac{1}{n}\\log_a b$.'],
    uzExample: '$\\log_2 16 + \\log_2 4 = 4 + 2 = 6 = \\log_2(64)$.',
    uzTip: 'Har doim $a > 0, a \\neq 1, b > 0$ shartlarini tekshiring.',
  },
  {
    id: 'm-ex-11', uzTitle: 'Hosila olish jadvali va qoidalari', enTitle: 'Derivative Rules & Table', ru: 'Таблица и правила дифференцирования',
    type: 'text', min: 21,
    uzSummary: 'Yig‘indi, ko‘paytma, bo‘linma va murakkab funksiya hosilasi.',
    enSummary: 'Power, product, quotient, and chain rules.',
    ruSummary: 'Производная суммы, произведения, частного и сложной функции.',
    formula: '(uv)\' = u\'v + uv\', \\qquad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
    tableMd: '| Funksiya | Hosila |\n|---|---|\n| $c$ | $0$ |\n| $x^n$ | $nx^{n-1}$ |\n| $e^x$ | $e^x$ |\n| $\\ln x$ | $1/x$ |\n| $\\sin x$ | $\\cos x$ |\n| $\\cos x$ | $-\\sin x$ |',
    uzKeyPoints: ['Hosila — funksiyaning o‘zgarish tezligi.', 'Murakkab funksiya uchun zanjir qoidasi: $[f(g(x))]\' = f\'(g(x)) \\cdot g\'(x)$.'],
    uzExample: '$(x^3 - 5x + 2)\' = 3x^2 - 5$.',
    uzTip: 'Doimiy sonning hosilasi doim $0$ ga teng.',
  },
  {
    id: 'm-ex-12', uzTitle: 'Funksiyaning ekstremum va o‘sish oraliqlari', enTitle: 'Extrema & Monotonicity', ru: 'Экстремумы и монотонность функции',
    type: 'exercise', min: 20,
    uzSummary: 'Hosila ishorasi yordamida maksimum va minimum nuqtalarni topish.',
    enSummary: 'Using the first derivative test for local extrema.',
    ruSummary: 'Поиск точек максимума и минимума через производную.',
    formula: 'f\'(x) > 0 \\implies f \\text{ o‘sadi}, \\qquad f\'(x) < 0 \\implies f \\text{ kamayadi}',
    uzKeyPoints: ['Statsionar nuqtalarda $f\'(x) = 0$.', 'Ishora $+$ dan $-$ ga o‘tsa — maksimum; $-$ dan $+$ ga o‘tsa — minimum.'],
    uzExample: '$f(x) = x^2 - 6x$: $f\'(x) = 2x - 6 = 0 \\implies x = 3$ minimum nuqta.',
    uzTip: 'Boshlang‘ich tekshiruv uchun ishora jadvali chizing.',
  },
  {
    id: 'm-ex-13', uzTitle: 'Kombinatorika: joylashtirish, o‘rin almashtirish, guruhlash', enTitle: 'Combinatorics: P, C & Factorials', ru: 'Комбинаторика: перестановки и сочетания',
    type: 'text', min: 18,
    uzSummary: 'Tartib muhim yoki muhim emasligini farqlab kombinatorika masalalarini yechish.',
    enSummary: 'Distinguishing permutations from combinations.',
    ruSummary: 'Разница между размещениями и сочетаниями.',
    formula: 'P_n = n!, \\qquad A_n^k = \\frac{n!}{(n-k)!}, \\qquad C_n^k = \\frac{n!}{k!(n-k)!}',
    uzKeyPoints: ['Tartib muhim bo‘lsa — **joylashtirish ($A_n^k$)**.', 'Tartib muhim bo‘lmasa — **guruhlash ($C_n^k$)**.', '$0! = 1$ qabul qilingan.'],
    uzExample: '5 ta talabadan 2 ta navbatchi tanlash: $C_5^2 = \\frac{5 \\cdot 4}{2} = 10$ usul.',
    uzTip: 'Jamoa tanlashda tartib ahamiyatsiz.',
    quiz: { question: '$C_6^2$ qiymati nechaga teng?', options: ['15', '30', '12', '18'], correctIndex: 0, explanation: '$\\frac{6 \\cdot 5}{2} = 15$.' },
  },
  {
    id: 'm-ex-14', uzTitle: 'Ehtimollar nazariyasi asoslari', enTitle: 'Fundamentals of Probability', ru: 'Основы теории вероятностей',
    type: 'text', min: 16,
    uzSummary: 'Klassik ehtimollik formulasi va mustaqil hodisalar.',
    enSummary: 'Classical probability and independent events.',
    ruSummary: 'Классическое определение вероятности.',
    formula: 'P(A) = \\frac{m}{n}, \\qquad 0 \\le P(A) \\le 1',
    uzKeyPoints: ['Qarama-qarshi hodisa: $P(\\bar{A}) = 1 - P(A)$.', 'Mustaqil hodisalar kesishmasi: $P(A \\cap B) = P(A) \\cdot P(B)$.'],
    uzExample: 'Tangani 2 marta tashlaganda ikki marta gerb tushishi: $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$.',
    uzTip: 'Ehtimollik hech qachon 1 dan katta yoki manfiy bo‘lmaydi.',
  },
  {
    id: 'm-ex-15', uzTitle: 'Vektorlar va skalyar ko‘paytma', enTitle: 'Vectors & Dot Product', ru: 'Векторы и скалярное произведение',
    type: 'text', min: 19,
    uzSummary: 'Vektor uzunligi, qo‘shish va perpendikulyarlik sharti.',
    enSummary: 'Magnitude, components, and orthogonality.',
    ruSummary: 'Длина вектора и условие перпендикулярности.',
    formula: '|\\vec{a}| = \\sqrt{x^2 + y^2}, \\qquad \\vec{a} \\cdot \\vec{b} = x_1x_2 + y_1y_2',
    uzKeyPoints: ['Ikki vektor perpendikulyar bo‘lsa, ularning skalyar ko‘paytmasi $0$ ga teng.', 'Vektorlar koordinatma-koordinat qo‘shiladi.'],
    uzExample: '$\\vec{a}=(3,4)$ vektorining uzunligi $\\sqrt{9+16} = 5$.',
    uzTip: 'Skalyar ko‘paytma — vektor emas, oddiy **son**.',
  },
  {
    id: 'm-ex-16', uzTitle: 'Matritsalar va determinant (2×2)', enTitle: 'Matrices & 2×2 Determinants', ru: 'Матрицы и определитель 2×2',
    type: 'text', min: 17,
    uzSummary: 'Matritsalarni qo‘shish, ko‘paytirish va determinant hisoblash.',
    enSummary: 'Basic matrix arithmetic and determinants.',
    ruSummary: 'Операции над матрицами и вычисление определителя.',
    formula: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
    uzKeyPoints: ['Determinant $0$ dan farqli bo‘lsa, matritsaning teskarisi mavjud.', 'Matritsa ko‘paytirish kommutativ emas: $AB \\neq BA$.'],
    uzExample: '$\\det\\begin{pmatrix} 5 & 2 \\\\ 3 & 4 \\end{pmatrix} = 20 - 6 = 14$.',
    uzTip: 'Birlik matritsa $I$ bilan ko‘paytirish matritsani o‘zgartirmaydi.',
  },
  {
    id: 'm-ex-17', uzTitle: 'Kompleks sonlar asoslari', enTitle: 'Introduction to Complex Numbers', ru: 'Введение в комплексные числа',
    type: 'text', min: 18,
    uzSummary: 'Mavhum birlik $i$, qo‘shma kompleks son va modul.',
    enSummary: 'Imaginary unit $i$, conjugates, and arithmetic.',
    ruSummary: 'Мнимая единица $i$, сопряжённые числа и модуль.',
    formula: 'i^2 = -1, \\qquad z = a + bi, \\qquad |z| = \\sqrt{a^2 + b^2}',
    uzKeyPoints: ['$i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1$.', 'Qo‘shma son: $\\bar{z} = a - bi$ va $z \\cdot \\bar{z} = a^2 + b^2$.'],
    uzExample: '$(2 + 3i)(2 - 3i) = 4 + 9 = 13$.',
    uzTip: 'Kasr maxrajidagi $i$ dan qutulish uchun qo‘shmasiga ko‘paytiring.',
  },
  {
    id: 'm-ex-18', uzTitle: 'Boshlang‘ich funksiya va noaniq integral', enTitle: 'Antiderivatives & Indefinite Integrals', ru: 'Первообразная и неопределённый интеграл',
    type: 'exercise', min: 19,
    uzSummary: 'Integrallash jadvali va $+C$ o‘zgarmas hadining ma’nosi.',
    enSummary: 'Reverse differentiation and integration constants.',
    ruSummary: 'Правила нахождения первообразной.',
    formula: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)',
    uzKeyPoints: ['$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.', '$\\int e^x\\,dx = e^x + C$.', 'Tekshirish uchun javobdan hosila oling.'],
    uzExample: '$\\int (3x^2 + 4x)\\,dx = x^3 + 2x^2 + C$.',
    uzTip: 'Noaniq integralda $+C$ ni yozishni unutmang!',
  },
  {
    id: 'm-ex-19', uzTitle: 'Statistika: o‘rtacha, mediana va moda', enTitle: 'Statistics: Mean, Median & Mode', ru: 'Статистика: среднее, медиана и мода',
    type: 'text', min: 15,
    uzSummary: 'Ma’lumotlar to‘plamini tahlil qilishning uch asosiy ko‘rsatkichi.',
    enSummary: 'Measures of central tendency for datasets.',
    ruSummary: 'Меры центральной тенденции выборки.',
    formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
    uzKeyPoints: ['**O‘rtacha** — barcha qiymatlar yig‘indisining soniga nisbati.', '**Mediana** — saralangan qatorning o‘rtasidagi qiymat.', '**Moda** — eng ko‘p takrorlangan qiymat.'],
    uzExample: '$[2, 3, 3, 5, 7]$ uchun: o‘rtacha $= 4$, mediana $= 3$, moda $= 3$.',
    uzTip: 'Medianani topishdan oldin sonlarni **tartiblab** oling.',
  },
  {
    id: 'm-ex-20', uzTitle: 'Foizli masalalar va murakkab foiz', enTitle: 'Percentage Change & Compound Interest', ru: 'Проценты и сложный процент',
    type: 'exercise', min: 17,
    uzSummary: 'Chegirma, o‘sish foizi va bank jamg‘armalari formulasi.',
    enSummary: 'Real-world growth rates and compound interest.',
    ruSummary: 'Скидки, прирост и формула сложного процента.',
    formula: 'A = P\\left(1 + \\frac{r}{100}\\right)^n',
    uzKeyPoints: ['$20\\%$ ga oshirib so‘ng $20\\%$ ga kamaytirsa, son **4% ga kamayadi**.', 'Proportsiya usuli ko‘p masalalarni 2 qatorda yechadi.'],
    uzExample: '100 so‘m yillik 10% murakkab foizda 2 yilda: $100 \\cdot (1.1)^2 = 121$ so‘m.',
    uzTip: 'O‘zgarish har doim **dastlabki qiymatga** nisbatan hisoblanadi.',
  },
];

const GEO_MEGA: CompactLessonSpec[] = [
  { id: 'g-ex-1', uzTitle: 'Burchaklar va parallel to‘g‘ri chiziqlar', enTitle: 'Angles & Parallel Lines', ru: 'Углы и параллельные прямые', type: 'text', min: 14, uzSummary: 'Qo‘shni, vertikal, ichki almashinuvchi va mos burchaklar.', enSummary: 'Vertical, supplementary, and transversal angles.', ruSummary: 'Смежные, вертикальные и накрест лежащие углы.', formula: '\\alpha + \\beta = 180^\\circ', uzKeyPoints: ['Vertikal burchaklar o‘zaro teng.', 'Qo‘shni burchaklar yig‘indisi $180^\\circ$.', 'Parallel chiziqlarni kesuvchi chiziq teng mos burchaklar hosil qiladi.'], uzExample: 'Agar bitta burchak $65^\\circ$ bo‘lsa, unga qo‘shni burchak $180^\\circ - 65^\\circ = 115^\\circ$.', uzTip: 'Chizmadagi Z-shakl ichki almashinuvchi teng burchaklarni ko‘rsatadi.' },
  { id: 'g-ex-2', uzTitle: 'Uchburchak turlari va o‘xshashligi', enTitle: 'Triangle Types & Similarity', ru: 'Виды и подобие треугольников', type: 'text', min: 18, uzSummary: 'Teng yonli, teng tomonli uchburchaklar va o‘xshashlik alomatlari.', enSummary: 'Isosceles, equilateral, and AA/SAS/SSS similarity.', ruSummary: 'Равнобедренные треугольники и признаки подобия.', formula: '\\frac{S_1}{S_2} = k^2', uzKeyPoints: ['O‘xshash uchburchaklar perimetrlari nisbati $k$, yuzalari nisbati $k^2$.', 'Teng tomonli uchburchakda barcha burchaklar $60^\\circ$.'], uzExample: 'Tomonlari $2$ marta katta uchburchak yuzi $4$ marta katta bo‘ladi.', uzTip: 'O‘xshashlikda mos burchaklar qarshisidagi tomonlarni nisbatlang.' },
  { id: 'g-ex-3', uzTitle: 'Uchburchak medianasi, bissektrisasi va balandligi', enTitle: 'Medians, Angle Bisectors & Altitudes', ru: 'Медиана, биссектриса и высота', type: 'text', min: 17, uzSummary: 'Uchburchakning muhim chiziqlari va ularning kesishish nuqtalari.', enSummary: 'Centroid, incenter, and orthocenter properties.', ruSummary: 'Точка пересечения медиан, биссектрис и высот.', formula: 'm_1 : m_2 = 2 : 1', uzKeyPoints: ['Medianalar bir nuqtada kesishib, uchidan $2:1$ nisbatda bo‘linadi.', 'Bissektrisalar kesishish nuqtasi ichki chizilgan aylana markazi.'], uzExample: 'Mediana uzunligi $12$ bo‘lsa, u $8$ va $4$ qismlarga bo‘linadi.', uzTip: 'Mediana uchburchakni teng yuzali 2 qismga bo‘ladi.' },
  { id: 'g-ex-4', uzTitle: 'To‘rtburchaklar: parallelogramm, romb va trapesiya', enTitle: 'Quadrilaterals & Area Formulas', ru: 'Четырёхугольники и их площади', type: 'exercise', min: 19, uzSummary: 'Paralellogramm, romb, to‘g‘ri to‘rtburchak va trapesiya yuzasi.', enSummary: 'Area formulas for key quadrilaterals.', ruSummary: 'Формулы площадей параллелограмма, ромба и трапеции.', formula: 'S_{\\text{trapesiya}} = \\frac{a + b}{2} \\cdot h, \\qquad S_{\\text{romb}} = \\frac{d_1 d_2}{2}', uzKeyPoints: ['Romb diagonallari o‘zaro perpendikulyar va burchaklarni teng bo‘ladi.', 'Trapesiya o‘rta chizig‘i $m = \\frac{a+b}{2}$.'], uzExample: 'Asoslari $6$ va $10$, balandligi $5$ bo‘lgan trapesiya yuzi: $\\frac{6+10}{2}\\cdot 5 = 40$.', uzTip: 'Kvadrat ham romb, ham to‘g‘ri to‘rtburchakdir.' },
  { id: 'g-ex-5', uzTitle: 'Uchburchak yuzasi: barcha 5 asosiy formula', enTitle: '5 Essential Triangle Area Formulas', ru: '5 главных формул площади треугольника', type: 'text', min: 16, uzSummary: 'Balandlik, sinus, Geron, ichki va tashqi aylana radiusi orqali.', enSummary: 'Base-height, sine, Heron, inradius, and circumradius.', ruSummary: 'Через высоту, синус, Герона и радиусы.', formula: 'S = \\frac{1}{2}ah = \\frac{1}{2}ab\\sin C = \\sqrt{p(p-a)(p-b)(p-c)}', uzKeyPoints: ['$S = pr$ ($r$ — ichki aylana radiusi).', '$S = \\frac{abc}{4R}$ ($R$ — tashqi aylana radiusi).'], uzExample: 'Katetlari $5$ va $12$ bo‘lsa, $S = \\frac{5 \\cdot 12}{2} = 30$.', uzTip: 'Masalada qaysi ma’lumot berilganiga qarab eng qisqa formulani tanlang.' },
  { id: 'g-ex-6', uzTitle: 'Aylanaga urinma va kesuvchi xossalari', enTitle: 'Tangents & Secants of Circles', ru: 'Касательные и секущие окружности', type: 'text', min: 17, uzSummary: 'Urinish nuqtasidagi to‘g‘ri burchak va vatar bo‘laklari ko‘paytmasi.', enSummary: 'Perpendicular tangents and intersecting chords.', ruSummary: 'Свойства касательных и пересекающихся хорд.', formula: 'AB^2 = AC \\cdot AD', uzKeyPoints: ['Urinma urinish nuqtasiga o‘tkazilgan radiusga perpendikulyar.', 'Tashqi nuqtadan o‘tkazilgan ikki urinma kesmalari teng.'], uzExample: 'Kesishuvchi vatarlarda $AE \\cdot EB = CE \\cdot ED$.', uzTip: 'Diametrga tiralgan ichki burchak har doim $90^\\circ$.' },
  { id: 'g-ex-7', uzTitle: 'Ko‘pburchaklar va ichki burchaklar yig‘indisi', enTitle: 'Polygons & Angle Sums', ru: 'Многоугольники и сумма углов', type: 'text', min: 14, uzSummary: '$n$-burchak ichki va tashqi burchaklari hamda diagonallar soni.', enSummary: 'Interior/exterior sums and diagonal count.', ruSummary: 'Сумма углов и число диагоналей n-угольника.', formula: '\\Sigma = 180^\\circ(n - 2), \\qquad d = \\frac{n(n-3)}{2}', uzKeyPoints: ['Ixtiyoriy qavariq ko‘pburchak tashqi burchaklari yig‘indisi $360^\\circ$.', 'Muntazam 6-burchakning ichki burchagi $120^\\circ$.'], uzExample: '5-burchak ichki burchaklar yig‘indisi $180^\\circ(5-2) = 540^\\circ$.', uzTip: 'Muntazam $n$-burchakda tashqi burchak $\\frac{360^\\circ}{n}$.' },
  { id: 'g-ex-8', uzTitle: 'Koordinatalar tekisligi va masofa formulasi', enTitle: 'Coordinate Geometry & Distance', ru: 'Координаты и расстояние между точками', type: 'exercise', min: 16, uzSummary: 'Ikki nuqta orasidagi masofa, o‘rta nuqta va aylana tenglamasi.', enSummary: 'Distance formula, midpoints, and circle equations.', ruSummary: 'Формула расстояния и уравнение окружности.', formula: 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}', uzKeyPoints: ['O‘rta nuqta: $M\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$.', 'Aylana tenglamasi: $(x-a)^2 + (y-b)^2 = R^2$.'], uzExample: '$(0,0)$ va $(6,8)$ orasidagi masofa $\\sqrt{36+64} = 10$.', uzTip: 'Masofa doim nomanfiy son.' },
  { id: 'g-ex-9', uzTitle: 'Radian va gradus o‘lchovi', enTitle: 'Radians & Degrees Conversion', ru: 'Радианы и градусы', type: 'text', min: 13, uzSummary: 'Burchaklarni gradusdan radianga va aksincha o‘tkazish.', enSummary: 'Converting seamlessly between radians and degrees.', ruSummary: 'Перевод углов между градусами и радианами.', formula: '\\pi\\ \\text{rad} = 180^\\circ, \\qquad l = R\\alpha', uzKeyPoints: ['$30^\\circ = \\frac{\\pi}{6}$, $45^\\circ = \\frac{\\pi}{4}$, $60^\\circ = \\frac{\\pi}{3}$, $90^\\circ = \\frac{\\pi}{2}$.'], uzExample: '$120^\\circ = 120 \\cdot \\frac{\\pi}{180} = \\frac{2\\pi}{3}$.', uzTip: 'Yoy uzunligi formulasida $\\alpha$ radianda bo‘lishi shart.' },
  { id: 'g-ex-10', uzTitle: 'Qo‘shish formulalari (sin, cos)', enTitle: 'Angle Sum & Difference Identities', ru: 'Формулы сложения синуса и косинуса', type: 'text', min: 18, uzSummary: '$\\sin(\\alpha \\pm \\beta)$ va $\\cos(\\alpha \\pm \\beta)$ formulalari.', enSummary: 'Exact values for non-standard angles.', ruSummary: 'Вычисление $\\sin(\\alpha \\pm \\beta)$ и $\\cos(\\alpha \\pm \\beta)$.', formula: '\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta', uzKeyPoints: ['$\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$.', '$\\alpha = \\beta$ qo‘ysak ikkilangan burchak formulalari chiqadi.'], uzExample: '$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$.', uzTip: 'Kosinusda ishora almashishini eslab qoling.' },
  { id: 'g-ex-11', uzTitle: 'Ikkilangan burchak formulalari', enTitle: 'Double-Angle Identities', ru: 'Формулы двойного угла', type: 'text', min: 16, uzSummary: '$\\sin 2\\alpha$ va $\\cos 2\\alpha$ ifodalarini soddalashtirish.', enSummary: 'Solving trig equations with double-angle identities.', ruSummary: 'Упрощение выражений с двойным углом.', formula: '\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha, \\qquad \\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha', uzKeyPoints: ['$\\cos 2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha$.'], uzExample: '$2\\sin 15^\\circ \\cos 15^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.', uzTip: 'Darajani pasaytirish uchun ham juda foydali.' },
  { id: 'g-ex-12', uzTitle: 'Teskari trigonometrik funksiyalar', enTitle: 'Inverse Trig Functions (arcsin, arccos)', ru: 'Обратные тригонометрические функции', type: 'text', min: 17, uzSummary: 'Aniqlanish va qiymatlar sohalari, asosiy xossalar.', enSummary: 'Principal values and domains of inverse trig.', ruSummary: 'Области значений arcsin, arccos, arctg.', formula: '\\arcsin(-x) = -\\arcsin x, \\qquad \\arccos(-x) = \\pi - \\arccos x', uzKeyPoints: ['$\\arcsin x \\in [-\\frac{\\pi}{2}; \\frac{\\pi}{2}]$.', '$\\arccos x \\in [0; \\pi]$.'], uzExample: '$\\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}$, $\\arccos\\left(-\\frac{1}{2}\\right) = \\frac{2\\pi}{3}$.', uzTip: '$\\arcsin x + \\arccos x = \\frac{\\pi}{2}$ ayniyatini unutmang.' },
  { id: 'g-ex-13', uzTitle: 'Prizma va piramida hajmi', enTitle: 'Prisms & Pyramids Volume', ru: 'Объём призмы и пирамиды', type: 'exercise', min: 19, uzSummary: 'Stereometriyada asos yuzi va balandlik orqali hajm topish.', enSummary: '3D polyhedra volume and surface area.', ruSummary: 'Расчёт объёма призмы и пирамиды.', formula: 'V_{\\text{prizma}} = S_{\\text{asos}} \\cdot h, \\qquad V_{\\text{piramida}} = \\frac{1}{3} S_{\\text{asos}} \\cdot h', uzKeyPoints: ['Bir xil asos va balandlikda piramida hajmi prizmadan 3 marta kichik.', 'Yon sirt yuzi muntazam piramidada $\\frac{1}{2} P l$.'], uzExample: 'Asosi $18$, balandligi $5$ bo‘lgan piramida hajmi $\\frac{1}{3}\\cdot 18\\cdot 5 = 30$.', uzTip: 'Apofema va balandlikni adashtirmang.' },
  { id: 'g-ex-14', uzTitle: 'Aylanish jismlari: silindr, konus va shar', enTitle: 'Solids of Revolution', ru: 'Тела вращения: цилиндр, конус и шар', type: 'resource', min: 20, uzSummary: 'Yon sirt, to‘la sirt va hajm formulalari jamlanmasi.', enSummary: 'Complete reference table for cylinders, cones, and spheres.', ruSummary: 'Сводная таблица формул для тел вращения.', formula: 'S_{\\text{shar}} = 4\\pi R^2, \\qquad V_{\\text{shar}} = \\frac{4}{3}\\pi R^3', uzKeyPoints: ['Silindr yon sirti $2\\pi R h$.', 'Konus yon sirti $\\pi R l$.'], uzExample: 'Radiusi $3$ bo‘lgan shar hajmi $\\frac{4}{3}\\pi(27) = 36\\pi$.', uzTip: 'Radius $2$ marta oshsa, hajm $8$ marta oshadi.' },
];

const PHYSICS_MEGA: CompactLessonSpec[] = [
  { id: 'p-ex-1', uzTitle: 'Vektor va skalyar kattaliklar', enTitle: 'Vectors vs Scalars in Physics', ru: 'Векторные и скалярные величины', type: 'text', min: 13, uzSummary: 'Yo‘nalishga bog‘liq va bog‘liq bo‘lmagan fizik kattaliklar.', enSummary: 'Distinguishing magnitude-only vs directed quantities.', ruSummary: 'Разница между путём и перемещением.', formula: '|\\vec{R}| = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha}', uzKeyPoints: ['Skalyar: massa, vaqt, energiya, harorat.', 'Vektor: tezlik, tezlanish, kuch, impuls.'], uzExample: 'Perpendikulyar $3\\ \\text{N}$ va $4\\ \\text{N}$ kuchlar natijasi $5\\ \\text{N}$.', uzTip: 'Yo‘l doim musbat, ko‘chish nol bo‘lishi mumkin.' },
  { id: 'p-ex-2', uzTitle: 'Erkin tushish va vertikal harakat', enTitle: 'Free Fall & Vertical Motion', ru: 'Свободное падение тел', type: 'text', min: 16, uzSummary: 'Havo qarshiligisiz tortishish maydonidagi harakat.', enSummary: 'Gravity-only motion equations near Earth.', ruSummary: 'Формулы высоты и времени падения.', formula: 'h = \\frac{gt^2}{2}, \\qquad v = \\sqrt{2gh}', uzKeyPoints: ['Yuqoriga otilgan jism eng baland nuqtada $v = 0$ tezlikka ega.', 'Ko‘tarilish va tushish vaqtlari teng.'], uzExample: '$h = 20\\ \\text{m}$ dan tushish vaqti ($g=10$): $t = \\sqrt{\\frac{40}{10}} = 2\\ \\text{s}$.', uzTip: 'Masalada $g = 9.8$ yoki $10$ berilganiga e’tibor bering.' },
  { id: 'p-ex-3', uzTitle: 'Nyutonning uch qonuni', enTitle: 'Newton’s Three Laws of Motion', ru: 'Три закона Ньютона', type: 'text', min: 19, uzSummary: 'Inertsiya, $F = ma$ va ta’sir-aks ta’sir qonunlari.', enSummary: 'Inertia, acceleration, and action-reaction pairs.', ruSummary: 'Инерция, второй закон и равенство сил взаимодействия.', formula: '\\vec{F}_{\\text{net}} = m\\vec{a}, \\qquad \\vec{F}_{12} = -\\vec{F}_{21}', uzKeyPoints: ['1-qonun: muvozanatdagi jism tinch yoki tekis harakatda qoladi.', '2-qonun: tezlanish kuchga to‘g‘ri, massaga teskari proporsional.', '3-qonun: kuchlar turli jismlarga qo‘yilgani uchun bir-birini yo‘qotmaydi.'], uzExample: '$m = 5\\ \\text{kg}$ jismga $25\\ \\text{N}$ kuch ta’sir etsa, $a = 5\\ \\text{m/s}^2$.', uzTip: 'Har doim erkin jism diagrammasini chizing.' },
  { id: 'p-ex-4', uzTitle: 'Ishqalanish kuchi va qiya tekislik', enTitle: 'Friction & Inclined Planes', ru: 'Сила трения и наклонная плоскость', type: 'exercise', min: 18, uzSummary: 'Sirpanish ishqalanishi va normal reaksiya kuchi.', enSummary: 'Static vs kinetic friction and ramp components.', ruSummary: 'Трение покоя, скольжения и сила реакции опоры.', formula: 'F_{\\text{ishq}} = \\mu N, \\qquad N = mg\\cos\\alpha', uzKeyPoints: ['Ishqalanish harakatga qarshi yo‘nalgan.', 'Tinchlik ishqalanish kuchi maksimal qiymatdan oshmaydi.'], uzExample: 'Gorizontal sirtda $m=2\\ \\text{kg}, \\mu=0.3 \\implies F = 0.3 \\cdot 20 = 6\\ \\text{N}$.', uzTip: '$\\mu$ — o‘lchovsiz koeffitsiyent.' },
  { id: 'p-ex-5', uzTitle: 'Butun olam tortishish qonuni', enTitle: 'Universal Gravitation', ru: 'Закон всемирного тяготения', type: 'text', min: 16, uzSummary: 'Nyuton tortishish formulasi va birinchi kosmik tezlik.', enSummary: 'Gravitational attraction and orbital velocity.', ruSummary: 'Формула тяготения и первая космическая скорость.', formula: 'F = G\\frac{m_1 m_2}{r^2}', uzKeyPoints: ['Masofa $2$ marta ortsa, kuch $4$ marta kamayadi.', 'Yer uchun birinchi kosmik tezlik $\\approx 7.9\\ \\text{km/s}$.'], uzExample: 'Gravitatsion doimiy $G \\approx 6.67 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2$.', uzTip: 'Masofa jismlarning **markazlari** orasida o‘lchanadi.' },
  { id: 'p-ex-6', uzTitle: 'Mexanik ish, quvvat va FIK', enTitle: 'Work, Power & Efficiency', ru: 'Механическая работа, мощность и КПД', type: 'text', min: 17, uzSummary: 'Energiya uzatish tezligi va foydali ish koeffitsiyenti.', enSummary: 'Mechanical work, watts, and machine efficiency.', ruSummary: 'Работа силы, мощность и КПД механизмов.', formula: 'A = Fs\\cos\\alpha, \\qquad P = \\frac{A}{t} = Fv, \\qquad \\eta = \\frac{A_{\\text{f}}}{A_{\\text{um}}} \\cdot 100\\%', uzKeyPoints: ['Kuch harakatga perpendikulyar bo‘lsa ish nolga teng.', 'FIK hech qachon $100\\%$ dan oshmaydi.'], uzExample: '$1000\\ \\text{J}$ ish $5\\ \\text{s}$ da bajarilsa, $P = 200\\ \\text{W}$.', uzTip: 'Og‘irlik kuchi bajargan ish traektoriyaga bog‘liq emas.' },
  { id: 'p-ex-7', uzTitle: 'Gidrostatika: Paskal va Arximed qonuni', enTitle: 'Fluids: Pascal & Archimedes Laws', ru: 'Гидростатика: законы Паскаля и Архимеда', type: 'text', min: 18, uzSummary: 'Suyuqlik bosimi va itarib chiqaruvchi kuch.', enSummary: 'Hydrostatic pressure and buoyancy.', ruSummary: 'Давление жидкости и выталкивающая сила.', formula: 'P = \\rho gh, \\qquad F_A = \\rho_{\\text{suy}} g V_{\\text{bot}}', uzKeyPoints: ['Suyuqlik bosimi idish shakliga emas, faqat chuqurlik $h$ ga bog‘liq.', 'Arximed kuchi jism siqib chiqargan suyuqlik og‘irligiga teng.'], uzExample: 'Suvda $1\\ \\text{m}$ chuqurlikda bosim $\\approx 10\\ \\text{kPa}$.', uzTip: '$V_{\\text{bot}}$ — jismning suyuqlik ichidagi hajmi.' },
  { id: 'p-ex-8', uzTitle: 'Issiqlik miqdori va solishtirma issiqlik sig‘imi', enTitle: 'Specific Heat & Calorimetry', ru: 'Теплоёмкость и количество теплоты', type: 'exercise', min: 16, uzSummary: 'Qizdirish, erish va bug‘lanish issiqligi formulalari.', enSummary: 'Sensible heat and phase change calculations.', ruSummary: 'Нагревание, плавление и парообразование.', formula: 'Q = cm\\Delta t, \\qquad Q_{\\text{er}} = \\lambda m', uzKeyPoints: ['Suvning solishtirma issiqlik sig‘imi $4200\\ \\text{J/(kg}\\cdot\\text{K)}$.', 'Faza o‘tish vaqtida harorat o‘zgarmaydi.'], uzExample: '$1\\ \\text{kg}$ suvni $10^\\circ\\text{C}$ ga isitish uchun $42\\ \\text{kJ}$ kerak.', uzTip: 'Tashqi issiqlik yo‘qotilmasa $Q_{\\text{ber}} = Q_{\\text{ol}}$.' },
  { id: 'p-ex-9', uzTitle: 'Kulon qonuni va elektr maydon', enTitle: 'Coulomb’s Law & Electric Field', ru: 'Закон Кулона и электрическое поле', type: 'text', min: 18, uzSummary: 'Nuqtaviy zaryadlarning o‘zaro ta’siri va maydon kuchlanganligi.', enSummary: 'Electrostatic force and field strength.', ruSummary: 'Взаимодействие точечных зарядов.', formula: 'F = k\\frac{|q_1 q_2|}{r^2}, \\qquad E = \\frac{F}{q}', uzKeyPoints: ['Bir xil zaryadlar itarishadi, har xillari tortishadi.', 'Doimiy $k \\approx 9 \\times 10^9\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2$.'], uzExample: 'Zaryad saqlanish qonuni yopiq sistemada umumiy zaryad o‘zgarmasligini aytadi.', uzTip: 'Elektr maydon kuch chiziqlari musbat zaryaddan chiqadi.' },
  { id: 'p-ex-10', uzTitle: 'Kondensatorlar va elektr energiya', enTitle: 'Capacitors & Stored Energy', ru: 'Конденсаторы и энергия поля', type: 'text', min: 17, uzSummary: 'Elektr sig‘imi va ketma-ket/parallel ulanish.', enSummary: 'Capacitance equations and dielectric energy.', ruSummary: 'Ёмкость конденсатора и энергия заряда.', formula: 'C = \\frac{q}{U}, \\qquad W = \\frac{CU^2}{2}', uzKeyPoints: ['Parallel ulanganda sig‘imlar qo‘shiladi: $C = C_1 + C_2$.', 'Ketma-ket ulanganda $\\frac{1}{C} = \\frac{1}{C_1} + \\frac{1}{C_2}$.'], uzExample: 'Rezistorlardan farqli o‘laroq kondensator ulanish qoidalari teskari.', uzTip: 'Sig‘im birligi Farad (F).' },
  { id: 'p-ex-11', uzTitle: 'Magnit maydon va Lorens kuchi', enTitle: 'Magnetic Fields & Lorentz Force', ru: 'Магнитное поле и сила Лоренца', type: 'text', min: 19, uzSummary: 'Amper va Lorens kuchlari, chap qo‘l qoidasi.', enSummary: 'Forces on moving charges and current wires.', ruSummary: 'Силы Ампера и Лоренца.', formula: 'F_A = BIl\\sin\\alpha, \\qquad F_L = qvB\\sin\\alpha', uzKeyPoints: ['Magnit maydon harakatsiz zaryadga ta’sir qilmaydi.', 'Lorens kuchi ish bajarmaydi (tezlikka perpendikulyar).'], uzExample: 'Zaryad magnit chiziqlariga parallel uchsa, $F_L = 0$.', uzTip: 'Yo‘nalishni topish uchun chap qo‘l qoidasidan foydalaning.' },
  { id: 'p-ex-12', uzTitle: 'Elektromagnit induksiya (Faradey qonuni)', enTitle: 'Electromagnetic Induction', ru: 'Электромагнитная индукция', type: 'text', min: 18, uzSummary: 'Magnit oqimi o‘zgarishida tok hosil bo‘lishi va Lens qoidasi.', enSummary: 'Induced EMF from changing magnetic flux.', ruSummary: 'Закон Фарадея и правило Ленца.', formula: '\\mathcal{E}_i = -\\frac{\\Delta\\Phi}{\\Delta t}', uzKeyPoints: ['Generator va transformatorlar shu qonun asosida ishlaydi.', 'Minus ishora Lens qoidasini bildiradi.'], uzExample: 'Oqim o‘zgarmasa, induksiya tok nolga teng.', uzTip: 'Magnit oqimi birligi Veber (Wb).' },
  { id: 'p-ex-13', uzTitle: 'Tebranishlar va matematik mayatnik', enTitle: 'Simple Harmonic Motion & Pendulums', ru: 'Гармонические колебания и маятник', type: 'exercise', min: 17, uzSummary: 'Davr, chastota va prujinali/matematik mayatnik formulalari.', enSummary: 'Period formulas for springs and pendulums.', ruSummary: 'Период математического и пружинного маятника.', formula: 'T = 2\\pi\\sqrt{\\frac{l}{g}}, \\qquad T = 2\\pi\\sqrt{\\frac{m}{k}}', uzKeyPoints: ['Matematik mayatnik davri sharchaning **massasiga bog‘liq emas**.', 'Uzunlik $4$ marta oshsa, davr $2$ marta oshadi.'], uzExample: '$T = 2\\ \\text{s}$ bo‘lsa, chastota $f = 0.5\\ \\text{Hz}$.', uzTip: 'Davr birligi sekund, chastota birligi Gerts.' },
  { id: 'p-ex-14', uzTitle: 'Linza formulasi va optik kuch', enTitle: 'Thin Lens Equation & Magnification', ru: 'Формула тонкой линзы', type: 'text', min: 16, uzSummary: 'Fokus masofasi, tasvir masofasi va dioptriya.', enSummary: 'Calculating image locations and magnification.', ruSummary: 'Оптическая сила линзы и построение изображений.', formula: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}, \\qquad D = \\frac{1}{F}', uzKeyPoints: ['Optik kuch birligi dioptriya ($1\\ \\text{dptr} = 1\\ \\text{m}^{-1}$).', 'Sochuvchi linzada $F < 0$ olinadi.'], uzExample: '$F = 0.5\\ \\text{m}$ bo‘lsa, $D = +2\\ \\text{dptr}$.', uzTip: 'Kattalashtirish $\\Gamma = \\frac{f}{d}$.' },
  { id: 'p-ex-15', uzTitle: 'Fotoeffekt va kvant fizikasi kirish', enTitle: 'Photoelectric Effect & Quanta', ru: 'Фотоэффект и основы квантовой физики', type: 'resource', min: 19, uzSummary: 'Eynshteyn tenglamasi, foton energiyasi va yadro reaksiyalari.', enSummary: 'Einstein’s photoelectric formula and photons.', ruSummary: 'Уравнение Эйнштейна для фотоэффекта.', formula: 'h\\nu = A_{\\text{chiq}} + \\frac{mv_{\\max}^2}{2}', uzKeyPoints: ['Yorug‘lik ham to‘lqin, ham zarracha (foton) xossasiga ega.', 'Radioaktiv yemirilishda alfa va beta nurlanish mavjud.'], uzExample: 'Chiqish ishini yengish uchun yetarli minimal chastota — qizil chegara.', uzTip: 'Plank doimiysi $h \\approx 6.63 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$.' },
];

const CHEM_MEGA: CompactLessonSpec[] = [
  { id: 'c-ex-1', uzTitle: 'Atom tuzilishi va elektron qobiqlar', enTitle: 'Atomic Structure & Electron Shells', ru: 'Строение атома и электронные оболочки', type: 'text', min: 15, uzSummary: 'Proton, neytron, elektron va s, p, d orbitallar.', enSummary: 'Subatomic particles and electron configurations.', ruSummary: 'Квантовые уровни и распределение электронов.', formula: 'N_{\\max} = 2n^2', uzKeyPoints: ['Tartib raqami = protonlar soni = neytral atomda elektronlar soni.', 'Massa soni $A = Z + N$.'], uzExample: '1-qavatda max 2, 2-qavatda max 8, 3-qavatda max 18 elektron.', uzTip: 'Kimyoviy reaksiyada faqat elektronlar ishtirok etadi.' },
  { id: 'c-ex-2', uzTitle: 'Davriy qonun va elementlar xossalari', enTitle: 'Periodic Trends', ru: 'Периодический закон и свойства элементов', type: 'text', min: 17, uzSummary: 'Atom radiusi, elektromanfiylik va metallik xossalar o‘zgarishi.', enSummary: 'Electronegativity, radius, and ionization energy.', ruSummary: 'Изменение радиуса и электроотрицательности.', uzKeyPoints: ['Davr bo‘yicha chapdan o‘ngga elektromanfiylik **ortadi**, radius **kamayadi**.', 'Guruh bo‘yicha yuqoridan pastga metallik xossa **ortadi**.'], uzExample: 'Ftor (F) — eng elektromanfiy element.', uzTip: 'Guruh raqami tashqi elektronlar sonini ko‘rsatadi (A-guruhlarda).' },
  { id: 'c-ex-3', uzTitle: 'Anorganik birikmalar: oksidlar va asoslar', enTitle: 'Inorganic Classes: Oxides & Bases', ru: 'Оксиды и основания', type: 'text', min: 16, uzSummary: 'Asosli, kislotali va amfoter oksidlar farqi.', enSummary: 'Classifying metal and nonmetal oxides.', ruSummary: 'Классификация оксидов и гидроксидов.', tableMd: '| Tur | Misol | Suv bilan |\n|---|---|---|\n| Asosli | $\\text{CaO}$ | Ishqor |\n| Kislotali | $\\text{SO}_3$ | Kislota |\n| Amfoter | $\\text{ZnO}, \\text{Al}_2\\text{O}_3$ | Reaksiyaga kirishmaydi |', uzKeyPoints: ['Ishqorlar — suvda eruvchi asoslar ($\\text{NaOH}, \\text{KOH}$).'], uzExample: '$\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2$.', uzTip: 'Befarq oksidlar: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$.' },
  { id: 'c-ex-4', uzTitle: 'Kislotalar va tuzlar nomlanishi', enTitle: 'Naming Acids & Salts', ru: 'Кислоты и соли', type: 'exercise', min: 17, uzSummary: 'O‘rta, nordon va asosli tuzlar formulalari.', enSummary: 'Strong vs weak acids and salt formation.', ruSummary: 'Средние, кислые и основные соли.', uzKeyPoints: ['Kuchli kislotalar: $\\text{HCl}, \\text{HNO}_3, \\text{H}_2\\text{SO}_4$.', 'Kislota + Asos = Tuz + Suv.'], uzExample: '$\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}$.', uzTip: 'Kislota qoldig‘i valentligini yodlang.' },
  { id: 'c-ex-5', uzTitle: 'Kimyoviy tenglamalarni tenglashtirish', enTitle: 'Balancing Chemical Equations', ru: 'Уравнивание химических реакций', type: 'text', min: 15, uzSummary: 'Massa saqlanish qonuni asosida koeffitsiyent qo‘yish.', enSummary: 'Conservation of mass in balanced equations.', ruSummary: 'Подбор коэффициентов по закону сохранения массы.', formula: '2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}', uzKeyPoints: ['Indekslarni **hech qachon** o‘zgartirmang, faqat koeffitsiyentlarni qo‘ying.', 'Avval metall, keyin metallmas, oxirida H va O ni tenglang.'], uzExample: '$\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$.', uzTip: 'Har bir element atomlari sonini chap va o‘ngda sanang.' },
  { id: 'c-ex-6', uzTitle: 'Eritmalar konsentratsiyasi va molyarlik', enTitle: 'Solution Concentration & Molarity', ru: 'Концентрация и молярность растворов', type: 'exercise', min: 18, uzSummary: 'Massa ulushi ($\\omega$) va molyar konsentratsiya ($C_M$).', enSummary: 'Calculating mass percent and molarity.', ruSummary: 'Массовая доля и молярная концентрация.', formula: '\\omega = \\frac{m_{\\text{modda}}}{m_{\\text{eritma}}} \\cdot 100\\%, \\qquad C_M = \\frac{n}{V}', uzKeyPoints: ['Eritma massasi = modda massasi + erituvchi massasi.', 'Molyarlik birligi mol/L.'], uzExample: '$200\\ \\text{g}$ suvda $50\\ \\text{g}$ tuz eritilsa: $\\omega = \\frac{50}{250} \\cdot 100\\% = 20\\%$.', uzTip: 'Maxrajga faqat suvni emas, **butun eritmani** yozing!' },
  { id: 'c-ex-7', uzTitle: 'Elektrolitik dissotsiatsiya va ion tenglamalar', enTitle: 'Electrolytes & Net Ionic Equations', ru: 'Электролитическая диссоциация', type: 'text', min: 19, uzSummary: 'Kuchli va kuchsiz elektrolitlar, cho‘kma shartlari.', enSummary: 'Dissociation into ions and precipitation reactions.', ruSummary: 'Ионные уравнения и признаки реакций.', uzKeyPoints: ['Ion almashinish cho‘kma, gaz yoki suv hosil bo‘lsa oxirigacha boradi.', 'Kuchli kislota va ishqorlar to‘liq ionlarga ajraladi.'], uzExample: '$\\text{Ag}^+ + \\text{Cl}^- \\rightarrow \\text{AgCl}\\downarrow$.', uzTip: 'Cho‘kma va gazlar ionlarga ajratilmaydi.' },
  { id: 'c-ex-8', uzTitle: 'Kimyoviy reaksiya tezligi va muvozanat', enTitle: 'Reaction Rates & Le Chatelier’s Principle', ru: 'Скорость реакции и химическое равновесие', type: 'text', min: 18, uzSummary: 'Harorat, bosim va katalizatorning muvozanatga ta’siri.', enSummary: 'Factors shifting chemical equilibrium.', ruSummary: 'Принцип Ле Шателье и катализ.', uzKeyPoints: ['Harorat $10^\\circ\\text{C}$ ga oshsa, reaksiya $2–4$ marta tezlashadi (Vant-Goff).', 'Katalizator muvozanatni siljitmaydi, faqat tezlashtiradi.'], uzExample: 'Bosim oshganda muvozanat gaz mol soni **kam** tomonga siljiydi.', uzTip: 'Sistema tashqi ta’sirni kamaytirishga intiladi.' },
  { id: 'c-ex-9', uzTitle: 'Galogenlar va ularning birikmalari', enTitle: 'Halogens (Group VIIA)', ru: 'Галогены (группа VIIA)', type: 'text', min: 15, uzSummary: 'Ftor, xlor, brom va yod xossalaridagi farqlar.', enSummary: 'Trends from fluorine gas to solid iodine.', ruSummary: 'Свойства фтора, хлора, брома и йода.', uzKeyPoints: ['Xlor zaharli sariq-yashil gaz.', 'Brom — suyuq metallmas, yod — qattiq kristall.'], uzExample: 'Har bir yuqoridagi galogen o‘zidan pastdagini tuzidan siqib chiqaradi.', uzTip: 'Yod kraxmalni ko‘k rangga bo‘yaydi.' },
  { id: 'c-ex-10', uzTitle: 'Oltingugurt, azot va fosfor', enTitle: 'Sulfur, Nitrogen & Phosphorus', ruTitle: 'Сера, азот и фосфор', type: 'text', min: 16, uzSummary: 'Muhim metallmaslar va mineral o‘g‘itlar asoslari.', enSummary: 'Ammonia, sulfuric acid, and NPK fertilizers.', ruSummary: 'Аммиак, серная кислота и удобрения.', uzKeyPoints: ['Ammiak ($\\text{NH}_3$) o‘tkir hidli, asos xossali gaz.', 'Sulfat kislota suyultirishda **kislota suvga** quyiladi!'], uzExample: 'Azot havoning $78\\%$ qismini tashkil etadi.', uzTip: 'Xavfsizlik qoidasini yodda tuting: suvni kislotaga quymang.' },
  { id: 'c-ex-11', uzTitle: 'Ishqoriy metallar va temir', enTitle: 'Alkali Metals & Iron Chemistry', ru: 'Щелочные металлы и железо', type: 'text', min: 16, uzSummary: 'Na, K, Ca, Al va Fe metallarining reaksiyalari.', enSummary: 'Reactivity series and metal extraction.', ruSummary: 'Ряд активности металлов и свойства железа.', uzKeyPoints: ['Ishqoriy metallar suv bilan shiddatli reaksiyaga kirishib $\\text{H}_2$ chiqaradi.', 'Metallik faollik qatorida $\\text{H}$ dan chapdagilar kislotadan vodorod siqadi.'], uzExample: '$2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2\\uparrow$.', uzTip: 'Natriy va kaliy kerosin ostida saqlanadi.' },
  { id: 'c-ex-12', uzTitle: 'Alkenlar va alkinlar (to‘yinmagan uglevodorodlar)', enTitle: 'Alkenes & Alkynes', ru: 'Алкены и алкины', type: 'text', min: 18, uzSummary: 'Qo‘sh va uch bog‘li birikmalar, birikish reaksiyalari.', enSummary: 'Double and triple carbon-carbon bonds.', ruSummary: 'Реакции присоединения непредельных углеводородов.', formula: 'C_nH_{2n}, \\qquad C_nH_{2n-2}', uzKeyPoints: ['Etilen ($\\text{C}_2\\text{H}_4$) bromli suvni rangsizlantiradi.', 'Atsetilen ($\\text{C}_2\\text{H}_2$) payvandlashda ishlatiladi.'], uzExample: 'Polimerlanish: $n\\text{CH}_2=\\text{CH}_2 \\rightarrow (-\\text{CH}_2-\\text{CH}_2-)_n$.', uzTip: 'Qo‘sh bog‘ — bitta $\\sigma$ va bitta $\\pi$ bog‘.' },
  { id: 'c-ex-13', uzTitle: 'Aromatik uglevodorodlar: benzol', enTitle: 'Aromatic Hydrocarbons: Benzene', ru: 'Ароматические углеводороды: бензол', type: 'text', min: 16, uzSummary: '$\\text{C}_6\\text{H}_6$ halqa tuzilishi va o‘rin olish reaksiyalari.', enSummary: 'Delocalized aromatic ring stability.', ruSummary: 'Строение и свойства бензола.', formula: 'C_nH_{2n-6}', uzKeyPoints: ['Benzol halqasida 6 ta tenglashtirilgan bog‘ mavjud.', 'Alkenlardan farqli o‘laroq o‘rin olishga moyil.'], uzExample: 'Toluol ($\\text{C}_6\\text{H}_5\\text{CH}_3$) — eng muhim gomolog.', uzTip: 'Benzol bromli suvni rangsizlantirmaydi.' },
  { id: 'c-ex-14', uzTitle: 'Spirtlar, aldegidlar va karbon kislotalar', enTitle: 'Alcohols, Aldehydes & Carboxylic Acids', ru: 'Спирты, альдегиды и карбоновые кислоты', type: 'text', min: 19, uzSummary: 'Funksional guruhlar (`-OH`, `-CHO`, `-COOH`) va identifikatsiya.', enSummary: 'Oxygen-containing organic functional groups.', ruSummary: 'Функциональные группы органических соединений.', tableMd: '| Sinf | Guruh | Misol |\n|---|---|---|\n| Spirt | $-\\text{OH}$ | $\\text{C}_2\\text{H}_5\\text{OH}$ |\n| Aldegid | $-\\text{CHO}$ | $\\text{CH}_3\\text{CHO}$ |\n| Kislota | $-\\text{COOH}$ | $\\text{CH}_3\\text{COOH}$ |', uzKeyPoints: ['Sirka kislota ($\\text{CH}_3\\text{COOH}$) kuchsiz organik kislota.'], uzExample: 'Esterifikatsiya: spirt + kislota $\\rightarrow$ murakkab efir + suv.', uzTip: 'Metanol juda zaharli!' },
  { id: 'c-ex-15', uzTitle: 'Uglevodlar, yog‘lar va oqsillar', enTitle: 'Carbohydrates, Lipids & Proteins', ru: 'Углеводы, жиры и белки', type: 'resource', min: 17, uzSummary: 'Biologik muhim organik moddalarning kimyoviy tuzilishi.', enSummary: 'Chemistry of biomolecules in nutrition.', ruSummary: 'Химическая основа биомолекул.', formula: '\\text{C}_6\\text{H}_{12}\\text{O}_6 \\text{ (glyukoza)}', uzKeyPoints: ['Kraxmal va sellyuloza — tabiiy polimerlar.', 'Oqsillar peptid bog‘i ($-\\text{CO}-\\text{NH}-$) bilan bog‘lanadi.'], uzExample: 'Glyukoza kumush ko‘zgu reaksiyasini beradi.', uzTip: 'Aminokislotalar amfoter xossaga ega.' },
];

const INFO_MEGA: CompactLessonSpec[] = [
  { id: 'i-ex-1', uzTitle: 'Kompyuter arxitekturasi (Fon Neyman modeli)', enTitle: 'Von Neumann Architecture', ru: 'Архитектура фон Неймана', type: 'text', min: 15, uzSummary: 'CPU, RAM, kesh va doimiy xotira o‘zaro ishlashi.', enSummary: 'How CPU, RAM, cache, and storage interact.', ruSummary: 'Процессор, оперативная память и кэш.', uzKeyPoints: ['RAM tez, lekin elektr o‘chsa tozalanadi.', 'SSD/HDD sekinroq, lekin doimiy saqlaydi.'], uzExample: 'Dastur ishga tushganda diskdan RAM ga yuklanadi.', uzTip: 'CPU registrlari eng tezkor xotira turidir.' },
  { id: 'i-ex-2', uzTitle: 'Sanoq sistemalarini o‘zaro o‘tkazish', enTitle: 'Number Base Conversions', ru: 'Перевод между системами счисления', type: 'exercise', min: 18, uzSummary: '2 lik, 8 lik, 10 lik va 16 lik sanoq sistemalari.', enSummary: 'Binary, octal, decimal, and hexadecimal.', ruSummary: 'Двоичная, восьмеричная и шестнадцатеричная системы.', formula: '10110_2 = 16 + 4 + 2 = 22_{10}', uzKeyPoints: ['1 HEX raqami aynan 4 bitga teng.', 'O‘nlikdan ikkilikka 2 ga ketma-ket bo‘lib o‘tiladi.'], uzExample: '$\\text{FF}_{16} = 15\\cdot 16 + 15 = 255_{10}$.', uzTip: 'RGB rang kodlari HEX da yoziladi (`#172B4D`).' },
  { id: 'i-ex-3', uzTitle: 'Ikkilik qidiruv (Binary Search)', enTitle: 'Binary Search Algorithm', ru: 'Бинарный поиск', type: 'text', min: 17, uzSummary: 'Tartiblangan massivda $O(\\log n)$ tezlikda element topish.', enSummary: 'Halving the search space each iteration.', ruSummary: 'Поиск за логарифмическое время.', codeBlock: { lang: 'python', code: 'def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1' }, uzKeyPoints: ['Massiv avval **saralangan** bo‘lishi shart.', '1 million elementdan atigi 20 qadamda topadi!'], uzExample: '$\\log_2(1024) = 10$ ta solishtirish.', uzTip: 'Chegaralarni `lo <= hi` deb tekshiring.' },
  { id: 'i-ex-4', uzTitle: 'Rekursiya va chaqiruvlar steki', enTitle: 'Recursion & Call Stack', ru: 'Рекурсия и стек вызовов', type: 'text', min: 18, uzSummary: 'O‘z-o‘zini chaqiruvchi funksiyalar va bazaviy shart.', enSummary: 'Base cases, recursive steps, and stack frames.', ruSummary: 'Базовый случай и шаг рекурсии.', codeBlock: { lang: 'python', code: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)' }, uzKeyPoints: ['Har bir rekursiyada **to‘xtash (base) sharti** bo‘lishi shart.', 'Aks holda `StackOverflow` xatoligi yuz beradi.'], uzExample: '`factorial(4)` → `4 * 3 * 2 * 1 = 24`.', uzTip: 'Takrorlanuvchi hisoblashlar uchun kesh/DP ishlating.' },
  { id: 'i-ex-5', uzTitle: 'Bog‘langan ro‘yxatlar (Linked Lists)', enTitle: 'Linked Lists', ru: 'Связные списки', type: 'text', min: 17, uzSummary: 'Tugun (node) va ko‘rsatkich (pointer) tuzilishi.', enSummary: 'Dynamic memory nodes and insertion trade-offs.', ruSummary: 'Узлы, ссылки и сравнение с массивом.', uzKeyPoints: ['Boshiga element qo‘shish $O(1)$.', 'Indeks bo‘yicha kirish $O(n)$.'], uzExample: 'Ikki tomonlama ro‘yxatda `prev` va `next` havolalari bor.', uzTip: 'Massivda indeks kirish tezroq ($O(1)$).' },
  { id: 'i-ex-6', uzTitle: 'Daraxtlar va Binary Search Tree (BST)', enTitle: 'Trees & Binary Search Trees', ru: 'Деревья и бинарное дерево поиска', type: 'text', min: 20, uzSummary: 'Ildiz, barg, balandlik va Inorder/Preorder yurish.', enSummary: 'Hierarchical data and tree traversals.', ruSummary: 'Обходы дерева и свойство BST.', uzKeyPoints: ['BST da chap bola < tugun < o‘ng bola.', 'Inorder yurish BST elementlarini saralangan tartibda beradi.'], uzExample: 'Muvozanatli BST da qidiruv $O(\\log n)$.', uzTip: 'Fayl tizimi va HTML DOM — daraxt tuzilmalari.' },
  { id: 'i-ex-7', uzTitle: 'Graflar: BFS va DFS qidiruv', enTitle: 'Graphs: BFS & DFS Traversal', ru: 'Графы: обход в ширину и глубину', type: 'exercise', min: 22, uzSummary: 'Navbat (BFS) va stek (DFS) yordamida eng qisqa yo‘l.', enSummary: 'Queue-based BFS vs recursive DFS.', ruSummary: 'Алгоритмы BFS и DFS на графах.', uzKeyPoints: ['**BFS** — vaznsiz grafda eng qisqa yo‘lni topadi.', '**DFS** — barcha bog‘langan komponentlarni ko‘rish uchun qulay.'], uzExample: 'Murakkablik: $O(V + E)$.', uzTip: 'Sikllardan qochish uchun `visited` to‘plamini saqlang.' },
  { id: 'i-ex-8', uzTitle: 'Dinamik dasturlash (DP) kirish', enTitle: 'Intro to Dynamic Programming', ru: 'Динамическое программирование', type: 'text', min: 21, uzSummary: 'Memoizatsiya va tabulyatsiya orqali Fibonachchini tezlashtirish.', enSummary: 'Avoiding repeated subproblems with DP.', ruSummary: 'Мемоизация и таблица подзадач.', codeBlock: { lang: 'python', code: 'def fib(n):\n    dp = [0, 1]\n    for i in range(2, n + 1):\n        dp.append(dp[i - 1] + dp[i - 2])\n    return dp[n]' }, uzKeyPoints: ['Oddiy rekursiv Fibonachchi $O(2^n)$, DP bilan esa $O(n)$!'], uzExample: '`fib(10) = 55`.', uzTip: 'Holat (`dp[i]`) va o‘tish formulasini aniq yozing.' },
  { id: 'i-ex-9', uzTitle: 'Kompyuter tarmoqlari va HTTP/HTTPS', enTitle: 'Networking, TCP/IP & HTTPS', ru: 'Компьютерные сети и HTTPS', type: 'text', min: 17, uzSummary: 'IP, DNS, portlar va TLS shifrlash asoslari.', enSummary: 'How browser requests reach web servers securely.', ruSummary: 'Как работает запрос браузера к серверу.', tableMd: '| Protokol | Port | Vazifa |\n|---|---|---|\n| HTTP | 80 | Oddiy veb |\n| HTTPS | 443 | Shifrlangan veb |\n| SSH | 22 | Masofaviy boshqaruv |', uzKeyPoints: ['DNS domen nomini IP-manzilga aylantiradi.'], uzExample: '`GET /api/courses` → server `200 OK` + JSON qaytaradi.', uzTip: 'Parol va tokenlarni faqat HTTPS orqali yuboring.' },
  { id: 'i-ex-10', uzTitle: 'Relyatsion ma’lumotlar bazasi va SQL', enTitle: 'Relational Databases & SQL', ru: 'Реляционные базы данных и SQL', type: 'exercise', min: 19, uzSummary: 'Jadvallar, Primary Key, Foreign Key va `JOIN`.', enSummary: 'Querying normalized tables with SQL.', ruSummary: 'Основы SELECT, WHERE и JOIN.', codeBlock: { lang: 'sql', code: 'SELECT name, score\nFROM students\nWHERE score >= 85\nORDER BY score DESC;' }, uzKeyPoints: ['`PRIMARY KEY` har bir qatorni noyob belgilaydi.', '`INNER JOIN` ikki jadvalni mos kalit bo‘yicha birlashtiradi.'], uzExample: '`COUNT(*)` jami qatorlar sonini qaytaradi.', uzTip: 'Hech qachon `WHERE` siz `DELETE` ishlatmang.' },
  { id: 'i-ex-11', uzTitle: 'Git va versiyalarni boshqarish', enTitle: 'Git Version Control Workflow', ru: 'Работа с Git и ветками', type: 'text', min: 16, uzSummary: 'Commit, branch, merge va pull request jarayoni.', enSummary: 'Essential Git commands for collaborative coding.', ruSummary: 'Основные команды Git.', codeBlock: { lang: 'bash', code: 'git status\ngit add .\ngit commit -m "Add lesson renderer"\ngit push origin main' }, uzKeyPoints: ['Har bir yangi xususiyat uchun alohida branch oching.'], uzExample: '`git log --oneline` commitlar tarixini qisqa ko‘rsatadi.', uzTip: 'Commit xabarini aniq va qisqa yozing.' },
  { id: 'i-ex-12', uzTitle: 'Kiberxavfsizlik va shifrlash asoslari', enTitle: 'Cybersecurity & Encryption Basics', ru: 'Основы кибербезопасности', type: 'text', min: 16, uzSummary: 'Simmetrik/asimmetrik shifrlash, hashing va 2FA.', enSummary: 'Protecting accounts and data from common threats.', ruSummary: 'Хеширование, шифрование и защита аккаунтов.', uzKeyPoints: ['Parollar bazada ochiq emas, **hash** ko‘rinishida saqlanadi.', 'Ikki bosqichli tasdiqlash (2FA) eng kuchli himoya.'], uzExample: 'SQL Injection ga qarshi parametrlangan so‘rovlardan foydalaning.', uzTip: 'Shubhali havolalar va phishing xabarlarga kirmang.' },
  { id: 'i-ex-13', uzTitle: 'HTML, CSS va Responsive dizayn', enTitle: 'HTML, CSS & Responsive Layouts', ru: 'HTML, CSS и адаптивная вёрстка', type: 'text', min: 18, uzSummary: 'Flexbox, Grid va mobil ekranlarga moslashuv.', enSummary: 'Modern CSS layout systems for every screen.', ruSummary: 'Flexbox, Grid и медиазапросы.', codeBlock: { lang: 'css', code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1rem;\n}' }, uzKeyPoints: ['Mobile-first yondashuv saytni telefonlarda qulay qiladi.'], uzExample: 'Flexbox 1 o‘lchovli, Grid esa 2 o‘lchovli joylashuv uchun qulay.', uzTip: 'Semantik teglar (`<main>`, `<nav>`, `<article>`) SEO ni yaxshilaydi.' },
  { id: 'i-ex-14', uzTitle: 'Sun’iy intellekt va Machine Learning asoslari', enTitle: 'Intro to AI & Machine Learning', ru: 'Основы ИИ и машинного обучения', type: 'resource', min: 20, uzSummary: 'Klassifikatsiya, regressiya va neyron tarmoqlar tushunchasi.', enSummary: 'Supervised, unsupervised learning, and evaluation.', ruSummary: 'Классификация, регрессия и нейросети.', uzKeyPoints: ['Train / Validation / Test bo‘linishi overfitting ni oldini oladi.', 'Aniq ma’lumotlar sifati model murakkabligidan muhimroq.'], uzExample: 'Spam filtrlash — klassifikatsiya vazifasi.', uzTip: 'Modelni baholash uchun Accuracy, Precision va Recall dan foydalaning.' },
];

export const MEGA_STEM_SECTIONS: Record<string, CourseSection[]> = {
  'algebra-va-analiz-asoslari': [
    makeSec('sec-math-4', '4-bo‘lim: To‘liq algebra va analiz kursi', 'Module 4: Complete Algebra & Calculus', 'Модуль 4: Полный курс алгебры и анализа', MATH_MEGA),
  ],
  'geometriya-va-trigonometriya': [
    makeSec('sec-geo-2', '2-bo‘lim: Planimetriya, trigonometriya va stereometriya', 'Module 2: Full Geometry & Trig Track', 'Модуль 2: Полный курс геометрии', GEO_MEGA),
  ],
  'fizika-mexanika-va-optika': [
    makeSec('sec-phy-3', '3-bo‘lim: To‘liq fizika kursi (SI dan kvantgacha)', 'Module 3: Complete Physics Track', 'Модуль 3: Полный курс физики', PHYSICS_MEGA),
  ],
  'kimyo-umumiy-asoslar': [
    makeSec('sec-chm-3', '3-bo‘lim: Anorganik, fizik va organik kimyo', 'Module 3: Complete Chemistry Track', 'Модуль 3: Полный курс химии', CHEM_MEGA),
  ],
  'informatika-va-algoritmlar': [
    makeSec('sec-inf-3', '3-bo‘lim: Algoritmlar, tarmoqlar, SQL va AI', 'Module 3: Algorithms, Systems & AI', 'Модуль 3: Алгоритмы, сети, SQL и ИИ', INFO_MEGA),
  ],
};
