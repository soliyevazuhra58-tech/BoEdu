import type { CourseItem, CourseSection } from '../types/boedu';

const MATH_IMG = '/src/assets/images/course_mathematics_1797660050183.jpg';
const SCIENCES_IMG = '/src/assets/images/course_sciences_1797660050435.jpg';

export const EXTRA_SECTIONS_BY_COURSE: Record<string, CourseSection[]> = {
  'algebra-va-analiz-asoslari': [
    {
      id: 'sec-math-3',
      title: {
        uz: '3-bo‘lim: Progressiyalar va tengsizliklar',
        en: 'Module 3: Progressions & Inequalities',
        ru: 'Модуль 3: Прогрессии и неравенства',
      },
      lessons: [
        {
          id: 'math-l5',
          title: {
            uz: 'Arifmetik va geometrik progressiyalar',
            en: 'Arithmetic & Geometric Progressions',
            ru: 'Арифметическая и геометрическая прогрессии',
          },
          type: 'text',
          durationMinutes: 22,
          summary: {
            uz: 'Hadlar formulasi va dastlabki n ta had yig‘indisi.',
            en: 'General term formulas and partial sums for sequences.',
            ru: 'Формулы n-го члена и суммы первых n членов.',
          },
          content: {
            uz: 'Arifmetik progressiyada har bir had oldingisiga o‘zgarmas $d$ sonini qo‘shish orqali hosil bo‘ladi:\n\n$$a_n = a_1 + (n - 1)d, \\quad S_n = \\frac{a_1 + a_n}{2} \\cdot n$$\n\nGeometrik progressiyada esa har bir had $q$ maxrajga ko‘paytiriladi:\n\n$$b_n = b_1 \\cdot q^{n - 1}, \\quad S_n = b_1 \\cdot \\frac{q^n - 1}{q - 1} \\quad (q \\neq 1)$$',
            en: 'In an arithmetic progression each term differs by a constant $d$:\n\n$$a_n = a_1 + (n - 1)d, \\quad S_n = \\frac{a_1 + a_n}{2} \\cdot n$$\n\nIn a geometric progression each term multiplies by ratio $q$:\n\n$$b_n = b_1 \\cdot q^{n - 1}, \\quad S_n = b_1 \\cdot \\frac{q^n - 1}{q - 1} \\quad (q \\neq 1)$$',
            ru: 'В арифметической прогрессии $a_n = a_1 + (n - 1)d$, $S_n = \\frac{a_1 + a_n}{2} \\cdot n$. В геометрической — $b_n = b_1 q^{n-1}$.',
          },
          exercisePrompt: {
            question: '$a_1 = 3$ va $d = 4$ bo‘lgan arifmetik progressiyaning $6$-hadi nechaga teng?',
            options: ['23', '27', '20', '19'],
            correctIndex: 0,
            explanation: '$a_6 = 3 + (6 - 1) \\cdot 4 = 3 + 20 = 23$.',
          },
        },
        {
          id: 'math-l6',
          title: {
            uz: 'Tengsizliklar va modul qoidalari',
            en: 'Inequalities & Absolute Value',
            ru: 'Неравенства и модуль числа',
          },
          type: 'exercise',
          durationMinutes: 18,
          summary: {
            uz: 'Intervallar usuli va $|x - a| < r$ ko‘rinishidagi tengsizliklar.',
            en: 'Sign charts, interval notation, and absolute value bounds.',
            ru: 'Метод интервалов и неравенства с модулем.',
          },
          content: {
            uz: 'Modulning geometrik ma’nosi — son o‘qida nuqtalar orasidagi masofa.\n\n- $|x - a| < r \\iff a - r < x < a + r$\n- $|x - a| > r \\iff x < a - r$ yoki $x > a + r$\n\nManfiy songa bo‘lganda yoki ko‘paytirganda tengsizlik ishorasi teskarisiga o‘zgaradi.',
            en: 'Absolute value measures distance on the number line:\n\n- $|x - a| < r \\iff a - r < x < a + r$\n- $|x - a| > r \\iff x < a - r$ or $x > a + r$\n\nMultiplying or dividing by a negative number reverses the inequality sign.',
            ru: 'Модуль $|x-a|$ задаёт расстояние до точки $a$. При умножении на отрицательное число знак неравенства меняется.',
          },
          exercisePrompt: {
            question: '$|x - 3| < 5$ tengsizlikning yechimi qaysi oraliqqa teng?',
            options: ['$(-2; 8)$', '$(2; 8)$', '$(-8; 2)$', '$(-5; 5)$'],
            correctIndex: 0,
            explanation: '$-5 < x - 3 < 5 \\implies -2 < x < 8$.',
          },
        },
        {
          id: 'math-l7',
          title: {
            uz: 'Aniq integral va egri chiziqli trapesiya yuzi',
            en: 'Definite Integrals & Area Under Curves',
            ru: 'Определённый интеграл и площадь под графиком',
          },
          type: 'text',
          durationMinutes: 24,
          summary: {
            uz: 'Nyuton-Leybnis formulasi va oddiy integrallarni hisoblash.',
            en: 'Fundamental Theorem of Calculus and area calculations.',
            ru: 'Формула Ньютона–Лейбница и вычисление площадей.',
          },
          content: {
            uz: 'Agar $F(x)$ funksiya $f(x)$ ning boshlang‘ich funksiyasi bo‘lsa ($F\'(x)=f(x)$):\n\n$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$\n\nMisol: $\\int_0^3 2x\\,dx = [x^2]_0^3 = 9 - 0 = 9$.',
            en: 'By the Fundamental Theorem of Calculus, if $F\'(x) = f(x)$:\n\n$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$\n\nExample: $\\int_0^3 2x\\,dx = [x^2]_0^3 = 9$.',
            ru: 'Если $F\'(x) = f(x)$, то $\\int_a^b f(x)\\,dx = F(b) - F(a)$. Например, $\\int_0^3 2x\\,dx = 9$.',
          },
          exercisePrompt: {
            question: '$\\int_0^2 3x^2\\,dx$ integralning qiymatini toping.',
            options: ['8', '6', '12', '4'],
            correctIndex: 0,
            explanation: 'Boshlang‘ich funksiya $F(x) = x^3$. Demak $2^3 - 0^3 = 8$.',
          },
        },
      ],
    },
  ],

  'ingliz-tili-grammatika-b1-b2': [
    {
      id: 'sec-en-2',
      title: {
        uz: '2-bo‘lim: Murakkab tuzilmalar va akademik yozuv',
        en: 'Module 2: Complex Grammar & Academic Writing',
        ru: 'Модуль 2: Сложная грамматика и академическое письмо',
      },
      lessons: [
        {
          id: 'en-l4',
          title: {
            uz: 'Modal fe’llar: must, have to, should, might',
            en: 'Modal Verbs: Obligation, Advice & Deduction',
            ru: 'Модальные глаголы: обязанность, совет и вероятность',
          },
          type: 'text',
          durationMinutes: 17,
          summary: {
            uz: 'Majburiyat, tavsiya va ehtimollikni aniq ifodalash.',
            en: 'Distinguishing necessity, advice, and degrees of certainty.',
            ru: 'Разница между must, have to, should и might.',
          },
          content: {
            uz: '- **Must / Have to**: kuchli majburiyat (*Students must arrive on time.*)\n- **Should / Ought to**: tavsiya (*You should review your mistakes.*)\n- **Might / Could**: ehtimollik (*It might rain later.*)\n- **Mustn’t** — taqiq, **don’t have to** — shart emas.',
            en: '- **Must / Have to**: obligation (*You must submit the essay today.*)\n- **Should**: advice (*You should practice speaking daily.*)\n- **Might / Could**: possibility (*She might join us later.*)\n- Note: **mustn’t** means prohibition; **don’t have to** means no obligation.',
            ru: '**Must / have to** выражают обязанность, **should** — совет, **might** — вероятность. Не путайте mustn’t (запрет) и don’t have to (нет необходимости).',
          },
          exercisePrompt: {
            question: 'Choose the right modal: "It is Sunday tomorrow, so I ___ wake up early."',
            options: ['don’t have to', 'mustn’t', 'can’t', 'shouldn’t to'],
            correctIndex: 0,
            explanation: 'There is no obligation to wake up early on Sunday, so "don’t have to" is correct.',
          },
        },
        {
          id: 'en-l5',
          title: {
            uz: 'Shart ergash gaplar (Zero, 1st, 2nd, 3rd Conditionals)',
            en: 'Conditionals: Zero, First, Second & Third',
            ru: 'Условные предложения всех типов',
          },
          type: 'text',
          durationMinutes: 21,
          summary: {
            uz: 'Haqiqiy va xayoliy vaziyatlarni ingliz tilida to‘g‘ri qurish.',
            en: 'Accurate structures for facts, likely futures, and hypotheticals.',
            ru: 'Построение реальных и нереальных условий.',
          },
          content: {
            uz: '- **Zero**: If + Present, Present (*If water reaches 100°C, it boils.*)\n- **First**: If + Present, will + V1 (*If you study, you will pass.*)\n- **Second**: If + Past Simple, would + V1 (*If I had time, I would travel.*)\n- **Third**: If + Past Perfect, would have + V3 (*If she had left earlier, she would have caught the train.*)',
            en: '- **Zero**: general truths\n- **First**: real future possibility\n- **Second**: unreal present/future\n- **Third**: unreal past regret or reflection',
            ru: 'Zero — факты, First — реальное будущее, Second — воображаемое настоящее, Third — нереальное прошлое.',
          },
          exercisePrompt: {
            question: 'If he ___ earlier, he would have caught the bus.',
            options: ['had left', 'left', 'would leave', 'leaves'],
            correctIndex: 0,
            explanation: 'Third Conditional uses "If + had + V3" with "would have + V3".',
          },
        },
        {
          id: 'en-l6',
          title: {
            uz: 'Passive Voice va Reported Speech',
            en: 'Passive Voice & Reported Speech',
            ru: 'Страдательный залог и косвенная речь',
          },
          type: 'exercise',
          durationMinutes: 20,
          summary: {
            uz: 'Gapni majhul nisbatga va o‘zlashtirma gapga aylantirish qoidalari.',
            en: 'Transforming active sentences and backshifting tenses accurately.',
            ru: 'Правила образования Passive Voice и согласования времён.',
          },
          content: {
            uz: '**Passive Voice**: `be + V3 (past participle)`.\n- Active: *The committee approved the report.*\n- Passive: *The report was approved by the committee.*\n\n**Reported Speech**: zamon bir qadam orqaga suriladi (Present → Past, will → would).',
            en: 'Use **Passive Voice** when the action matters more than the doer: `subject + be + V3`.\nUse **Reported Speech** with tense backshifting: *“I am ready” → He said he was ready.*',
            ru: 'В Passive Voice используется `be + V3`. В косвенной речи времена сдвигаются на шаг назад.',
          },
          exercisePrompt: {
            question: 'Passive form of "Millions of learners use BoEdu every day":',
            options: [
              'BoEdu is used by millions of learners every day.',
              'BoEdu was used by millions of learners every day.',
              'BoEdu uses by millions of learners every day.',
              'BoEdu is using by millions of learners every day.',
            ],
            correctIndex: 0,
            explanation: 'Present Simple active becomes "is/are + V3" in passive.',
          },
        },
        {
          id: 'en-l7',
          title: {
            uz: 'Akademik o‘qish va insho tuzilishi (IELTS / CEFR)',
            en: 'Academic Reading & Essay Structure',
            ru: 'Академическое чтение и структура эссе',
          },
          type: 'pdf',
          durationMinutes: 23,
          summary: {
            uz: 'Skimming, scanning va 4 qismli aniq insho rejasi.',
            en: 'Skimming, scanning, thesis statements, and coherent paragraphs.',
            ru: 'Техники skimming/scanning и план эссе на 4 абзаца.',
          },
          content: {
            uz: 'Samarali akademik insho tuzilishi:\n1. **Introduction**: mavzuni tanishtirish + Thesis Statement.\n2. **Body Paragraph 1**: birinchi asosiy dalil + misol.\n3. **Body Paragraph 2**: ikkinchi dalil yoki qarshi fikr tahlili.\n4. **Conclusion**: asosiy fikrni qisqa xulosalash.',
            en: 'Every high-scoring essay follows a clear four-part blueprint: Introduction (with thesis), Body 1 (Point + Example), Body 2 (Point + Explanation), and Conclusion.',
            ru: 'Структура академического эссе: введение с тезисом, два аргументированных абзаца и краткий вывод.',
          },
          exercisePrompt: {
            question: 'Which reading technique helps you find a specific date or number quickly?',
            options: ['Scanning', 'Summarizing', 'Paraphrasing', 'Translating word-by-word'],
            correctIndex: 0,
            explanation: 'Scanning searches rapidly for specific facts like names, dates, or figures.',
          },
        },
      ],
    },
  ],

  'informatika-va-algoritmlar': [
    {
      id: 'sec-inf-2',
      title: {
        uz: '2-bo‘lim: Mantiq, saralash va murakkablik',
        en: 'Module 2: Logic, Sorting & Complexity',
        ru: 'Модуль 2: Логика, сортировка и сложность',
      },
      lessons: [
        {
          id: 'inf-l4',
          title: {
            uz: 'Bul mantiqi va rostlik jadvallari',
            en: 'Boolean Logic & Truth Tables',
            ru: 'Булева логика и таблицы истинности',
          },
          type: 'text',
          durationMinutes: 16,
          summary: {
            uz: 'AND, OR, NOT, XOR operatorlari va De Morgan qonunlari.',
            en: 'AND, OR, NOT, XOR gates and De Morgan’s laws.',
            ru: 'Операции И, ИЛИ, НЕ, XOR и законы де Моргана.',
          },
          content: {
            uz: 'De Morgan qonunlari mantiqiy ifodalarni soddalashtiradi:\n\n- $\\neg(A \\land B) = \\neg A \\lor \\neg B$\n- $\\neg(A \\lor B) = \\neg A \\land \\neg B$\n\nBu qoida dasturlashdagi `if` shartlarini aniqroq yozishda ham keng qo‘llaniladi.',
            en: 'De Morgan’s laws simplify complex boolean conditions:\n\n- `!(A && B) == (!A || !B)`\n- `!(A || B) == (!A && !B)`',
            ru: 'Законы де Моргана: `!(A && B) = !A || !B` и `!(A || B) = !A && !B`.',
          },
          exercisePrompt: {
            question: 'Agar $A = 1$ va $B = 0$ bo‘lsa, $(A \\text{ AND } B) \\text{ OR } (\\text{NOT } B)$ natijasi nechaga teng?',
            options: ['1 (True)', '0 (False)', '2', 'Aniqlanmagan'],
            correctIndex: 0,
            explanation: '$1 \\text{ AND } 0 = 0$, $\\text{NOT } 0 = 1$, $0 \\text{ OR } 1 = 1$.',
          },
        },
        {
          id: 'inf-l5',
          title: {
            uz: 'Saralash algoritmlari: Bubble, Merge va Quick Sort',
            en: 'Sorting Algorithms: Bubble, Merge & Quick Sort',
            ru: 'Алгоритмы сортировки: Bubble, Merge, Quick Sort',
          },
          type: 'text',
          durationMinutes: 25,
          summary: {
            uz: 'Ma’lumotlarni tartiblash usullari va ularning tezligi.',
            en: 'Comparing quadratic vs divide-and-conquer sorting performance.',
            ru: 'Сравнение квадратичной сортировки и метода «разделяй и властвуй».',
          },
          content: {
            uz: '| Algoritm | O‘rtacha murakkablik | Xotira |\n|---|---|---|\n| Bubble Sort | $O(n^2)$ | $O(1)$ |\n| Merge Sort | $O(n \\log n)$ | $O(n)$ |\n| Quick Sort | $O(n \\log n)$ | $O(\\log n)$ |\n\nKatta massivlarda Merge va Quick Sort minglab marta tezroq ishlaydi.',
            en: 'Merge Sort and Quick Sort use divide-and-conquer to run in $O(n \\log n)$ average time, outperforming Bubble Sort’s $O(n^2)$.',
            ru: 'Merge Sort и Quick Sort работают за $O(n \\log n)$, значительно быстрее Bubble Sort ($O(n^2)$).',
          },
          exercisePrompt: {
            question: 'Merge Sort algoritmining eng yomon holatdagi vaqt murakkabligi qancha?',
            options: ['$O(n \\log n)$', '$O(n^2)$', '$O(n)$', '$O(\\log n)$'],
            correctIndex: 0,
            explanation: 'Merge Sort har doim massivni teng ikkiga bo‘lgani uchun barcha holatlarda $O(n \\log n)$.',
          },
        },
        {
          id: 'inf-l6',
          title: {
            uz: 'Big-O murakkablik va ma’lumot tuzilmalari',
            en: 'Big-O Notation & Core Data Structures',
            ru: 'Нотация Big-O и базовые структуры данных',
          },
          type: 'exercise',
          durationMinutes: 20,
          summary: {
            uz: 'Stek (LIFO), navbat (FIFO) va xesh-jadvallar.',
            en: 'Stacks, queues, hash maps, and asymptotic growth.',
            ru: 'Стек (LIFO), очередь (FIFO) и хеш-таблицы.',
          },
          content: {
            uz: '- **Stack (Stek)**: oxirgi kirgan birinchi chiqadi (LIFO).\n- **Queue (Navbat)**: birinchi kirgan birinchi chiqadi (FIFO).\n- **Hash Map**: kalit bo‘yicha o‘rtacha $O(1)$ tezlikda qidiruv.',
            en: '- **Stack (LIFO)**: last in, first out (e.g., undo history).\n- **Queue (FIFO)**: first in, first out (e.g., print spooling).\n- **Hash Table**: average $O(1)$ lookup by key.',
            ru: 'Стек работает по принципу LIFO, очередь — FIFO, хеш-таблица даёт поиск за $O(1)$.',
          },
          exercisePrompt: {
            question: 'Brauzerning "Back" (Orqaga) tugmasi qaysi ma’lumot tuzilmasi asosida ishlaydi?',
            options: ['Stack (Stek)', 'Queue (Navbat)', 'Binary Tree', 'Linked Array'],
            correctIndex: 0,
            explanation: 'Oxirgi ochilgan sahifa birinchi bo‘lib yopiladi (LIFO — Stack).',
          },
        },
      ],
    },
  ],

  'fizika-mexanika-va-optika': [
    {
      id: 'sec-phy-2',
      title: {
        uz: '2-bo‘lim: Energiya, elektr va to‘lqinlar',
        en: 'Module 2: Energy, Electricity & Waves',
        ru: 'Модуль 2: Энергия, электричество и волны',
      },
      lessons: [
        {
          id: 'phy-l3',
          title: {
            uz: 'Kinematika: tekis tezlanuvchan harakat',
            en: 'Kinematics: Accelerated Motion Equations',
            ru: 'Кинематика: равноускоренное движение',
          },
          type: 'text',
          durationMinutes: 19,
          summary: {
            uz: 'Tezlik, tezlanish va bosib o‘tilgan yo‘l formulalari.',
            en: 'Velocity, acceleration, and displacement equations.',
            ru: 'Формулы скорости, ускорения и перемещения.',
          },
          content: {
            uz: 'Asosiy kinematika tenglamalari:\n\n$$v = v_0 + at, \\qquad S = v_0 t + \\frac{at^2}{2}, \\qquad v^2 - v_0^2 = 2aS$$',
            en: 'Core kinematics formulas under constant acceleration $a$:\n\n$$v = v_0 + at, \\qquad S = v_0 t + \\frac{at^2}{2}, \\qquad v^2 - v_0^2 = 2aS$$',
            ru: 'Основные уравнения: $v = v_0 + at$, $S = v_0 t + \\frac{at^2}{2}$, $v^2 - v_0^2 = 2aS$.',
          },
          exercisePrompt: {
            question: 'Tinch holatdan $2\\ \\text{m/s}^2$ tezlanish bilan harakatlangan jism $5\\ \\text{s}$ da necha metr yo‘l bosadi?',
            options: ['25 m', '10 m', '50 m', '20 m'],
            correctIndex: 0,
            explanation: '$S = \\frac{at^2}{2} = \\frac{2 \\cdot 25}{2} = 25\\ \\text{m}$.',
          },
        },
        {
          id: 'phy-l4',
          title: {
            uz: 'Energiya va impulsning saqlanish qonunlari',
            en: 'Conservation of Energy & Momentum',
            ru: 'Законы сохранения энергии и импульса',
          },
          type: 'text',
          durationMinutes: 20,
          summary: {
            uz: 'Kinetik, potensial energiya va to‘qnashuvlar tahlili.',
            en: 'Kinetic/potential energy and elastic/inelastic collisions.',
            ru: 'Кинетическая и потенциальная энергия, импульс тела.',
          },
          content: {
            uz: '$$E_k = \\frac{mv^2}{2}, \\qquad E_p = mgh, \\qquad p = mv$$\n\nYopiq sistemada to‘liq mexanik energiya (ishqalanishsiz) va umumiy impuls o‘zgarmas qoladi.',
            en: 'In an isolated system without friction, total mechanical energy $E_k + E_p$ and total momentum $\\sum mv$ remain constant.',
            ru: 'В замкнутой системе без трения сохраняются механическая энергия и суммарный импульс.',
          },
          exercisePrompt: {
            question: 'Massasi $2\\ \\text{kg}$ bo‘lgan jism $4\\ \\text{m/s}$ tezlikda harakatlansa, kinetik energiyasi qancha?',
            options: ['16 J', '8 J', '32 J', '4 J'],
            correctIndex: 0,
            explanation: '$E_k = \\frac{2 \\cdot 4^2}{2} = 16\\ \\text{J}$.',
          },
        },
        {
          id: 'phy-l5',
          title: {
            uz: 'O‘zgarmas tok va Om qonuni',
            en: 'Direct Current & Ohm’s Law',
            ru: 'Постоянный ток и закон Ома',
          },
          type: 'exercise',
          durationMinutes: 18,
          summary: {
            uz: 'Ketma-ket va parallel ulanish, quvvat formulasi.',
            en: 'Series vs parallel resistors and electrical power.',
            ru: 'Последовательное и параллельное соединение, мощность.',
          },
          content: {
            uz: 'Om qonuni: $I = \\frac{U}{R}$.\n- Ketma-ket ulanishda: $R_{um} = R_1 + R_2$.\n- Parallel ulanishda: $\\frac{1}{R_{um}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.\n- Elektr quvvati: $P = U \\cdot I = I^2 R$.',
            en: 'Ohm’s Law: $I = U/R$. Series resistance adds linearly; parallel resistance combines via reciprocals. Power is $P = UI$.',
            ru: 'Закон Ома: $I = U/R$. Мощность тока: $P = UI = I^2 R$.',
          },
          exercisePrompt: {
            question: 'Kuchlanish $12\\ \\text{V}$, qarshilik $4\\ \\Omega$ bo‘lsa, tok kuchi nechaga teng?',
            options: ['3 A', '48 A', '0.33 A', '8 A'],
            correctIndex: 0,
            explanation: '$I = \\frac{12}{4} = 3\\ \\text{A}$.',
          },
        },
        {
          id: 'phy-l6',
          title: {
            uz: 'To‘lqinlar va geometrik optika asoslari',
            en: 'Waves & Geometric Optics',
            ru: 'Волны и основы геометрической оптики',
          },
          type: 'text',
          durationMinutes: 17,
          summary: {
            uz: 'Chastota, to‘lqin uzunligi, qaytish va sinish qonuni.',
            en: 'Wave speed equation, reflection, and Snell’s refraction law.',
            ru: 'Длина волны, частота, отражение и преломление света.',
          },
          content: {
            uz: 'To‘lqin tezligi: $v = \\lambda \\cdot f$.\n\nYorug‘likning qaytish qonuni: tushish burchagi qaytish burchagiga teng ($\\alpha = \\beta$). Sinish qonuni (Snellius): $n_1 \\sin \\alpha = n_2 \\sin \\gamma$.',
            en: 'Wave speed satisfies $v = \\lambda f$. Light obeys $\\theta_i = \\theta_r$ for reflection and $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$ for refraction.',
            ru: 'Скорость волны $v = \\lambda f$. Закон Снеллиуса: $n_1 \\sin\\alpha = n_2 \\sin\\gamma$.',
          },
        },
        {
          id: 'phy-l7',
          title: {
            uz: 'Termodinamika va ideal gaz qonuni',
            en: 'Thermodynamics & Ideal Gas Law',
            ru: 'Термодинамика и уравнение идеального газа',
          },
          type: 'resource',
          durationMinutes: 19,
          summary: {
            uz: 'Mendeleyev-Klapeyron tenglamasi va izojarayonlar.',
            en: 'PV = nRT and isothermal, isobaric, isochoric processes.',
            ru: 'Уравнение $PV = \\nu RT$ и изопроцессы.',
          },
          content: {
            uz: 'Ideal gaz holat tenglamasi:\n\n$$PV = nRT$$\n\nTermodinamikaning 1-qonuni: gazga berilgan issiqlik miqdori uning ichki energiyasini oshirishga va tashqi ish bajarishga sarflanadi: $Q = \\Delta U + A$.',
            en: 'Ideal gas law: $PV = nRT$. First law of thermodynamics: $Q = \\Delta U + W$.',
            ru: 'Уравнение Менделеева–Клапейрона: $PV = \\nu RT$. Первый закон: $Q = \\Delta U + A$.',
          },
        },
      ],
    },
  ],

  'kimyo-umumiy-asoslar': [
    {
      id: 'sec-chm-2',
      title: {
        uz: '2-bo‘lim: Stexiometriya va reaksiyalar',
        en: 'Module 2: Stoichiometry & Chemical Reactions',
        ru: 'Модуль 2: Стехиометрия и реакции',
      },
      lessons: [
        {
          id: 'chm-l3',
          title: {
            uz: 'Mol tushunchasi va Avogadro soni',
            en: 'The Mole Concept & Avogadro’s Number',
            ru: 'Понятие моля и число Авогадро',
          },
          type: 'text',
          durationMinutes: 18,
          summary: {
            uz: 'Modda miqdori, molyar massa va normal sharoitdagi hajm.',
            en: 'Converting between mass, moles, particles, and STP volume.',
            ru: 'Связь массы, количества вещества и молярного объёма.',
          },
          content: {
            uz: '$$n = \\frac{m}{M} = \\frac{V}{22.4} = \\frac{N}{6.02 \\times 10^{23}}$$\n\nHar qanday gazning $1$ moli normal sharoitda (n.sh.) $22.4$ litr hajm egallaydi.',
            en: 'One mole equals $6.02 \\times 10^{23}$ particles and occupies $22.4\\ \\text{L}$ at STP for ideal gases.',
            ru: '1 моль вещества содержит $6.02 \\times 10^{23}$ частиц; молярный объём газа при н.у. равен $22.4$ л.',
          },
          exercisePrompt: {
            question: '$36\\ \\text{g}$ suv ($\\text{H}_2\\text{O}$, $M = 18\\ \\text{g/mol}$) necha molga teng?',
            options: ['2 mol', '1 mol', '3 mol', '0.5 mol'],
            correctIndex: 0,
            explanation: '$n = 36 / 18 = 2\\ \\text{mol}$.',
          },
        },
        {
          id: 'chm-l4',
          title: {
            uz: 'Kislotalar, asoslar va pH shkalasi',
            en: 'Acids, Bases & the pH Scale',
            ru: 'Кислоты, основания и шкала pH',
          },
          type: 'text',
          durationMinutes: 16,
          summary: {
            uz: 'Neytrallanish reaksiyasi va indikatorlar rangi.',
            en: 'Acidity, alkalinity, indicators, and neutralization.',
            ru: 'Реакции нейтрализации и водородный показатель pH.',
          },
          content: {
            uz: 'pH shkalasi $0$ dan $14$ gacha bo‘ladi:\n- $\\text{pH} < 7$: kislotali muhit\n- $\\text{pH} = 7$: neytral muhit (toza suv)\n- $\\text{pH} > 7$: ishqoriy muhit\n\nKislota + Asos $\\rightarrow$ Tuz + Suv.',
            en: 'pH < 7 is acidic, pH = 7 is neutral, and pH > 7 is basic. Neutralization produces salt and water.',
            ru: 'pH < 7 — кислая среда, pH = 7 — нейтральная, pH > 7 — щелочная.',
          },
          exercisePrompt: {
            question: 'pH qiymati $3$ ga teng bo‘lgan eritma qanday muhitga ega?',
            options: ['Kislotali', 'Ishqoriy', 'Neytral', 'Gazsimon'],
            correctIndex: 0,
            explanation: '$3 < 7$ bo‘lgani uchun eritma kislotali.',
          },
        },
        {
          id: 'chm-l5',
          title: {
            uz: 'Kimyoviy bog‘lanish turlari',
            en: 'Chemical Bonding: Ionic, Covalent & Metallic',
            ru: 'Типы химической связи',
          },
          type: 'text',
          durationMinutes: 17,
          summary: {
            uz: 'Ionli, kovalent qutbli va qutbsiz bog‘lar farqi.',
            en: 'Comparing electron transfer vs electron sharing.',
            ru: 'Ионная, ковалентная полярная и неполярная связи.',
          },
          content: {
            uz: '- **Ionli bog‘**: metall + metallmas ($\\text{NaCl}$).\n- **Kovalent qutbli**: turli metallmaslar ($\\text{HCl}, \\text{H}_2\\text{O}$).\n- **Kovalent qutbsiz**: bir xil metallmaslar ($\\text{O}_2, \\text{N}_2$).',
            en: 'Ionic bonds transfer electrons (e.g., NaCl); covalent bonds share electrons (polar in H₂O, nonpolar in O₂).',
            ru: 'Ионная связь возникает между металлом и неметаллом, ковалентная — за счёт общих электронных пар.',
          },
        },
        {
          id: 'chm-l6',
          title: {
            uz: 'Oksidlanish-qaytarilish va organik kimyo kirish',
            en: 'Redox Reactions & Intro to Organic Chemistry',
            ru: 'ОВР и введение в органическую химию',
          },
          type: 'exercise',
          durationMinutes: 20,
          summary: {
            uz: 'Oksidlanish darajasini aniqlash va alkanlar sinfi.',
            en: 'Tracking electron transfer and homologous alkane series.',
            ru: 'Степени окисления и гомологический ряд алканов.',
          },
          content: {
            uz: 'Oksidlanish — elektron berish, qaytarilish — elektron qabul qilish.\n\nAlkanlarning umumiy formulasi: $C_nH_{2n+2}$ (metan $\\text{CH}_4$, etan $\\text{C}_2\\text{H}_6$, propan $\\text{C}_3\\text{H}_8$).',
            en: 'Oxidation is loss of electrons; reduction is gain of electrons. Alkanes follow $C_nH_{2n+2}$.',
            ru: 'Окисление — отдача электронов, восстановление — приём. Общая формула алканов: $C_nH_{2n+2}$.',
          },
        },
      ],
    },
  ],

  'ona-tili-va-adabiyot': [
    {
      id: 'sec-uz-2',
      title: {
        uz: '2-bo‘lim: Sintaksis, imlo va mumtoz meros',
        en: 'Module 2: Syntax, Spelling & Classical Heritage',
        ru: 'Модуль 2: Синтаксис, орфография и классика',
      },
      lessons: [
        {
          id: 'uz-l3',
          title: {
            uz: 'Gap bo‘laklari va sintaktik tahlil',
            en: 'Sentence Structure & Syntactic Analysis',
            ru: 'Члены предложения и синтаксический разбор',
          },
          type: 'text',
          durationMinutes: 17,
          summary: {
            uz: 'Ega, kesim, to‘ldiruvchi, aniqlovchi va hol.',
            en: 'Primary and secondary parts of Uzbek sentences.',
            ru: 'Главные и второстепенные члены узбекского предложения.',
          },
          content: {
            uz: 'Gapning **bosh bo‘laklari**: ega (*kim? nima?*) va kesim (*nima qildi? qanday?*).\n\n**Ikkinchi darajali bo‘laklar**: to‘ldiruvchi, aniqlovchi va hol. O‘zbek tilida kesim odatda gap oxirida keladi (SOV tartibi).',
            en: 'Uzbek sentences normally follow Subject–Object–Verb (SOV) order with primary parts (ega, kesim) and modifiers.',
            ru: 'В узбекском предложении сказуемое (kesim) обычно стоит в конце (порядок SOV).',
          },
          exercisePrompt: {
            question: '“Talabalar kutubxonada yangi kitob o‘qidilar” gapidagi kesim qaysi?',
            options: ['o‘qidilar', 'talabalar', 'kutubxonada', 'kitob'],
            correctIndex: 0,
            explanation: '“Nima qildilar?” so‘rog‘iga javob beruvchi bosh bo‘lak — “o‘qidilar”.',
          },
        },
        {
          id: 'uz-l4',
          title: {
            uz: 'Imlo qoidalari va tinish belgilari',
            en: 'Orthography & Punctuation Rules',
            ru: 'Правила орфографии и пунктуации',
          },
          type: 'exercise',
          durationMinutes: 16,
          summary: {
            uz: 'Tutuq belgisi, o‘/g‘ harflari va qo‘shma so‘zlar imlosi.',
            en: 'Correct usage of apostrophes, vowels, and compound words.',
            ru: 'Употребление апострофа, букв o‘/g‘ и слитного написания.',
          },
          content: {
            uz: '- Tutuq belgisi (`’`) ma’noni farqlashda ishlatiladi: *she’r / sher*, *ma’no*, *ta’lim*.\n- Unlilar va `o‘`, `g‘` harflari o‘q belgisi (`‘`) bilan yoziladi: *o‘quvchi, g‘alaba*.',
            en: 'Uzbek Latin orthography distinguishes the modifier letters `o‘`, `g‘` from the apostrophe `’` used in Arabic loanwords such as `ta’lim` and `she’r`.',
            ru: 'Важно различать буквы `o‘`, `g‘` и апостроф `’` в словах вроде `ta’lim`, `ma’no`, `she’r`.',
          },
          exercisePrompt: {
            question: 'Qaysi so‘z imloviy jihatdan to‘g‘ri yozilgan?',
            options: ['ta’lim', 'ta‘lim', 'talim', 'ta"lim'],
            correctIndex: 0,
            explanation: '“Ta’lim” so‘zida tutuq belgisi (`’`) ishlatiladi.',
          },
        },
        {
          id: 'uz-l5',
          title: {
            uz: 'Alisher Navoiy hayoti va “Xamsa” asari',
            en: 'Alisher Navoi & the Khamsa Epic Cycle',
            ru: 'Алишер Навои и поэма «Хамса»',
          },
          type: 'text',
          durationMinutes: 22,
          summary: {
            uz: 'Besh doston tarkibi, badiiy san’atlar va g‘azal janri.',
            en: 'Overview of Navoi’s five epics and classical literary devices.',
            ru: 'Пять поэм «Хамсы» и художественное наследие Навои.',
          },
          content: {
            uz: '“Xamsa” (1483–1485) besh dostondan iborat:\n1. *Hayrat ul-abror*\n2. *Farhod va Shirin*\n3. *Layli va Majnun*\n4. *Sab’ai sayyor*\n5. *Saddi Iskandariy*',
            en: 'Completed between 1483 and 1485 in Chagatai Turkic, Navoi’s *Khamsa* comprises five monumental epic poems.',
            ru: '«Хамса» Навои состоит из пяти поэм, написанных на староузбекском (чагатайском) языке.',
          },
        },
        {
          id: 'uz-l6',
          title: {
            uz: 'Zamonaviy o‘zbek nasri va she’riyati',
            en: 'Modern Uzbek Prose & Poetry',
            ru: 'Современная узбекская проза и поэзия',
          },
          type: 'text',
          durationMinutes: 18,
          summary: {
            uz: 'Abdulla Qodiriy, Oybek, Erkin Vohidov va Abdulla Oripov ijodi.',
            en: 'Key authors and masterpieces of 20th-century Uzbek literature.',
            ru: 'Творчество Абдуллы Кадыри, Ойбека и классиков XX века.',
          },
          content: {
            uz: 'O‘zbek romanchiligining asoschisi Abdulla Qodiriyning **“O‘tkan kunlar”** romani milliy adabiyotning eng yorqin durdonalaridan biridir. XX asr she’riyatida esa Erkin Vohidov va Abdulla Oripov ijodi alohida o‘rin tutadi.',
            en: 'Abdulla Qodiriy’s *Bygone Days* (*O‘tkan kunlar*) pioneered the modern Uzbek novel, while poets like Erkin Vohidov and Abdulla Oripov shaped contemporary verse.',
            ru: 'Роман Абдуллы Кадыри «Минувшие дни» положил начало современному узбекскому роману.',
          },
        },
      ],
    },
  ],

  'python-dasturlash-asoslari': [
    {
      id: 'sec-py-2',
      title: {
        uz: '2-bo‘lim: Funksiyalar, fayllar va OOP',
        en: 'Module 2: Functions, Files & OOP',
        ru: 'Модуль 2: Функции, файлы и ООП',
      },
      lessons: [
        {
          id: 'py-l3',
          title: {
            uz: 'Funksiyalar, parametrlar va return',
            en: 'Functions, Arguments & Return Values',
            ru: 'Функции, аргументы и return',
          },
          type: 'text',
          durationMinutes: 20,
          summary: {
            uz: 'Kodni qayta ishlatish va toza modul arxitekturasi.',
            en: 'Reusable logic, default parameters, and scope.',
            ru: 'Повторное использование кода и области видимости.',
          },
          content: {
            uz: '```python\ndef ortacha(sonlar):\n    return sum(sonlar) / len(sonlar)\n\nprint(ortacha([80, 90, 100]))  # 90.0\n```',
            en: '```python\ndef average(nums):\n    return sum(nums) / len(nums)\n\nprint(average([80, 90, 100]))  # 90.0\n```',
            ru: '```python\ndef average(nums):\n    return sum(nums) / len(nums)\n```',
          },
          exercisePrompt: {
            question: 'Python tilida funksiya e’lon qilish uchun qaysi kalit so‘z ishlatiladi?',
            options: ['def', 'function', 'func', 'fn'],
            correctIndex: 0,
            explanation: 'Python tilida funksiyalar `def` kalit so‘zi bilan yaratiladi.',
          },
        },
        {
          id: 'py-l4',
          title: {
            uz: 'Lug‘atlar (dict) va to‘plamlar (set)',
            en: 'Dictionaries & Sets in Python',
            ru: 'Словари (dict) и множества (set)',
          },
          type: 'exercise',
          durationMinutes: 19,
          summary: {
            uz: 'Kalit-qiymat tuzilmasi va takroriy elementlarni olib tashlash.',
            en: 'Fast key-value lookups and unique collections.',
            ru: 'Хранение пар ключ-значение и уникальные элементы.',
          },
          content: {
            uz: '```python\ntalaba = {"ism": "Dilnoza", "ball": 96}\nprint(talaba.get("ism"))\n\nnoyob = set([1, 2, 2, 3, 3])\nprint(noyob)  # {1, 2, 3}\n```',
            en: '```python\nstudent = {"name": "Dilnoza", "score": 96}\nunique = {1, 2, 2, 3}\n```',
            ru: 'Словарь `dict` хранит пары ключ:значение, а `set` автоматически удаляет дубликаты.',
          },
        },
        {
          id: 'py-l5',
          title: {
            uz: 'Fayllar va xatoliklarni boshqarish (try/except)',
            en: 'File I/O & Exception Handling',
            ru: 'Работа с файлами и try/except',
          },
          type: 'text',
          durationMinutes: 18,
          summary: {
            uz: 'with open() kontekst menejeri va xavfsiz xatolik ushlash.',
            en: 'Safe file reading and graceful error recovery.',
            ru: 'Безопасное чтение файлов и перехват исключений.',
          },
          content: {
            uz: '```python\ntry:\n    son = int(input("Son: "))\n    print(100 / son)\nexcept (ValueError, ZeroDivisionError):\n    print("To‘g‘ri nol bo‘lmagan son kiriting.")\n```',
            en: '```python\ntry:\n    x = int(raw)\n    print(100 / x)\nexcept (ValueError, ZeroDivisionError):\n    print("Please enter a non-zero integer.")\n```',
            ru: 'Конструкция `try / except` защищает программу от аварийного завершения.',
          },
        },
        {
          id: 'py-l6',
          title: {
            uz: 'OOP asoslari: class, __init__ va metodlar',
            en: 'OOP Basics: Classes & Objects',
            ru: 'Основы ООП: классы и объекты',
          },
          type: 'text',
          durationMinutes: 24,
          summary: {
            uz: 'Obyektga yo‘naltirilgan dasturlash tamoyillari.',
            en: 'Encapsulation, constructors, and instance methods.',
            ru: 'Инкапсуляция, конструктор `__init__` и методы.',
          },
          content: {
            uz: '```python\nclass Kurs:\n    def __init__(self, nomi, darslar):\n        self.nomi = nomi\n        self.darslar = darslar\n\n    def malumot(self):\n        return f"{self.nomi}: {self.darslar} dars"\n```',
            en: '```python\nclass Course:\n    def __init__(self, title, lessons):\n        self.title = title\n        self.lessons = lessons\n```',
            ru: 'Классы объединяют данные (атрибуты) и поведение (методы) в едином шаблоне.',
          },
        },
      ],
    },
  ],

  'biologiya-genetika-va-hujayra': [
    {
      id: 'sec-bio-2',
      title: {
        uz: '2-bo‘lim: Bo‘linish, genetika va anatomiya',
        en: 'Module 2: Division, Genetics & Anatomy',
        ru: 'Модуль 2: Деление клетки, генетика и анатомия',
      },
      lessons: [
        {
          id: 'bio-l3',
          title: {
            uz: 'Mitoz va meyoz: asosiy farqlar',
            en: 'Mitosis vs Meiosis',
            ru: 'Митоз и мейоз: ключевые различия',
          },
          type: 'text',
          durationMinutes: 19,
          summary: {
            uz: 'Somatik hujayralar va gametalar hosil bo‘lishi.',
            en: 'Chromosome numbers across growth and gamete formation.',
            ru: 'Деление соматических и половых клеток.',
          },
          content: {
            uz: '- **Mitoz**: $1$ diploid hujayradan $2$ ta bir xil diploid ($2n$) hujayra hosil bo‘ladi.\n- **Meyoz**: $1$ diploid hujayradan $4$ ta gaploid ($n$) jinsiy hujayra (gameta) hosil bo‘ladi.',
            en: 'Mitosis creates 2 identical diploid ($2n$) cells for growth; meiosis creates 4 genetically diverse haploid ($n$) gametes.',
            ru: 'Митоз даёт 2 диплоидные клетки, мейоз — 4 гаплоидные гаметы.',
          },
          exercisePrompt: {
            question: 'Meyoz natijasida bitta hujayradan nechta gaploid hujayra hosil bo‘ladi?',
            options: ['4 ta', '2 ta', '8 ta', '1 ta'],
            correctIndex: 0,
            explanation: 'Meyoz ikki bosqichli bo‘linish natijasida 4 ta gaploid hujayra beradi.',
          },
        },
        {
          id: 'bio-l4',
          title: {
            uz: 'Fotosintez va hujayra nafasi',
            en: 'Photosynthesis & Cellular Respiration',
            ru: 'Фотосинтез и клеточное дыхание',
          },
          type: 'text',
          durationMinutes: 17,
          summary: {
            uz: 'Xloroplastlarda yorug‘lik energiyasini glyukozaga aylantirish.',
            en: 'Energy transformation in chloroplasts and mitochondria.',
            ru: 'Преобразование энергии в хлоропластах и митохондриях.',
          },
          content: {
            uz: 'Fotosintez umumiy tenglamasi:\n\n$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{yorug‘lik}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$',
            en: 'Photosynthesis stores light energy in glucose inside chloroplasts; respiration releases ATP in mitochondria.',
            ru: 'Фотосинтез синтезирует глюкозу и кислород из углекислого газа и воды на свету.',
          },
        },
        {
          id: 'bio-l5',
          title: {
            uz: 'Mendel qonunlari va genetika masalalari',
            en: 'Mendelian Genetics & Punnett Squares',
            ru: 'Законы Менделя и решётка Пеннета',
          },
          type: 'exercise',
          durationMinutes: 22,
          summary: {
            uz: 'Monoduragay va diduragay chatishtirish nisbatlari.',
            en: 'Predicting dominant/recessive ratios accurately.',
            ru: 'Расщепление признаков 3:1 и 1:2:1.',
          },
          content: {
            uz: 'Ikki geterozigota ($Aa \\times Aa$) chatishtirilganda:\n- Genotip nisbati: $1\\ AA : 2\\ Aa : 1\\ aa$\n- Fenotip nisbati: $3$ dominant $: 1$ retsessiv.',
            en: 'Crossing $Aa \\times Aa$ yields a $1:2:1$ genotype ratio and a $3:1$ phenotype ratio.',
            ru: 'При скрещивании $Aa \\times Aa$ по фенотипу получается расщепление $3:1$.',
          },
          exercisePrompt: {
            question: '$Aa \\times Aa$ chatishtirishda retsessiv ($aa$) avlod ulushi necha foiz?',
            options: ['25%', '50%', '75%', '100%'],
            correctIndex: 0,
            explanation: '4 ta ehtimoldan 1 tasi $aa$, ya’ni $25\\%$.',
          },
        },
        {
          id: 'bio-l6',
          title: {
            uz: 'Inson anatomiyasi: qon aylanish tizimi',
            en: 'Human Anatomy: Cardiovascular System',
            ru: 'Анатомия человека: кровеносная система',
          },
          type: 'text',
          durationMinutes: 16,
          summary: {
            uz: 'Katta va kichik qon aylanish doiralari, yurak tuzilishi.',
            en: 'Heart chambers, arteries, veins, and gas exchange.',
            ru: 'Строение сердца и круги кровообращения.',
          },
          content: {
            uz: 'Inson yuragi **4 kamerali** (2 bo‘lmacha va 2 qorincha). **Arteriyalar** qonni yurakdan olib ketadi, **venalar** esa yurakka qaytaradi.',
            en: 'The human heart has four chambers. Arteries carry blood away from the heart; veins return blood to it.',
            ru: 'Сердце человека четырёхкамерное. Артерии несут кровь от сердца, вены — к сердцу.',
          },
        },
      ],
    },
  ],
};

export const EXTRA_COURSES: CourseItem[] = [
  {
    id: 'ozbekiston-va-jahon-tarixi',
    slug: 'ozbekiston-va-jahon-tarixi',
    title: {
      uz: 'O‘zbekiston va jahon tarixi: asosiy bosqichlar',
      en: 'Uzbekistan & World History: Key Eras',
      ru: 'История Узбекистана и мира: ключевые эпохи',
    },
    shortDescription: {
      uz: 'Qadimgi sivilizatsiyalar, Temuriylar Renessansi, Jadidchilik va zamonaviy tarix.',
      en: 'Ancient Silk Road states, Timurid Renaissance, Jadids, and modern history.',
      ru: 'Древние цивилизации, эпоха Темуридов, джадидизм и современность.',
    },
    description: {
      uz: 'DTM va tarix olimpiadalariga tayyorlanuvchilar uchun muhim sanalar, shaxslar va sabab-oqibat tahlilini birlashtirgan bepul kurs.',
      en: 'A structured history course connecting dates, historical figures, and cause-effect understanding.',
      ru: 'Структурированный бесплатный курс по ключевым датам, личностям и событиям истории.',
    },
    category: 'history',
    difficulty: 'beginner',
    language: 'uz',
    durationHours: 10,
    lessonCount: 6,
    rating: 4.9,
    enrolledCount: 1640,
    thumbnailUrl: '/src/assets/images/about_campus_study_1797660050125.jpg',
    thumbnailTone: 'navy',
    author: 'BoEdu Tarix Bo‘limi',
    objectives: {
      uz: ['Muhim tarixiy davrlar xronologiyasini tushunish', 'Amir Temur va Temuriylar madaniyatini tahlil qilish'],
      en: ['Master chronological timelines of Central Asian history', 'Understand global turning points'],
      ru: ['Усвоить хронологию ключевых эпох', 'Понимать роль Ренессанса Темуридов'],
    },
    prerequisites: {
      uz: ['Maktab tarix kursi boshlang‘ich tushunchalari'],
      en: ['General reading comprehension'],
      ru: ['Базовый школьный уровень'],
    },
    createdAtIso: '2026-12-05',
    sections: [
      {
        id: 'sec-his-1',
        title: { uz: '1-bo‘lim: Qadimgi davr va Uyg‘onish', en: 'Module 1: Antiquity & Renaissance', ru: 'Модуль 1: Древность и Ренессанс' },
        lessons: [
          {
            id: 'his-l1',
            title: { uz: 'Qadimgi Baqtriya, So‘g‘d va Xorazm', en: 'Ancient Bactria, Sogdiana & Khorezm', ru: 'Древняя Бактрия, Согд и Хорезм' },
            type: 'text',
            durationMinutes: 16,
            summary: { uz: 'Buyuk Ipak yo‘li chorrahasidagi ilk davlatlar.', en: 'Early Silk Road kingdoms and trade routes.', ru: 'Первые государства на Великом шёлковом пути.' },
            content: {
              uz: 'Markaziy Osiyo hududida miloddan avvalgi ming yillikda Baqtriya, So‘g‘d va Qadimgi Xorazm kabi yirik sivilizatsiya markazlari shakllangan.',
              en: 'Bactria, Sogdiana, and Khorezm flourished as major urban and trade centers along the ancient Silk Road.',
              ru: 'Бактрия, Согд и Хорезм были крупными культурными и торговыми центрами древнего мира.',
            },
          },
          {
            id: 'his-l2',
            title: { uz: 'Somoniylar va Birinchi Uyg‘onish davri', en: 'Samanids & the First Renaissance', ru: 'Саманиды и Первое Возрождение' },
            type: 'text',
            durationMinutes: 19,
            summary: { uz: 'Al-Xorazmiy, Beruniy va Ibn Sino ilm-fan merosi.', en: 'Contributions of Al-Khwarizmi, Biruni, and Avicenna.', ru: 'Наследие аль-Хорезми, Беруни и Ибн Сины.' },
            content: {
              uz: 'IX–XII asrlarda Al-Xorazmiy algebra asoslarini yaratdi, Ibn Sino tibbiyot qonunlarini yozdi, Beruniy esa Yer radiusini yuksak aniqlikda hisobladi.',
              en: 'From the 9th to 12th centuries Central Asian scholars pioneered algebra, medicine, and astronomy.',
              ru: 'В IX–XII веках учёные Средней Азии заложили основы алгебры, медицины и астрономии.',
            },
            exercisePrompt: {
              question: '“Algoritm” atamasi qaysi buyuk alloma nomi bilan bog‘liq?',
              options: ['Muhammad al-Xorazmiy', 'Mirzo Ulug‘bek', 'Ahmad al-Farg‘oniy', 'Abu Ali ibn Sino'],
              correctIndex: 0,
              explanation: 'Lotincha "Algoritmi" nomi Al-Xorazmiy ismidan kelib chiqqan.',
            },
          },
          {
            id: 'his-l3',
            title: { uz: 'Amir Temur davlati va Temuriylar Renessansi', en: 'Amir Temur & the Timurid Renaissance', ru: 'Государство Амира Темура и Ренессанс Темуридов' },
            type: 'text',
            durationMinutes: 20,
            summary: { uz: '1370-yil, Samarqand obodonchiligi va Ulug‘bek rasadxonasi.', en: 'Samarkand architecture and Ulugbek’s observatory.', ru: 'Расцвет Самарканда и обсерватория Улугбека.' },
            content: {
              uz: '1370-yilda Amir Temur markazlashgan davlat tuzdi. Mirzo Ulug‘bek Samarqandda rasadxona qurib, 1018 ta yulduz katalogini (“Ziji jadidi Ko‘ragoniy”) tuzdi.',
              en: 'In 1370 Amir Temur established a vast empire centered on Samarkand. Ulugbek later compiled the Zij-i Sultani catalog of 1,018 stars.',
              ru: 'В 1370 году Амир Темур создал сильное государство со столицей в Самарканде.',
            },
          },
        ],
      },
      {
        id: 'sec-his-2',
        title: { uz: '2-bo‘lim: Yangi va zamonaviy tarix', en: 'Module 2: Modern History', ru: 'Модуль 2: Новая и новейшая история' },
        lessons: [
          {
            id: 'his-l4',
            title: { uz: 'Jadidchilik harakati va ma’rifatparvarlik', en: 'The Jadid Enlightenment Movement', ru: 'Джадидизм и просветительство' },
            type: 'text',
            durationMinutes: 17,
            summary: { uz: 'Mahmudxo‘ja Behbudiy, Munavvarqori va Abdulla Avloniy.', en: 'New-method schools, theater, and press in Turkestan.', ru: 'Школы нового метода, печать и театр в Туркестане.' },
            content: {
              uz: 'Jadidlar yangi usul maktablarini ochib, zamonaviy fanlarni o‘qitish, matbuot va milliy teatrni rivojlantirish orqali jamiyatni taraqqiy ettirishga intilganlar.',
              en: 'The Jadids championed modern education, journalism, and cultural reform across Central Asia.',
              ru: 'Джадиды выступали за современное образование, развитие прессы и национального театра.',
            },
          },
          {
            id: 'his-l5',
            title: { uz: 'Mustaqil O‘zbekistonning asosiy sanalari', en: 'Key Milestones of Independent Uzbekistan', ru: 'Основные вехи независимого Узбекистана' },
            type: 'exercise',
            durationMinutes: 15,
            summary: { uz: '1991-yil 1-sentabr, Konstitutsiya va xalqaro e’tirof.', en: 'Independence Day, Constitution, and national symbols.', ru: 'День независимости, Конституция и государственные символы.' },
            content: {
              uz: '- **1991-yil 31-avgust**: Mustaqillik e’lon qilindi.\n- **1991-yil 18-noyabr**: Davlat bayrog‘i qabul qilindi.\n- **1992-yil 2-mart**: BMTga a’zo bo‘ldi.\n- **1992-yil 8-dekabr**: Konstitutsiya qabul qilindi.',
              en: 'Uzbekistan declared independence in 1991, joined the UN on March 2, 1992, and adopted its Constitution on December 8, 1992.',
              ru: 'Узбекистан обрёл независимость в 1991 году, вступил в ООН 2 марта 1992 года.',
            },
            exercisePrompt: {
              question: 'O‘zbekiston Respublikasi qachon BMTga a’zo bo‘lgan?',
              options: ['1992-yil 2-mart', '1991-yil 1-sentabr', '1992-yil 8-dekabr', '1993-yil 1-yanvar'],
              correctIndex: 0,
              explanation: 'O‘zbekiston 1992-yil 2-mart kuni BMTga to‘laqonli a’zo bo‘ldi.',
            },
          },
          {
            id: 'his-l6',
            title: { uz: 'Jahon tarixidagi burilish nuqtalari', en: 'Turning Points in World History', ru: 'Переломные моменты мировой истории' },
            type: 'resource',
            durationMinutes: 20,
            summary: { uz: 'Sanoat inqilobi, bosmaxona kashfiyoti va raqamli davr.', en: 'From the printing press and Industrial Revolution to the digital era.', ru: 'От книгопечатания и промышленной революции к цифровой эпохе.' },
            content: {
              uz: 'Gutenberg bosmaxonasi (XV asr), bug‘ dvigateli (XVIII asr) va internet (XX asr) insoniyat tarixida bilim tarqalishini keskin tezlashtirgan uch asosiy ixtirodir.',
              en: 'The printing press, steam engine, and internet each multiplied global access to knowledge and productivity.',
              ru: 'Книгопечатание, паровой двигатель и интернет радикально ускорили развитие цивилизации.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'geometriya-va-trigonometriya',
    slug: 'geometriya-va-trigonometriya',
    title: {
      uz: 'Geometriya va trigonometriya intensiv kursi',
      en: 'Geometry & Trigonometry Intensive',
      ru: 'Интенсив по геометрии и тригонометрии',
    },
    shortDescription: {
      uz: 'Uchburchaklar, aylana, yuzalar, trigonometrik ayniyatlar va stereometriya.',
      en: 'Triangles, circles, areas, trigonometric identities, and 3D solids.',
      ru: 'Треугольники, окружности, площади, тригонометрия и стереометрия.',
    },
    description: {
      uz: 'Imtihonlarda eng ko‘p uchraydigan geometriya va trigonometriya masalalarini tezkor usullar bilan yechishni o‘rganing.',
      en: 'Visual intuition and exact formulas for high-frequency exam geometry problems.',
      ru: 'Наглядные методы и точные формулы для экзаменационных задач по геометрии.',
    },
    category: 'mathematics',
    difficulty: 'intermediate',
    language: 'uz',
    durationHours: 11,
    lessonCount: 5,
    rating: 4.8,
    enrolledCount: 1290,
    thumbnailUrl: MATH_IMG,
    thumbnailTone: 'emerald',
    author: 'BoEdu Matematika Bo‘limi',
    objectives: {
      uz: ['Pifagor, sinus va kosinus teoremalarini qo‘llash', 'Hajm va sirt yuzasini aniq hisoblash'],
      en: ['Apply Pythagorean, Sine, and Cosine laws', 'Calculate 2D areas and 3D volumes'],
      ru: ['Применять теоремы Пифагора, синусов и косинусов', 'Находить площади и объёмы тел'],
    },
    prerequisites: {
      uz: ['Asosiy algebra amallari'],
      en: ['Elementary algebra'],
      ru: ['Базовая алгебра'],
    },
    createdAtIso: '2026-12-10',
    sections: [
      {
        id: 'sec-geo-1',
        title: { uz: '1-bo‘lim: Planimetriya va trigonometriya', en: 'Module 1: Plane Geometry & Trig', ru: 'Модуль 1: Планиметрия и тригонометрия' },
        lessons: [
          {
            id: 'geo-l1',
            title: { uz: 'Uchburchaklar va Pifagor teoremasi', en: 'Triangles & the Pythagorean Theorem', ru: 'Треугольники и теорема Пифагора' },
            type: 'text',
            durationMinutes: 18,
            summary: { uz: 'To‘g‘ri burchakli uchburchak va Geron formulasi.', en: 'Right triangles, angles sum, and Heron’s formula.', ru: 'Прямоугольный треугольник и формула Герона.' },
            content: {
              uz: 'To‘g‘ri burchakli uchburchakda: $a^2 + b^2 = c^2$. Ichki burchaklar yig‘indisi har doim $180^\\circ$ ga teng.',
              en: 'For right triangles $a^2 + b^2 = c^2$, and interior angles always sum to $180^\\circ$.',
              ru: 'В прямоугольном треугольнике $a^2 + b^2 = c^2$, сумма углов всегда $180^\\circ$.',
            },
            exercisePrompt: {
              question: 'Katetlari $6$ va $8$ bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasi nechaga teng?',
              options: ['10', '12', '14', '9'],
              correctIndex: 0,
              explanation: '$\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.',
            },
          },
          {
            id: 'geo-l2',
            title: { uz: 'Aylana uzunligi va doira yuzi', en: 'Circle Circumference & Area', ru: 'Длина окружности и площадь круга' },
            type: 'text',
            durationMinutes: 15,
            summary: { uz: 'Radius, diametr, vatar va markaziy burchak.', en: 'Arcs, sectors, and inscribed angles.', ru: 'Сектор, дуга и вписанные углы.' },
            content: {
              uz: '$$C = 2\\pi R, \\qquad S = \\pi R^2$$\n\nIchki chizilgan burchak o‘zi tiralgan yoyning yarmiga teng.',
              en: 'Circumference is $2\\pi R$, area is $\\pi R^2$, and inscribed angles measure half their intercepted arc.',
              ru: 'Длина окружности $2\\pi R$, площадь круга $\\pi R^2$.',
            },
          },
          {
            id: 'geo-l3',
            title: { uz: 'Trigonometrik funksiyalar va asosiy ayniyat', en: 'Trig Functions & Core Identities', ru: 'Тригонометрические функции и тождества' },
            type: 'exercise',
            durationMinutes: 21,
            summary: { uz: '$\\sin^2\\alpha + \\cos^2\\alpha = 1$ va standart burchaklar jadvali.', en: 'Unit circle values for 0°, 30°, 45°, 60°, and 90°.', ru: 'Таблица значений синуса и косинуса и основное тождество.' },
            content: {
              uz: 'Asosiy trigonometrik ayniyat: $\\sin^2\\alpha + \\cos^2\\alpha = 1$.\n\nMashhur qiymatlar: $\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.',
              en: 'Pythagorean trig identity: $\\sin^2\\theta + \\cos^2\\theta = 1$.',
              ru: 'Основное тождество: $\\sin^2\\alpha + \\cos^2\\alpha = 1$.',
            },
            exercisePrompt: {
              question: '$\\sin^2 37^\\circ + \\cos^2 37^\\circ$ ifodaning qiymati nechaga teng?',
              options: ['1', '0', '0.5', '2'],
              correctIndex: 0,
              explanation: 'Ixtiyoriy burchak uchun $\\sin^2\\alpha + \\cos^2\\alpha = 1$.',
            },
          },
          {
            id: 'geo-l4',
            title: { uz: 'Sinuslar va kosinuslar teoremasi', en: 'Law of Sines & Law of Cosines', ru: 'Теоремы синусов и косинусов' },
            type: 'text',
            durationMinutes: 19,
            summary: { uz: 'Ixtiyoriy uchburchakning tomon va burchaklarini topish.', en: 'Solving non-right triangles precisely.', ru: 'Решение произвольных треугольников.' },
            content: {
              uz: '$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$\n\n$$c^2 = a^2 + b^2 - 2ab \\cos C$$',
              en: 'Law of Sines links side lengths to the circumradius $2R$; Law of Cosines generalizes Pythagoras.',
              ru: 'Теорема косинусов обобщает теорему Пифагора для любых треугольников.',
            },
          },
          {
            id: 'geo-l5',
            title: { uz: 'Stereometriya: hajm va sirt yuzasi', en: '3D Geometry: Volume & Surface Area', ru: 'Стереометрия: объёмы и площади поверхностей' },
            type: 'resource',
            durationMinutes: 20,
            summary: { uz: 'Kub, prizma, silindr, konus va shar formulalari.', en: 'Essential solid geometry formulas for exam prep.', ru: 'Формулы объёма призмы, цилиндра, конуса и шара.' },
            content: {
              uz: '- Kub: $V = a^3$\n- Silindr: $V = \\pi R^2 h$\n- Konus: $V = \\frac{1}{3}\\pi R^2 h$\n- Shar: $V = \\frac{4}{3}\\pi R^3$, $S = 4\\pi R^2$',
              en: 'Volume formulas: Cube $a^3$, Cylinder $\\pi r^2 h$, Cone $\\frac{1}{3}\\pi r^2 h$, Sphere $\\frac{4}{3}\\pi r^3$.',
              ru: 'Объём цилиндра $\\pi R^2 h$, конуса $\\frac{1}{3}\\pi R^2 h$, шара $\\frac{4}{3}\\pi R^3$.',
            },
          },
        ],
      },
    ],
  },
];

// Keep SCIENCES_IMG referenced cleanly if needed for future expansions
export const _UNUSED_REF = SCIENCES_IMG;
