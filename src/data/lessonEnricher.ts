import type {
  CourseItem,
  LessonItem,
  LessonQuizQuestion,
  SubjectKey,
  TestQuestion,
} from '../types/boedu';
import { CORE_QUESTION_BANK } from './questionBank';

const CATEGORY_TO_SUBJECT: Record<string, SubjectKey> = {
  mathematics: 'mathematics',
  english: 'english',
  physics: 'physics',
  chemistry: 'chemistry',
  biology: 'biology',
  history: 'history',
  informatics: 'informatics',
  programming: 'informatics',
  uzbek: 'uzbek_literature',
};

const STOP_WORDS = new Set([
  'va', 'bilan', 'uchun', 'ham', 'yoki', 'esa', 'bu', 'bir', 'ikki', 'uch', 'asoslari', 'asosiy',
  'haqida', 'boyicha', 'bo‘yicha', 'dars', 'mavzu', 'qoidalar', 'qoidalari', 'turlari', 'usullari',
  'amaliy', 'mashq', 'tahlil', 'kirish', 'the', 'and', 'for', 'with', 'from', 'that', 'this',
  'into', 'over', 'basics', 'foundations', 'introduction', 'overview', 'practice', 'guide',
  'mastering', 'essential', 'core', 'и', 'в', 'на', 'с', 'по', 'для', 'основы', 'как', 'или',
  'урок', 'тема', 'правила', 'практика', 'анализ', 'введение', 'модуль', 'болим', 'bo‘lim',
]);

// Cross-language concept groups so Uzbek lesson titles match English/Uzbek question topics & prompts
const SYNONYM_GROUPS: string[][] = [
  ['kvadrat', 'quadratic', 'diskriminant', 'discriminant', 'viyet', 'vieta', 'parabola'],
  ['chiziqli', 'linear', 'tenglama', 'equation', 'sistema', 'system'],
  ['logarifm', 'logarithm', 'log', 'ln', 'daraja', 'exponent', 'power'],
  ['hosila', 'derivative', 'differensial', 'ekstremum', 'extrema', 'max', 'min', 'limit'],
  ['integral', 'boshlang‘ich', 'antiderivative', 'yuz', 'area', 'nyuton'],
  ['progressiya', 'progression', 'arifmetik', 'geometrik', 'sequence', 'series'],
  ['tengsizlik', 'inequality', 'modul', 'absolute', 'interval'],
  ['vektor', 'vector', 'skalyar', 'scalar', 'koordinata', 'coordinate'],
  ['uchburchak', 'triangle', 'pifagor', 'pythagorean', 'geron', 'heron', 'sinuslar', 'kosinuslar'],
  ['aylana', 'circle', 'doira', 'vatar', 'urinma', 'radius', 'diametr', 'burchak', 'angle'],
  ['trigonometriya', 'trig', 'sin', 'cos', 'tan', 'ctg', 'radian'],
  ['stereometriya', 'prizma', 'piramida', 'silindr', 'konus', 'shar', 'hajm', 'volume'],
  ['ehtimol', 'probability', 'kombinatorika', 'faktorial', 'statistika', 'median', 'mean'],
  ['kasr', 'fraction', 'foiz', 'percent', 'proportsiya', 'ratio', 'ekub', 'ekuk', 'gcd', 'lcm'],
  ['present', 'perfect', 'past', 'simple', 'continuous', 'future', 'tense', 'zamon'],
  ['modal', 'must', 'should', 'might', 'have', 'obligation', 'advice'],
  ['conditional', 'shart', 'clause', 'relative', 'who', 'which', 'passive', 'majhul'],
  ['gerund', 'infinitive', 'article', 'artikl', 'preposition', 'predlog', 'comparative'],
  ['vocabulary', 'collocation', 'phrasal', 'linking', 'cohesive', 'reading', 'writing', 'listening', 'speaking', 'ielts', 'paraphras'],
  ['kinematika', 'tezlik', 'tezlanish', 'velocity', 'acceleration', 'motion', 'harakat', 'erkin'],
  ['nyuton', 'newton', 'kuch', 'force', 'ishqalanish', 'friction', 'impuls', 'momentum', 'mass'],
  ['energiya', 'energy', 'ish', 'work', 'quvvat', 'power', 'saqlanish', 'conservation', 'kinetik', 'potensial'],
  ['bosim', 'pressure', 'paskal', 'arximed', 'gidrostatika', 'fluid', 'density', 'zichlik'],
  ['termodinamika', 'issiqlik', 'heat', 'temperatura', 'gaz', 'gas', 'ideal', 'karno'],
  ['elektr', 'electric', 'tok', 'current', 'om', 'ohm', 'qarshilik', 'resistance', 'kuchlanish', 'voltage', 'kondensator', 'zanjir', 'circuit'],
  ['magnit', 'magnetic', 'induksiya', 'faradey', 'lorents', 'elektromagnit', 'tolqin', 'wave'],
  ['optika', 'optics', 'linza', 'lens', 'yorug‘lik', 'light', 'sinish', 'qaytish', 'refraction', 'fotoeffekt', 'atom', 'kvant', 'yadro'],
  ['atom', 'proton', 'neytron', 'elektron', 'davriy', 'periodic', 'valentlik', 'orbital'],
  ['bog‘lanish', 'bond', 'ion', 'kovalent', 'metall', 'kristall', 'molekula'],
  ['mol', 'molar', 'stexiometriya', 'stoichiometry', 'avogadro', 'massa', 'mass', 'eritma', 'solution', 'konsentratsiya'],
  ['kislota', 'acid', 'asos', 'base', 'tuz', 'salt', 'oksid', 'oxide', 'ph', 'gidroliz', 'reaksiya', 'reaction'],
  ['oksidlanish', 'redox', 'elektroliz', 'muvozanat', 'equilibrium', 'tezlik', 'katalizator'],
  ['organik', 'alkan', 'alken', 'alkin', 'spirt', 'alcohol', 'aldegid', 'karbon', 'uglevodorod', 'polimer', 'oqsil'],
  ['hujayra', 'cell', 'mitoxondriya', 'ribosoma', 'yadro', 'nucleus', 'membrana', 'prokariot', 'eukariot', 'osmos'],
  ['dnk', 'dna', 'rnk', 'rna', 'genetik', 'genetic', 'kod', 'replikatsiya', 'transkripsiya', 'translyatsiya', 'mutatsiya'],
  ['genetika', 'mendel', 'diduragay', 'chatishtirish', 'allel', 'xromosoma', 'mitoz', 'meyoz'],
  ['fotosintez', 'photosynthesis', 'nafas', 'respiration', 'ferment', 'enzyme', 'atf', 'atp'],
  ['anatomiya', 'yurak', 'qon', 'asab', 'nervous', 'hazm', 'digestive', 'immunitet', 'gormon', 'endokrin', 'buyrak'],
  ['ekotizim', 'ecosystem', 'evolyutsiya', 'evolution', 'o‘simlik', 'plant', 'gul', 'urug‘lanish'],
  ['tarix', 'qadimgi', 'spitamen', 'kushon', 'ipak', 'silk', 'arxeologiya', 'yunon', 'rim'],
  ['temur', 'temuriylar', 'ulug‘bek', 'bobur', 'qoraxoniy', 'xorazmshoh', 'jaloliddin', 'shayboniy', 'xonlik', 'buxoro', 'xiva', 'qo‘qon'],
  ['jadid', 'mustaqillik', 'independence', 'renessans', 'renaissance', 'sanoat', 'industrial', 'jahon', 'urush', 'sovuq', 'bmt'],
  ['ikkilik', 'binary', 'hex', 'sanoq', 'decimal', 'oktal', 'bit', 'bayt', 'byte', 'ascii'],
  ['mantiq', 'logic', 'boolean', 'and', 'or', 'not', 'rostlik', 'truth'],
  ['algoritm', 'algorithm', 'big-o', 'complexity', 'qidiruv', 'search', 'saralash', 'sort', 'rekursiya', 'recursion', 'graf', 'graph', 'daraxt', 'tree'],
  ['python', 'list', 'dict', 'tuple', 'set', 'string', 'loop', 'sikl', 'while', 'for', 'function', 'funksiya', 'lambda', 'class', 'oop', 'json', 'api', 'sql', 'database', 'pytest', 'html', 'css', 'web', 'tarmoq', 'network', 'kiberxavfsizlik', 'security'],
  ['navoiy', 'bobur', 'qodiriy', 'cho‘lpon', 'fitrat', 'oybek', 'qahhor', 'oripov', 'vohidov', 'g‘azal', 'ruboiy', 'doston', 'aruz', 'qofiya'],
  ['imlo', 'orfografiya', 'morfologiya', 'sintaksis', 'ot', 'sifat', 'fe’l', 'fe‘l', 'son', 'olmosh', 'ravish', 'gap', 'tinish', 'punktuatsiya', 'so‘z', 'kelishik', 'qo‘shimcha', 'insho', 'uslub'],
];

const SUBJECT_GUIDE: Record<SubjectKey, {
  uz: {
    name: string;
    whyItMatters: string;
    methodRows: [string, string, string][];
    mistakes: string[];
    checklist: string[];
    examTip: string;
  };
  en: {
    name: string;
    whyItMatters: string;
    methodRows: [string, string, string][];
    mistakes: string[];
    checklist: string[];
    examTip: string;
  };
  ru: {
    name: string;
    whyItMatters: string;
    methodRows: [string, string, string][];
    mistakes: string[];
    checklist: string[];
    examTip: string;
  };
}> = {
  mathematics: {
    uz: {
      name: 'Matematika',
      whyItMatters: 'Ushbu mavzu nafaqat maktab va universitet darslarida, balki DTM/BMBA imtihonlari, olimpiada masalalari, moliya va dasturlash algoritmlarida ham eng ko‘p ishlatiladigan tayanch bilimlardan biridir.',
      methodRows: [
        ['1. Shartni o‘qish', 'Berilganlar, cheklovlar ($x \\neq 0$, $D \\ge 0$) va so‘ralgan kattalikni aniq ajratib oling.', 'Xato yo‘nalishda yechish oldi olinadi'],
        ['2. Formula tanlash', 'Mavzuga mos asosiy tenglik yoki teoremani yozib, kerakli almashtirishlarni bajaring.', 'Yechim qisqa va mantiqli bo‘ladi'],
        ['3. Hisoblash va tekshirish', 'Topilgan qiymatni dastlabki tenglama yoki shartga qo‘yib ishora va birlikni tekshiring.', 'Imtihonda bexato ball olinadi'],
      ],
      mistakes: [
        'Manfiy son va qavs ochishda **ishorani yo‘qotib qo‘yish** (masalan, $-(a-b) = -a + b$).',
        'Kasr maxraji, ildiz osti yoki logarifmning **aniqlanish sohasini** tekshirmaslik.',
        'Oraliq natijani juda erta yaxlitlab yuborib, yakuniy javobda xatoga yo‘l qo‘yish.',
        'Formulani yodlab, lekin qaysi shartda ishlashini (masalan, $a > 0, a \\neq 1$) unutib qo‘yish.',
      ],
      checklist: [
        'Mavzuning asosiy ta’rifi va formulasini daftarga yozib oldim',
        'Yechilgan misollarning har bir o‘tish qadamini mustaqil tushundim',
        'Cheklov va aniqlanish sohasi qoidalarini eslab qoldim',
        'Dars oxiridagi 5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'Imtihonda avval eng sodda holat yoki $x=0, 1$ kabi sinov qiymatlari bilan javoblarni tez saralab ko‘ring.',
    },
    en: {
      name: 'Mathematics',
      whyItMatters: 'This topic is a core foundation for school coursework, university admissions exams, engineering, data analysis, and algorithmic problem solving.',
      methodRows: [
        ['1. Parse constraints', 'Identify given quantities, domain restrictions ($x \\neq 0$, $D \\ge 0$), and the target variable.', 'Prevents invalid roots or wrong setups'],
        ['2. Select the identity', 'Match the pattern to the governing theorem or formula before manipulating terms.', 'Keeps the derivation short and clean'],
        ['3. Verify the result', 'Substitute your answer back into the original statement to confirm sign and magnitude.', 'Eliminates avoidable arithmetic errors'],
      ],
      mistakes: [
        'Dropping a negative sign while distributing parentheses (e.g., $-(a-b) = -a + b$).',
        'Skipping **domain checks** for denominators, even roots, and logarithms.',
        'Rounding intermediate steps too early instead of keeping exact fractions or radicals.',
      ],
      checklist: [
        'I can state the core formula and its validity conditions',
        'I followed every algebraic step in the worked examples',
        'I am ready to pass the 5-question check below',
      ],
      examTip: 'Plug simple test values into answer choices to verify algebraic equivalences quickly.',
    },
    ru: {
      name: 'Математика',
      whyItMatters: 'Эта тема — фундамент школьной программы, вступительных экзаменов, инженерных расчётов и алгоритмического мышления.',
      methodRows: [
        ['1. Анализ условия', 'Выпишите данные, ограничения ОДЗ ($x \\neq 0$, $D \\ge 0$) и искомую величину.', 'Исключаются посторонние корни'],
        ['2. Выбор формулы', 'Подберите подходящую теорему или тождество до начала выкладок.', 'Решение становится короче и чище'],
        ['3. Проверка ответа', 'Подставьте найденное значение в исходное условие.', 'Минимум арифметических ошибок'],
      ],
      mistakes: [
        'Потеря знака минус при раскрытии скобок.',
        'Игнорирование **ОДЗ** дробей, корней и логарифмов.',
        'Слишком раннее округление промежуточных результатов.',
      ],
      checklist: [
        'Я понимаю главную формулу и условия её применимости',
        'Я разобрал(а) шаги в примерах',
        'Готов(а) пройти тест из 5 вопросов ниже',
      ],
      examTip: 'На экзамене всегда делайте быструю подстановку ответа для самопроверки.',
    },
  },
  english: {
    uz: {
      name: 'Ingliz tili',
      whyItMatters: 'Bu mavzu IELTS, CEFR (B1–C1), universitetga kirish va xalqaro IT/biznes muloqotida fikrni aniq, tabiiy va xatosiz yetkazish uchun zarur.',
      methodRows: [
        ['1. Kontekst va signal', 'Gapdagi vaqt ravishlari, bog‘lovchilar va mantiqiy munosabatni aniqlang.', 'To‘g‘ri tuzilma darhol ko‘rinadi'],
        ['2. Formula va moslashuv', 'Ega–kesim mosligi, zamon shakli va predloglarni tekshiring.', 'Grammatik xatolar kamayadi'],
        ['3. Tabiiy talaffuz/yozuv', 'Qoidani bitta tayyor gap va bitta o‘zingiz tuzgan gap bilan mustahkamlang.', 'Nutqda avtomatik ishlaydi'],
      ],
      mistakes: [
        'So‘zlarni o‘zbek tilidan **so‘zma-so‘z tarjima qilish** (inglizcha gap tartibi va birikmalar farq qiladi).',
        'Signal so‘zlariga (`since/for`, `yesterday`, `already`) e’tibor bermaslik.',
        'Qoidani faqat nazariy o‘qib, o‘z gaplaringizda ishlatib ko‘rmaslik.',
      ],
      checklist: [
        'Asosiy grammatik formula yoki leksik birikmalarni tushundim',
        'Signal so‘zlar va istisno holatlarni ajrata olaman',
        'Kamida 2 ta mustaqil misol gap tuzdim',
        'Darsdan keyingi 5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'Reading va Grammar testlarida variantni o‘qib ko‘rishdan oldin bo‘sh joydan oldingi va keyingi 2–3 so‘zga diqqat qiling.',
    },
    en: {
      name: 'English Language',
      whyItMatters: 'Mastering this pattern boosts accuracy and fluency across IELTS, CEFR B1–C1 exams, academic essays, and real-world workplace communication.',
      methodRows: [
        ['1. Spot the clue', 'Read time markers, connectors, and surrounding clause meaning.', 'Reveals the intended grammar immediately'],
        ['2. Apply the pattern', 'Verify subject-verb agreement, tense aspect, and prepositions.', 'Eliminates avoidable slips'],
        ['3. Produce your own', 'Write one personal example and say it aloud to lock it into memory.', 'Builds automatic fluency'],
      ],
      mistakes: [
        'Translating structures word-for-word from your native language instead of using natural collocations.',
        'Ignoring time clues (`since`, `for`, `yesterday`, `by the time`) inside the sentence.',
        'Memorizing rules passively without practicing them in full sentences.',
      ],
      checklist: [
        'I recognize the signal words and exact usage pattern',
        'I reviewed the worked examples and explanations',
        'I am ready for the 5-question practice quiz',
      ],
      examTip: 'Always read the words immediately before and after a blank to catch dependent prepositions and tense shifts.',
    },
    ru: {
      name: 'Английский язык',
      whyItMatters: 'Эта тема напрямую влияет на точность речи и высокие баллы на IELTS, CEFR и в академическом письме.',
      methodRows: [
        ['1. Поиск маркера', 'Обратите внимание на слова-сигналы времени и логические связки.', 'Сразу видна нужная конструкция'],
        ['2. Проверка формы', 'Сверьте согласование подлежащего, времени и предлогов.', 'Минимум грамматических ошибок'],
        ['3. Закрепление', 'Составьте 1–2 собственных предложения по шаблону.', 'Правило переходит в активную речь'],
      ],
      mistakes: [
        'Дословный перевод конструкций с родного языка.',
        'Игнорирование слов-маркеров (`since`, `for`, `yesterday`).',
        'Изучение теории без практики в реальных предложениях.',
      ],
      checklist: [
        'Понимаю отличие конструкции и слова-сигналы',
        'Разобрал(а) примеры и готов(а) к тесту из 5 вопросов',
      ],
      examTip: 'Всегда анализируйте слова сразу до и после пропуска.',
    },
  },
  physics: {
    uz: {
      name: 'Fizika',
      whyItMatters: 'Fizika qonunlari tabiat hodisalarini tushunish, muhandislik, energetika va tibbiy texnologiyalarda hisob-kitob qilish hamda imtihon masalalarini yechishning asosidir.',
      methodRows: [
        ['1. SI birliklari', 'Barcha kattaliklarni Xalqaro Birliklar Sistemasiga ($m, kg, s, N, J, W$) o‘tkazing.', 'Birlik xatolarining oldi olinadi'],
        ['2. Chizma va qonun', 'Kuchlar/yo‘nalishlarni chizib, mos qonunni (Nyuton, saqlanish, Om va b.) yozing.', 'Masala ko‘zga aniq ko‘rinadi'],
        ['3. Umumiy formula', 'Avval harflarda javob ifodasini chiqarib, so‘ngra raqamlarni qo‘ying.', 'Xato qilish ehtimoli keskin kamayadi'],
      ],
      mistakes: [
        'Birliklarni aylantirishni unutish (`km/soat` o‘rniga `m/s`, `sm` o‘rniga `m`, `g` o‘rniga `kg`).',
        'Vektor kattaliklarni (kuch, tezlik, impuls) yo‘nalishini hisobga olmay **oddiy son kabi qo‘shish**.',
        'Formuladagi kvadrat yoki teskari proporsionallikni aralashtirib yuborish.',
      ],
      checklist: [
        'Qonunning fizik ma’nosi va barcha SI birliklarini bilaman',
        'Formula qanday vaziyatda ishlashini tushundim',
        'Yechilgan misollar orqali hisob-kitobni tekshirdim',
        '5 ta savolli nazorat testini ishlashga tayyorman',
      ],
      examTip: 'Yakuniy javobning o‘lchov birligini (dimensional analysis) tekshiring — birlik noto‘g‘ri bo‘lsa, formula ham noto‘g‘ri.',
    },
    en: {
      name: 'Physics',
      whyItMatters: 'This principle underpins real-world engineering, instrumentation, renewable energy, and standardized physics exams.',
      methodRows: [
        ['1. Convert to SI', 'Standardize every quantity to meters, kilograms, seconds, newtons, or joules.', 'Prevents factor-of-1000 errors'],
        ['2. Diagram & law', 'Sketch directions and choose the governing law before computing.', 'Clarifies sign conventions'],
        ['3. Solve symbolically', 'Rearrange for the unknown variable algebraically before plugging numbers.', 'Makes mistakes easy to spot'],
      ],
      mistakes: [
        'Forgetting unit conversions (`cm → m`, `km/h → m/s`, `g → kg`).',
        'Treating vector quantities (force, velocity, momentum) as scalars.',
      ],
      checklist: [
        'I can explain the physical meaning and SI units of each symbol',
        'I traced the step-by-step worked examples',
        'I am ready for the 5-question quiz',
      ],
      examTip: 'Check the units of your final formula—if dimensions mismatch, re-examine the algebra.',
    },
    ru: {
      name: 'Физика',
      whyItMatters: 'Закон лежит в основе понимания природы, инженерии и решения экзаменационных задач.',
      methodRows: [
        ['1. Перевод в СИ', 'Приведите все величины к системе СИ ($м, кг, с, Н, Дж$).', 'Нет ошибок в порядках'],
        ['2. Схема и закон', 'Сделайте рисунок и укажите направления векторов.', 'Наглядно видны знаки'],
        ['3. Итоговая формула', 'Выразите искомую величину сначала в общем виде.', 'Легче проверить размерность'],
      ],
      mistakes: [
        'Забытый перевод `см` в `м` или `км/ч` в `м/с`.',
        'Сложение векторных величин без учёта направления.',
      ],
      checklist: [
        'Знаю единицы СИ и условия применимости закона',
        'Готов(а) пройти тест из 5 вопросов',
      ],
      examTip: 'Проверяйте размерность итоговой формулы.',
    },
  },
  chemistry: {
    uz: {
      name: 'Kimyo',
      whyItMatters: 'Kimyo tibbiyot, farmatsevtika, materialshunoslik, oziq-ovqat sanoati va atrof-muhitni muhofaza qilishning tayanch fanidir.',
      methodRows: [
        ['1. Tenglamani tenglash', 'Reaksiya tenglamasini koeffitsiyentlar bilan to‘liq tenglab oling.', 'Mol nisbatlari aniq chiqadi'],
        ['2. Molga o‘tish', 'Massa, hajm yoki zarrachalar sonini $n$ (mol) ga aylantiring.', 'Universal hisoblash ko‘prigi'],
        ['3. Proporsiya va javob', 'Koeffitsiyentlar nisbati bo‘yicha so‘ralgan modda miqdorini toping.', 'Stexiometriya bexato bajariladi'],
      ],
      mistakes: [
        'Kimyoviy reaksiya tenglamasini **tenglamasdan** hisob-kitob boshlash.',
        'Indeks (masalan, $\\text{O}_2$ dagi 2) va koeffitsiyentni chalkashtirish.',
        'Molyar massa $M$ ni hisoblaganda davriy jadvaldagi atom massalarni noto‘g‘ri yig‘ish.',
      ],
      checklist: [
        'Asosiy formula, moddalar sinfi va reaksiyaning shartini tushundim',
        'Tenglama koeffitsiyentlarini to‘g‘ri tenglay olaman',
        '5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'Har qanday stexiometrik masalada avval moddalar miqdorini (mol) topib oling.',
    },
    en: {
      name: 'Chemistry',
      whyItMatters: 'Essential for medicine, pharmacy, materials science, environmental analysis, and university entrance exams.',
      methodRows: [
        ['1. Balance first', 'Confirm conservation of atoms on both sides of the reaction.', 'Locks exact mole ratios'],
        ['2. Convert to moles', 'Transform mass, gas volume, or concentration into moles ($n$).', 'Universal calculation hub'],
        ['3. Back-convert', 'Scale via stoichiometric coefficients and convert to the requested unit.', 'Accurate final answers'],
      ],
      mistakes: [
        'Solving stoichiometry using an unbalanced equation.',
        'Confusing chemical subscripts with balancing coefficients.',
      ],
      checklist: [
        'I can balance the relevant equation and calculate molar mass',
        'I am ready to answer the 5 post-lesson questions',
      ],
      examTip: 'Always convert given data to moles before comparing two substances.',
    },
    ru: {
      name: 'Химия',
      whyItMatters: 'Базовая наука для медицины, фармацевтики, материаловедения и экзаменов.',
      methodRows: [
        ['1. Уравнять реакцию', 'Проверьте сохранение числа атомов слева и справа.', 'Точные мольные отношения'],
        ['2. Переход к молям', 'Переведите массу или объём в количество вещества $n$.', 'Универсальный шаг'],
        ['3. Пересчёт ответа', 'Используйте коэффициенты и найдите искомую величину.', 'Без вычислительных ошибок'],
      ],
      mistakes: [
        'Расчёты по неуравненному уравнению реакции.',
        'Путаница между индексами и коэффициентами.',
      ],
      checklist: [
        'Понимаю суть реакции и расчёт через моли',
        'Готов(а) к 5 проверочным вопросам',
      ],
      examTip: 'Сначала всегда находите количество вещества (моль).',
    },
  },
  biology: {
    uz: {
      name: 'Biologiya',
      whyItMatters: 'Biologiya tirik organizmlar tuzilishi, sog‘liq, tibbiyot, genetika va ekologiya jarayonlarini chuqur anglashga yordam beradi.',
      methodRows: [
        ['1. Tuzilish → vazifa', 'Har bir organoid yoki tizimning tuzilishini uning bajaradigan vazifasi bilan bog‘lang.', 'Yodlash emas, tushunish shakllanadi'],
        ['2. Jarayon bosqichlari', 'Voqealar ketma-ketligini sxema ko‘rinishida (A → B → C) tasavvur qiling.', 'Xotirada uzoq saqlanadi'],
        ['3. Solishtirish', 'O‘xshash jarayonlarni (mitoz vs meyoz, DNK vs RNK) jadvalda qiyoslang.', 'Testdagi chalg‘ituvchi variantlarga aldanmaysiz'],
      ],
      mistakes: [
        'O‘xshash terminlarni aralashtirish (masalan, **mitoz/meyoz**, **genotip/fenotip**, **arteriya/vena**).',
        'DNK (`A–T`) va RNK (`A–U`) juftlik qoidasini chalkashtirish.',
        'Faqat ta’rifni yodlab, sabab-oqibat bog‘liqligini tushunmaslik.',
      ],
      checklist: [
        'Asosiy biologik terminlar va ularning vazifalarini farqlay olaman',
        'Jarayon bosqichlarini ketma-ket ayta olaman',
        '5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'Genetika va molekulyar biologiya savollarida kichik qoralama sxema/jadval chizib olish xatolarni keskin kamaytiradi.',
    },
    en: {
      name: 'Biology',
      whyItMatters: 'Vital for understanding human health, medicine, biotechnology, genetics, and ecosystems.',
      methodRows: [
        ['1. Structure → function', 'Link each organelle or organ structure directly to its biological role.', 'Turns memorization into logic'],
        ['2. Process order', 'Trace pathways step by step (input → stages → output).', 'Improves exam recall'],
        ['3. Compare pairs', 'Contrast similar concepts (`DNA vs RNA`, `mitosis vs meiosis`).', 'Eliminates trick distractors'],
      ],
      mistakes: [
        'Swapping paired terms like `genotype/phenotype` or `DNA/RNA` base pairs (`A–T` vs `A–U`).',
        'Memorizing isolated facts without understanding cause-and-effect.',
      ],
      checklist: [
        'I can link key structures to their functions',
        'I am ready to pass the 5-question check',
      ],
      examTip: 'Draw quick Punnett squares or pathway arrows when solving genetics or physiology questions.',
    },
    ru: {
      name: 'Биология',
      whyItMatters: 'Важно для медицины, генетики, биотехнологий и понимания живых систем.',
      methodRows: [
        ['1. Строение → функция', 'Связывайте строение структуры с её ролью.', 'Глубокое понимание'],
        ['2. Последовательность', 'Отслеживайте этапы процесса по шагам.', 'Легче запоминается'],
        ['3. Сравнение пар', 'Сопоставляйте похожие понятия (ДНК/РНК, митоз/мейоз).', 'Нет путаницы на тесте'],
      ],
      mistakes: [
        'Путаница в парных терминах (генотип/фенотип, ДНК/РНК).',
      ],
      checklist: [
        'Различаю термины и этапы процесса',
        'Готов(а) к 5 вопросам после урока',
      ],
      examTip: 'Рисуйте короткие схемы этапов и решётки Пеннета.',
    },
  },
  history: {
    uz: {
      name: 'Tarix',
      whyItMatters: 'Tarixiy voqealarni anglash tanqidiy fikrlash, sabab-oqibat tahlili hamda O‘zbekiston va jahon sivilizatsiyasi merosini chuqur tushunish imkonini beradi.',
      methodRows: [
        ['1. Sana va davr', 'Voqeani asr, sulola va tarixiy davr bilan bog‘lab belgilang.', 'Xronologiya tartibga tushadi'],
        ['2. Sabab → voqea → oqibat', 'Har bir tarixiy burilishni uch qismga bo‘lib tahlil qiling.', 'Tushuncha mustahkamlanadi'],
        ['3. Shaxslar va manbalar', 'Hukmdor, olim, islohot va yodgorliklarni bir-biriga bog‘lang.', 'Testda tez esga tushadi'],
      ],
      mistakes: [
        'Sanalarni kontekstsiz yodlab, **voqealar ketma-ketligini** aralashtirib yuborish.',
        'Bir asrda yashagan turli sulola va davlatlarni bir-biri bilan chalkashtirish.',
        'Miloddan avvalgi yillar kamayish tartibida sanalishini unutish.',
      ],
      checklist: [
        'Asosiy sanalar, shaxslar va voqea sabab-oqibatlarini ajrata olaman',
        'Mavzuni xronologiya chizig‘ida tasavvur qildim',
        '5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'Tarixiy savollarda kalit sana yoki shaxs ismini toping — ko‘p hollarda noto‘g‘ri variantlarni asr bo‘yicha chiqarib tashlash mumkin.',
    },
    en: {
      name: 'History',
      whyItMatters: 'History builds chronological thinking, source analysis, and a deeper understanding of Uzbekistan and global civilizations.',
      methodRows: [
        ['1. Anchor the era', 'Place events inside their century, empire, and geographic region.', 'Keeps timelines straight'],
        ['2. Cause → event → impact', 'Break turning points into why they happened and what changed.', 'Deepens comprehension'],
        ['3. Connect figures', 'Pair rulers, scholars, treaties, and monuments together.', 'Speeds up exam recall'],
      ],
      mistakes: [
        'Memorizing dates in isolation without understanding cause and effect.',
        'Forgetting that BCE years count down toward zero.',
      ],
      checklist: [
        'I can trace the timeline, key figures, and outcomes',
        'I am ready for the 5-question check',
      ],
      examTip: 'Eliminate wrong choices first by checking whether they belong to the same century.',
    },
    ru: {
      name: 'История',
      whyItMatters: 'Формирует системное мышление, понимание причин и последствий ключевых событий.',
      methodRows: [
        ['1. Эпоха и дата', 'Привяжите событие к веку и государству.', 'Чёткая хронология'],
        ['2. Причина → итог', 'Разберите предпосылки и последствия.', 'Осознанное усвоение'],
        ['3. Личности', 'Свяжите правителей, реформы и памятники.', 'Лёгкое запоминание'],
      ],
      mistakes: [
        'Зубрёжка дат в отрыве от событий.',
        'Путаница в обратном отсчёте лет до н. э.',
      ],
      checklist: [
        'Знаю основные даты, личности и итоги',
        'Готов(а) к тесту из 5 вопросов',
      ],
      examTip: 'Сначала отсекайте варианты из другого века.',
    },
  },
  informatics: {
    uz: {
      name: 'Informatika va dasturlash',
      whyItMatters: 'Algoritmik fikrlash va dasturlash bugungi kunda har qanday zamonaviy kasb, texnik suhbat va amaliy loyihalar yaratishda eng talabgir ko‘nikmadir.',
      methodRows: [
        ['1. Kirish va chiqish', 'Masala qanday ma’lumot (input) oladi va qanday natija (output) qaytaradi?', 'Vazifa chegarasi aniq bo‘ladi'],
        ['2. Qadamlar va murakkablik', 'Algoritmni kichik qadamlarga bo‘lib, vaqt (`Big-O`) va xotirani baholang.', 'Samarali yechim tanlanadi'],
        ['3. Chegaraviy testlar', 'Kodni bo‘sh ro‘yxat, `0`, manfiy son va katta ma’lumotda tekshirib ko‘ring.', 'Xatolar erta aniqlanadi'],
      ],
      mistakes: [
        'Indeksatsiyani **1 dan boshlash** (ko‘pchilik tillarda `0` dan boshlanadi) va `off-by-one` xatolari.',
        'Mantiqiy `=` (tayinlash) va `==` (taqqoslash) operatorlarini adashtirish.',
        'Sikldan chiqish shartini unutib, cheksiz sikl hosil qilish.',
      ],
      checklist: [
        'Mavzuning sintaksisi yoki algoritm qadamlarini tushundim',
        'Kod misolini qadamma-qadam o‘qib natijasini oldindan ayta olaman',
        '5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'Kodni o‘qiganda o‘zgaruvchilar qiymatini qog‘ozga kichik jadval qilib yozib boring (trace table).',
    },
    en: {
      name: 'Informatics & Programming',
      whyItMatters: 'Core software engineering skill for technical interviews, automation, data systems, and building real applications.',
      methodRows: [
        ['1. Input → Output', 'Define exact data types, constraints, and expected outputs first.', 'Prevents ambiguous logic'],
        ['2. Trace & complexity', 'Walk through steps and estimate time/space cost (`Big-O`).', 'Favors scalable code'],
        ['3. Edge cases', 'Test empty inputs, zeros, duplicates, and boundary indices.', 'Catches hidden bugs'],
      ],
      mistakes: [
        'Off-by-one errors caused by 0-based indexing.',
        'Confusing assignment (`=`) with equality comparison (`==`).',
        'Missing base cases in recursion or exit conditions in `while` loops.',
      ],
      checklist: [
        'I can trace the code example line by line',
        'I am ready to pass the 5-question check',
      ],
      examTip: 'Use a quick trace table to track variable values across loop iterations.',
    },
    ru: {
      name: 'Информатика и программирование',
      whyItMatters: 'Основа для разработки ПО, технических собеседований и решения алгоритмических задач.',
      methodRows: [
        ['1. Вход и выход', 'Определите типы данных и ограничения задачи.', 'Чёткая постановка'],
        ['2. Трассировка и Big-O', 'Пошагово проследите алгоритм и оцените сложность.', 'Оптимальное решение'],
        ['3. Крайние случаи', 'Проверьте пустые данные, ноль и границы индексов.', 'Меньше багов'],
      ],
      mistakes: [
        'Ошибки на единицу (`off-by-one`) из-за индексации с нуля.',
        'Путаница между `=` и `==`.',
      ],
      checklist: [
        'Понимаю работу примера кода по шагам',
        'Готов(а) к 5 вопросам после урока',
      ],
      examTip: 'Отслеживайте значения переменных в мини-таблице.',
    },
  },
  uzbek_literature: {
    uz: {
      name: 'O‘zbek tili va adabiyoti',
      whyItMatters: 'To‘g‘ri imlo, boy nutq va adabiy tahlil ko‘nikmasi davlat imtihonlarida, hujjat yuritishda hamda professional muloqotda yuksak saviyani belgilaydi.',
      methodRows: [
        ['1. Qoida va so‘z tarkibi', 'Gapdagi so‘zlarni o‘zak va qo‘shimchalarga ajratib vazifasini aniqlang.', 'Imlo va tahlil aniq bo‘ladi'],
        ['2. Kontekst va ma’no', 'So‘zning ko‘chma ma’nosi, sinonim/antonimi va uslubiy rolini ko‘ring.', 'Matn chuqur tushuniladi'],
        ['3. Amaliy qo‘llash', 'Qoidani bitta ravon jumla yoki adabiy misol bilan mustahkamlang.', 'Savodxonlik oshadi'],
      ],
      mistakes: [
        'Talaffuzga qarab yozish (masalan, **tutuq belgisi**, `h/x`, qo‘sh unli va undoshlarda imlo xatolari).',
        'Adabiy asarlarning muallifi, janri va bosh qahramonlarini aralashtirib yuborish.',
        'So‘z turkumini so‘roqqa emas, faqat tashqi shakliga qarab aniqlash.',
      ],
      checklist: [
        'Asosiy imlo, grammatika yoki adabiy tahlil qoidasini tushundim',
        'Misollar orqali farqli holatlarni ajrata olaman',
        '5 ta savolli testni ishlashga tayyorman',
      ],
      examTip: 'So‘z turkumini aniqlashda uning **gapdagi vazifasi va so‘rog‘iga** asoslaning.',
    },
    en: {
      name: 'Uzbek Language & Literature',
      whyItMatters: 'Strong orthography, grammar precision, and literary analysis are essential for national exams and articulate communication.',
      methodRows: [
        ['1. Break morphology', 'Identify root words and suffixes before deciding grammar role.', 'Prevents spelling mistakes'],
        ['2. Read context', 'Examine literal vs figurative meaning and literary genre.', 'Deepens interpretation'],
        ['3. Apply directly', 'Use the rule inside a complete, polished sentence.', 'Builds lasting mastery'],
      ],
      mistakes: [
        'Spelling strictly by pronunciation (`h/x`, apostrophes, vowel harmony).',
        'Mixing up authors, genres, and characters across literary periods.',
      ],
      checklist: [
        'I understand the rule and its examples',
        'I am ready to pass the 5-question check',
      ],
      examTip: 'Determine a word’s part of speech from its role and question inside the sentence.',
    },
    ru: {
      name: 'Узбекский язык и литература',
      whyItMatters: 'Грамотность, культура речи и знание литературы важны для экзаменов и делового общения.',
      methodRows: [
        ['1. Разбор слова', 'Выделяйте корень и суффиксы.', 'Точная орфография'],
        ['2. Контекст', 'Учитывайте прямое и переносное значение.', 'Глубокий анализ'],
        ['3. Практика', 'Закрепляйте правило в живом предложении.', 'Устойчивый навык'],
      ],
      mistakes: [
        'Написание на слух (`h/x`, апостроф).',
        'Путаница между авторами и жанрами произведений.',
      ],
      checklist: [
        'Усвоил(а) правило и примеры',
        'Готов(а) к тесту из 5 вопросов',
      ],
      examTip: 'Определяйте часть речи по вопросу и роли в предложении.',
    },
  },
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[`$*_{}()[\]|\\.,!?;:«»"“”'’‘/+-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function expandWithSynonyms(tokens: Set<string>): Set<string> {
  const expanded = new Set(tokens);
  for (const group of SYNONYM_GROUPS) {
    if (group.some((term) => tokens.has(term))) {
      for (const term of group) expanded.add(term);
    }
  }
  return expanded;
}

const QUESTIONS_BY_SUBJECT: Record<SubjectKey, TestQuestion[]> = {
  mathematics: [],
  english: [],
  physics: [],
  chemistry: [],
  biology: [],
  history: [],
  informatics: [],
  uzbek_literature: [],
};

for (const q of CORE_QUESTION_BANK) {
  QUESTIONS_BY_SUBJECT[q.subject].push(q);
}

const GENERIC_MATCH_WORDS = new Set([
  'tenglama', 'equation', 'tenglamani', 'yeching', 'toping', 'hisoblang', 'solve', 'find',
  'value', 'qiymati', 'son', 'number', 'formula', 'qaysi', 'which', 'choose', 'correct',
]);

function templateKey(prompt: string): string {
  return prompt
    .toLowerCase()
    .replace(/\d+/g, '#')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreQuestion(q: TestQuestion, lessonTokens: Set<string>, titleTokens: Set<string>, lessonHash: number, usedCount: number): number {
  const topicText = `${q.topic} ${q.tags.join(' ')}`.toLowerCase();
  const promptText = q.prompt.toLowerCase();
  const topicTokens = tokenize(topicText);
  const promptTokens = tokenize(promptText);
  let score = 0;

  // Strongly prioritize exact topic/tag matches over generic prompt words
  for (const tt of topicTokens) {
    const weight = GENERIC_MATCH_WORDS.has(tt) ? 0.5 : titleTokens.has(tt) ? 8 : 5;
    if (lessonTokens.has(tt)) {
      score += weight;
    } else {
      for (const lt of lessonTokens) {
        if (lt.length >= 4 && tt.length >= 4 && (tt.startsWith(lt.slice(0, 4)) || lt.startsWith(tt.slice(0, 4)))) {
          score += GENERIC_MATCH_WORDS.has(tt) ? 0.25 : 2.2;
          break;
        }
      }
    }
  }

  for (const pt of promptTokens) {
    if (GENERIC_MATCH_WORDS.has(pt)) continue;
    if (lessonTokens.has(pt)) {
      score += titleTokens.has(pt) ? 4 : 2;
    }
  }

  // Spread selection across a course while keeping relevance dominant
  score -= usedCount * 3.8;
  const tieBreaker = ((stableHash(q.id) ^ lessonHash) % 100) / 1000;
  return score + tieBreaker;
}

function pickRelatedQuestions(
  subject: SubjectKey,
  lesson: LessonItem,
  sectionTitle: string,
  count: number,
  usedInCourse: Map<string, number>,
  excludePrompts: Set<string>
): TestQuestion[] {
  const pool = QUESTIONS_BY_SUBJECT[subject] || [];
  if (pool.length === 0) return [];

  const titleTokens = new Set(tokenize(`${lesson.title.uz} ${lesson.title.en}`));
  const rawTokens = new Set(
    tokenize(`${lesson.title.uz} ${lesson.title.en} ${lesson.summary.uz} ${lesson.summary.en} ${sectionTitle}`)
  );
  const lessonTokens = expandWithSynonyms(rawTokens);
  const lessonHash = stableHash(lesson.id);

  const scored = pool
    .filter((q) => !excludePrompts.has(q.prompt.trim().toLowerCase()))
    .map((q) => ({
      q,
      tpl: templateKey(q.prompt),
      score: scoreQuestion(q, lessonTokens, titleTokens, lessonHash, usedInCourse.get(q.id) || 0),
    }))
    .sort((a, b) => b.score - a.score);

  const selected: TestQuestion[] = [];
  const usedTemplates = new Set<string>();
  const usedTopics = new Set<string>();

  // Pass 1: strictly distinct prompt template AND distinct topic for rich variety
  for (const item of scored) {
    if (selected.length >= count) break;
    const key = item.q.prompt.trim().toLowerCase();
    if (excludePrompts.has(key)) continue;
    if (usedTemplates.has(item.tpl) || usedTopics.has(item.q.topic.toLowerCase())) continue;
    excludePrompts.add(key);
    usedTemplates.add(item.tpl);
    usedTopics.add(item.q.topic.toLowerCase());
    selected.push(item.q);
    usedInCourse.set(item.q.id, (usedInCourse.get(item.q.id) || 0) + 1);
  }

  // Pass 2: allow same topic if prompt template is still distinct
  if (selected.length < count) {
    for (const item of scored) {
      if (selected.length >= count) break;
      const key = item.q.prompt.trim().toLowerCase();
      if (excludePrompts.has(key) || usedTemplates.has(item.tpl)) continue;
      excludePrompts.add(key);
      usedTemplates.add(item.tpl);
      selected.push(item.q);
      usedInCourse.set(item.q.id, (usedInCourse.get(item.q.id) || 0) + 1);
    }
  }

  // Pass 3: fallback fill to guarantee exact count
  if (selected.length < count) {
    for (const item of scored) {
      if (selected.length >= count) break;
      const key = item.q.prompt.trim().toLowerCase();
      if (excludePrompts.has(key)) continue;
      excludePrompts.add(key);
      selected.push(item.q);
      usedInCourse.set(item.q.id, (usedInCourse.get(item.q.id) || 0) + 1);
    }
  }
  return selected;
}

function buildEnrichedMarkdown(
  lang: 'uz' | 'en' | 'ru',
  lesson: LessonItem,
  sectionTitle: string,
  courseTitle: string,
  subject: SubjectKey,
  workedExamples: TestQuestion[]
): string {
  const guide = SUBJECT_GUIDE[subject][lang];
  const baseBody = (lesson.content[lang] || lesson.content.uz || '').trim();
  const hasHeading = /^##\s+/m.test(baseBody);

  const headers = {
    uz: {
      intro: '## Mavzuga kirish va nima uchun muhim?',
      core: '## Nazariy qism va asosiy formulalar',
      method: '## Mavzuni qanday o‘rganish kerak?',
      tableHead: '| Bosqich | Harakat | Kutiladigan natija |',
      examples: '## Bosqichma-bosqich yechilgan misollar',
      exampleLabel: 'Misol',
      answerLabel: 'To‘g‘ri javob',
      analysisLabel: 'Batafsil yechim',
      mistakes: '## Ko‘p uchraydigan xatolar va ulardan qochish',
      examTip: 'Imtihon maslahati',
      checklist: '## Qisqa xulosa va o‘zlashtirish tekshiruvi',
      footer: 'Quyidagi **5 ta savolli test** orqali bilimingizni darhol sinab ko‘ring va har bir javob tushuntirishini o‘rganing.',
      introCtx: (title: string, sec: string, course: string) =>
        `**“${title}”** — *${course}* kursining **${sec}** bo‘limidagi muhim darslardan biridir. ${lesson.summary[lang]}\n\n${guide.whyItMatters}`,
    },
    en: {
      intro: '## Introduction & Why This Matters',
      core: '## Core Theory & Key Rules',
      method: '## Step-by-Step Study Method',
      tableHead: '| Step | What to do | Expected outcome |',
      examples: '## Worked Step-by-Step Examples',
      exampleLabel: 'Example',
      answerLabel: 'Correct answer',
      analysisLabel: 'Full explanation',
      mistakes: '## Common Mistakes to Avoid',
      examTip: 'Exam tip',
      checklist: '## Summary & Readiness Checklist',
      footer: 'Scroll below to complete the **5-question interactive quiz** with instant explanations.',
      introCtx: (title: string, sec: string, course: string) =>
        `**“${title}”** is a key lesson inside **${sec}** of *${course}*. ${lesson.summary[lang]}\n\n${guide.whyItMatters}`,
    },
    ru: {
      intro: '## Введение и значение темы',
      core: '## Теория и основные правила',
      method: '## Пошаговый алгоритм работы с темой',
      tableHead: '| Шаг | Что делать | Результат |',
      examples: '## Разобранные примеры',
      exampleLabel: 'Пример',
      answerLabel: 'Правильный ответ',
      analysisLabel: 'Подробное объяснение',
      mistakes: '## Частые ошибки и как их избежать',
      examTip: 'Совет к экзамену',
      checklist: '## Краткие итоги и проверка готовности',
      footer: 'Ниже вас ждёт **интерактивный тест из 5 вопросов** с подробным разбором каждого ответа.',
      introCtx: (title: string, sec: string, course: string) =>
        `**«${title}»** — важный урок раздела **${sec}** курса *${course}*. ${lesson.summary[lang]}\n\n${guide.whyItMatters}`,
    },
  }[lang];

  const methodTable = [
    headers.tableHead,
    '|---|---|---|',
    ...guide.methodRows.map(([a, b, c]) => `| **${a}** | ${b} | ${c} |`),
  ].join('\n');

  const examplesBlock =
    workedExamples.length > 0
      ? [
          headers.examples,
          ...workedExamples.map((ex, i) => {
            const correctOpt = ex.options[ex.correctIndex] || '';
            const optsList = ex.options.map((o, idx) => `${String.fromCharCode(65 + idx)}) ${o}`).join(' · ');
            return [
              `### ${headers.exampleLabel} ${i + 1}: ${ex.topic}`,
              ex.prompt,
              `*Variantlar:* ${optsList}`,
              `- **${headers.answerLabel}:** ${String.fromCharCode(65 + ex.correctIndex)}) ${correctOpt}`,
              `- **${headers.analysisLabel}:** ${ex.explanation}`,
            ].join('\n\n');
          }),
        ].join('\n\n')
      : '';

  const mistakesBlock = [
    headers.mistakes,
    guide.mistakes.map((m) => `- ${m}`).join('\n'),
    `> **${headers.examTip}:** ${guide.examTip}`,
  ].join('\n\n');

  const checklistBlock = [
    headers.checklist,
    guide.checklist.map((c) => `- [ ] ${c}`).join('\n'),
    headers.footer,
  ].join('\n\n');

  const parts = [
    headers.intro,
    headers.introCtx(lesson.title[lang], sectionTitle, courseTitle),
    hasHeading ? baseBody : `${headers.core}\n\n${baseBody}`,
    headers.method,
    methodTable,
    examplesBlock,
    mistakesBlock,
    checklistBlock,
  ];

  return parts.filter(Boolean).join('\n\n');
}

export function enrichCourseLessons(course: CourseItem): CourseItem {
  const subject: SubjectKey = CATEGORY_TO_SUBJECT[course.category] || 'mathematics';
  const usedQuizInCourse = new Map<string, number>();
  const usedExamplesInCourse = new Map<string, number>();

  const enrichedSections = course.sections.map((section) => {
    const enrichedLessons = section.lessons.map((lesson) => {
      const excludeForQuiz = new Set<string>();
      const quizQuestions: LessonQuizQuestion[] = [];

      // 1. Preserve lesson's own authored question first if available
      if (lesson.exercisePrompt) {
        const ownQ = lesson.exercisePrompt;
        excludeForQuiz.add(ownQ.question.trim().toLowerCase());
        quizQuestions.push({
          id: `${lesson.id}-q1`,
          question: ownQ.question,
          options: ownQ.options,
          correctIndex: ownQ.correctIndex,
          explanation: ownQ.explanation,
          difficulty: 'medium',
          topic: lesson.title.uz,
        });
      }

      // 2. Fill up to EXACTLY 5 unique, topic-relevant questions from the verified 1,060 bank
      const needed = Math.max(0, 5 - quizQuestions.length);
      const matchedQuiz = pickRelatedQuestions(
        subject,
        lesson,
        section.title.uz,
        needed,
        usedQuizInCourse,
        excludeForQuiz
      );

      for (const mq of matchedQuiz) {
        quizQuestions.push({
          id: `${lesson.id}-q${quizQuestions.length + 1}-${mq.id}`,
          question: mq.prompt,
          options: mq.options,
          correctIndex: mq.correctIndex,
          explanation: mq.explanation,
          difficulty: mq.difficulty,
          topic: mq.topic,
        });
      }

      // 3. Pick 2 separate worked examples for the lesson body (not spoiling quiz answers!)
      const excludeForExamples = new Set<string>(excludeForQuiz);
      const workedExamples = pickRelatedQuestions(
        subject,
        lesson,
        section.title.uz,
        2,
        usedExamplesInCourse,
        excludeForExamples
      );

      return {
        ...lesson,
        content: {
          uz: buildEnrichedMarkdown('uz', lesson, section.title.uz, course.title.uz, subject, workedExamples),
          en: buildEnrichedMarkdown('en', lesson, section.title.en, course.title.en, subject, workedExamples),
          ru: buildEnrichedMarkdown('ru', lesson, section.title.ru, course.title.ru, subject, workedExamples),
        },
        quizQuestions,
        durationMinutes: Math.max(lesson.durationMinutes, 15),
      };
    });

    return { ...section, lessons: enrichedLessons };
  });

  const actualLessonCount = enrichedSections.reduce((sum, sec) => sum + sec.lessons.length, 0);
  const actualMinutes = enrichedSections.reduce(
    (sum, sec) => sum + sec.lessons.reduce((ls, l) => ls + l.durationMinutes, 0),
    0
  );

  return {
    ...course,
    sections: enrichedSections,
    lessonCount: actualLessonCount,
    durationHours: Math.max(course.durationHours, Math.ceil(actualMinutes / 60)),
  };
}
