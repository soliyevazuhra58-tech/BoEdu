import type { TestQuestion } from '../../types/boedu';

const pickOptions = (correct: string, distractors: string[]): { options: string[]; correctIndex: number } => {
  const unique = Array.from(new Set([correct, ...distractors])).slice(0, 4);
  while (unique.length < 4) unique.push(`${correct} (${unique.length})`);
  let hash = 0;
  for (let i = 0; i < correct.length; i++) hash = (hash * 31 + correct.charCodeAt(i)) % 97;
  const shift = hash % unique.length;
  const rotated = unique.slice(shift).concat(unique.slice(0, shift));
  return { options: rotated, correctIndex: rotated.indexOf(correct) };
};

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function makeRows(
  subject: TestQuestion['subject'],
  prefix: string,
  source: string,
  attribution: string,
  language: TestQuestion['language'],
  rows: Array<[string, 'easy' | 'medium' | 'hard', string, string, string[], string]>
): TestQuestion[] {
  return rows.map(([topic, difficulty, prompt, correct, distractors, explanation], idx) => {
    const { options, correctIndex } = pickOptions(correct, distractors);
    return {
      id: `${prefix}-${idx + 1}`,
      subject,
      topic,
      difficulty,
      language,
      questionType: 'single_choice',
      prompt,
      options,
      correctIndex,
      explanation,
      source,
      attribution,
      tags: [subject, topic.toLowerCase().replace(/\s+/g, '-')],
    };
  });
}

export function buildMegaMathQuestions(): TestQuestion[] {
  const list: TestQuestion[] = [];

  // 20 GCD / LCM problems
  const pairs: Array<[number, number]> = [
    [12, 18], [16, 24], [15, 25], [20, 30], [14, 21],
    [18, 27], [24, 36], [28, 42], [10, 15], [32, 48],
    [9, 12], [21, 35], [16, 20], [22, 33], [30, 45],
    [14, 28], [26, 39], [18, 30], [40, 60], [25, 40],
  ];
  pairs.forEach(([a, b], i) => {
    const g = gcd(a, b);
    const l = (a * b) / g;
    const askGcd = i % 2 === 0;
    const ans = askGcd ? `${g}` : `${l}`;
    const dist = askGcd ? [`${g * 2}`, `${Math.max(1, g - 2)}`, `${l}`] : [`${l + g}`, `${Math.max(2, l - g)}`, `${a * b}`];
    const { options, correctIndex } = pickOptions(ans, dist);
    list.push({
      id: `math-mega-gl-${i + 1}`,
      subject: 'mathematics',
      topic: askGcd ? 'EKUB' : 'EKUK',
      difficulty: i < 10 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$${a}$ va $${b}$ sonlarining **${askGcd ? 'EKUB' : 'EKUK'}** ini toping.`,
      options,
      correctIndex,
      explanation: askGcd
        ? `$\\text{EKUB}(${a}, ${b}) = ${g}$.`
        : `$\\text{EKUK}(${a}, ${b}) = \\frac{${a} \\cdot ${b}}{${g}} = ${l}$.`,
      source: 'BoEdu Matematika 1000+ (2026)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['mathematics', 'gcd-lcm'],
    });
  });

  // 20 Powers & Roots problems
  for (let i = 1; i <= 20; i++) {
    const base = (i % 4) + 2;
    const m = (i % 4) + 4;
    const n = (i % 3) + 2;
    const exp = m - n;
    const val = Math.pow(base, exp);
    const { options, correctIndex } = pickOptions(`${val}`, [`${val * base}`, `${Math.max(1, Math.round(val / base))}`, `${base * exp}`]);
    list.push({
      id: `math-mega-pow-${i}`,
      subject: 'mathematics',
      topic: 'Darajalar',
      difficulty: exp <= 3 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$\\frac{${base}^{${m}}}{${base}^{${n}}}$ ifodaning qiymatini hisoblang.`,
      options,
      correctIndex,
      explanation: `$${base}^{${m}-${n}} = ${base}^{${exp}} = ${val}$.`,
      source: 'BoEdu Matematika 1000+ (2026)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['mathematics', 'powers'],
    });
  }

  // 20 Factorials, Linear slope, Arithmetic sum, Geometry area
  for (let i = 1; i <= 20; i++) {
    const a = i + 2;
    const b = i + 5;
    const h = (i % 4) + 3;
    if (i % 2 === 0) {
      const area = ((a + b) * h) / 2;
      const { options, correctIndex } = pickOptions(`${area}`, [`${area + h}`, `${(a + b) * h}`, `${Math.max(2, area - h)}`]);
      list.push({
        id: `math-mega-mix-${i}`,
        subject: 'mathematics',
        topic: 'Geometriya: Trapesiya',
        difficulty: 'medium',
        language: 'uz',
        questionType: 'single_choice',
        prompt: `Asoslari $${a}$ va $${b}$, balandligi $${h}$ bo‘lgan trapesiyaning yuzini toping.`,
        options,
        correctIndex,
        explanation: `$S = \\frac{${a} + ${b}}{2} \\cdot ${h} = ${area}$.`,
        source: 'BoEdu Matematika 1000+ (2026)',
        attribution: 'BoEdu Matematika Bo‘limi',
        tags: ['mathematics', 'trapezoid'],
      });
    } else {
      const k = (i % 5) + 2;
      const x = (i % 4) + 3;
      const c = (i % 6) - 2;
      const y = k * x + c;
      const { options, correctIndex } = pickOptions(`${y}`, [`${y + k}`, `${y - k}`, `${k * (x + 1)}`]);
      list.push({
        id: `math-mega-mix-${i}`,
        subject: 'mathematics',
        topic: 'Chiziqli funksiya',
        difficulty: 'easy',
        language: 'uz',
        questionType: 'single_choice',
        prompt: `$f(x) = ${k}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}$ bo‘lsa, $f(${x})$ ni toping.`,
        options,
        correctIndex,
        explanation: `$f(${x}) = ${k}\\cdot ${x} ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = ${y}$.`,
        source: 'BoEdu Matematika 1000+ (2026)',
        attribution: 'BoEdu Matematika Bo‘limi',
        tags: ['mathematics', 'functions'],
      });
    }
  }

  return list;
}

export function buildMegaEnglishQuestions(): TestQuestion[] {
  const verbs: Array<[string, string, string]> = [
    ['begin', 'began', 'begun'], ['break', 'broke', 'broken'], ['bring', 'brought', 'brought'],
    ['build', 'built', 'built'], ['buy', 'bought', 'bought'], ['catch', 'caught', 'caught'],
    ['choose', 'chose', 'chosen'], ['come', 'came', 'come'], ['draw', 'drew', 'drawn'],
    ['drive', 'drove', 'driven'], ['eat', 'ate', 'eaten'], ['fall', 'fell', 'fallen'],
    ['find', 'found', 'found'], ['fly', 'flew', 'flown'], ['forget', 'forgot', 'forgotten'],
    ['give', 'gave', 'given'], ['grow', 'grew', 'grown'], ['hide', 'hid', 'hidden'],
    ['keep', 'kept', 'kept'], ['know', 'knew', 'known'], ['leave', 'left', 'left'],
    ['lose', 'lost', 'lost'], ['make', 'made', 'made'], ['meet', 'met', 'met'],
    ['pay', 'paid', 'paid'],
  ];

  const verbQs: TestQuestion[] = verbs.map(([v1, v2, v3], i) => {
    const askV3 = i % 2 === 0;
    const ans = askV3 ? v3 : v2;
    const dist = askV3 ? [v2, `${v1}ed`, `${v1}ing`] : [v3, `${v1}ed`, `${v1}s`];
    const { options, correctIndex } = pickOptions(ans, dist);
    return {
      id: `en-mega-v-${i + 1}`,
      subject: 'english',
      topic: 'Irregular Verbs',
      difficulty: i < 12 ? 'easy' : 'medium',
      language: 'en',
      questionType: 'single_choice',
      prompt: askV3
        ? `Choose the **past participle (V3)** of **"${v1}"**:`
        : `Choose the **past simple (V2)** of **"${v1}"**:`,
      options,
      correctIndex,
      explanation: `Principal parts: **${v1} — ${v2} — ${v3}**.`,
      source: 'BoEdu English 1000+ (2026)',
      attribution: 'BoEdu English Department',
      tags: ['english', 'irregular-verbs'],
    };
  });

  const extra = makeRows('english', 'en-mega-g', 'BoEdu English 1000+ (2026)', 'BoEdu English Department', 'en', [
    ['Synonyms', 'easy', 'Synonym for **"huge"**:', 'enormous', ['tiny', 'narrow', 'brief'], 'Both "huge" and "enormous" mean very large.'],
    ['Synonyms', 'easy', 'Synonym for **"calm"**:', 'peaceful', ['angry', 'noisy', 'anxious'], '"Peaceful" matches "calm".'],
    ['Synonyms', 'medium', 'Synonym for **"brief"**:', 'short', ['endless', 'heavy', 'ancient'], '"Brief" means lasting a short time.'],
    ['Synonyms', 'medium', 'Synonym for **"rapidly"**:', 'quickly', ['slowly', 'barely', 'calmly'], '"Rapidly" means very fast.'],
    ['Synonyms', 'hard', 'Synonym for **"pragmatic"**:', 'practical', ['idealistic', 'careless', 'emotional'], '"Pragmatic" focuses on realistic outcomes.'],
    ['Antonyms', 'easy', 'Antonym of **"modern"**:', 'ancient', ['recent', 'fresh', 'new'], '"Ancient" means very old.'],
    ['Antonyms', 'easy', 'Antonym of **"bright"**:', 'dim', ['shiny', 'vivid', 'clear'], '"Dim" means lacking light.'],
    ['Antonyms', 'medium', 'Antonym of **"generous"**:', 'stingy', ['kind', 'helpful', 'polite'], '"Stingy" means unwilling to share.'],
    ['Antonyms', 'medium', 'Antonym of **"optional"**:', 'mandatory', ['flexible', 'free', 'casual'], '"Mandatory" means required.'],
    ['Antonyms', 'hard', 'Antonym of **"scarce"**:', 'abundant', ['rare', 'limited', 'missing'], '"Abundant" means plentiful.'],
    ['Grammar', 'easy', 'She ___ never visited London before.', 'has', ['have', 'is', 'did'], 'Third-person singular Present Perfect takes "has".'],
    ['Grammar', 'medium', 'We would stay longer if we ___ more free time.', 'had', ['have', 'will have', 'having'], 'Second Conditional: if + Past Simple.'],
    ['Grammar', 'medium', 'The emails ___ sent two hours ago.', 'were', ['was', 'are', 'have'], 'Plural past passive: "were sent".'],
    ['Grammar', 'medium', 'I prefer reading books ___ watching TV.', 'to', ['than', 'for', 'with'], 'Pattern: "prefer X to Y".'],
    ['Grammar', 'medium', 'He succeeded ___ solving the hardest problem.', 'in', ['at', 'on', 'with'], 'Fixed phrase: "succeed in doing something".'],
    ['Grammar', 'hard', 'Little ___ they know how valuable the lesson was.', 'did', ['do', 'were', 'had'], 'Negative inversion at sentence start uses "did".'],
    ['Grammar', 'easy', 'There are ___ students in the classroom today.', 'several', ['much', 'a little', 'every'], '"Several" modifies countable plural nouns.'],
    ['Grammar', 'medium', 'She asked him if he ___ ready.', 'was', ['is', 'will be', 'are'], 'Reported speech backshifts "is" to "was".'],
    ['Vocabulary', 'easy', 'A person who designs buildings is an ___.', 'architect', ['chemist', 'pilot', 'surgeon'], 'Architects design structures and spaces.'],
    ['Vocabulary', 'medium', 'A book written about one’s own life is an ___.', 'autobiography', ['atlas', 'index', 'glossary'], 'Auto- (self) + bio- (life) + graph (writing).'],
    ['Vocabulary', 'medium', 'Collocation: "___ an exam".', 'take', ['make', 'say', 'build'], 'Standard usage: "take an exam" or "sit an exam".'],
    ['Vocabulary', 'medium', 'Collocation: "___ progress".', 'make', ['do', 'take', 'bring'], 'Standard collocation: "make progress".'],
    ['Vocabulary', 'hard', 'To "verify" a certificate means to ___.', 'confirm it is authentic', ['delete it', 'translate it', 'sell it'], '"Verify" checks validity and truth.'],
    ['Reading', 'easy', 'What is a "summary"?', 'A short overview of main points', ['A word list', 'A bibliography', 'A footnote'], 'Summaries condense key ideas concisely.'],
    ['Reading', 'medium', 'Which word introduces an example?', 'For instance', ['However', 'Therefore', 'Unless'], '"For instance" equals "for example".'],
  ]);

  return [...verbQs, ...extra];
}

export function buildMegaPhysicsQuestions(): TestQuestion[] {
  const kinQs: TestQuestion[] = [];
  for (let i = 1; i <= 15; i++) {
    const v = (i % 5 + 2) * 3;
    const t = (i % 4) + 2;
    const s = v * t;
    const { options, correctIndex } = pickOptions(`${s} m`, [`${s + v} m`, `${Math.max(1, s - v)} m`, `${v + t} m`]);
    kinQs.push({
      id: `phy-mega-kin-${i}`,
      subject: 'physics',
      topic: 'Tekis harakat',
      difficulty: 'easy',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `Jism $${v}\\ \\text{m/s}$ o‘zgarmas tezlikda $${t}\\ \\text{s}$ harakatlandi. Bosib o‘tilgan yo‘l qancha?`,
      options,
      correctIndex,
      explanation: `$S = v \\cdot t = ${v} \\cdot ${t} = ${s}\\ \\text{m}$.`,
      source: 'BoEdu Fizika 1000+ (2026)',
      attribution: 'BoEdu Fizika Bo‘limi',
      tags: ['physics', 'kinematics'],
    });
  }

  const extra = makeRows('physics', 'phy-mega-t', 'BoEdu Fizika 1000+ (2026)', 'BoEdu Fizika Bo‘limi', 'uz', [
    ['Mexanika', 'easy', 'Massa birligi SI tizimida qaysi?', 'kilogramm (kg)', ['gramm (g)', 'nyuton (N)', 'tonna (t)'], 'SI asosiy birligi — kilogramm.'],
    ['Mexanika', 'easy', 'Vaqt birligi SI tizimida qaysi?', 'sekund (s)', ['daqiqa', 'soat', 'millisekund'], 'Asosiy birlik — sekund.'],
    ['Mexanika', 'medium', 'Tezlanishning SI tizimidagi birligi qaysi?', '$\\text{m/s}^2$', ['$\\text{m/s}$', '$\\text{N/s}$', '$\\text{J/m}$'], 'Tezlikning vaqt birligidagi o‘zgarishi.'],
    ['Energiya', 'medium', 'Ish va energiyaning SI birligi qaysi?', 'Joul (J)', ['Vatt (W)', 'Nyuton (N)', 'Paskal (Pa)'], '$1\\ \\text{J} = 1\\ \\text{N}\\cdot\\text{m}$.'],
    ['Bosim', 'easy', 'Bosim birligi qaysi?', 'Paskal (Pa)', ['Joul (J)', 'Amper (A)', 'Kelvin (K)'], '$1\\ \\text{Pa} = 1\\ \\text{N/m}^2$.'],
    ['Gidrostatika', 'medium', 'Arximed kuchi qaysi formula bilan topiladi?', '$F_A = \\rho g V$', ['$F_A = mg$', '$F_A = kx$', '$F_A = UI$'], 'Suyuqlik ichidagi jismni yuqoriga itaruvchi kuch.'],
    ['Gidrostatika', 'medium', 'Paskal qonuniga ko‘ra suyuqlikka berilgan bosim:', 'barcha yo‘nalishlarga bir xil uzatiladi', ['faqat pastga uzatiladi', 'faqat tepaga uzatiladi', 'yo‘qoladi'], 'Gidravlik press shu qonunda ishlaydi.'],
    ['Elektr', 'easy', 'Elektr tok kuchining birligi qaysi?', 'Amper (A)', ['Volt (V)', 'Om ($\\Omega$)', 'Vatt (W)'], 'Tok kuchi $I$ Amper da o‘lchanadi.'],
    ['Elektr', 'easy', 'Elektr kuchlanishning birligi qaysi?', 'Volt (V)', ['Amper (A)', 'Kulon (C)', 'Farad (F)'], 'Kuchlanish $U$ Volt da o‘lchanadi.'],
    ['Elektr', 'easy', 'Elektr zaryadining birligi qaysi?', 'Kulon (C)', ['Amper (A)', 'Tesla (T)', 'Vatt (W)'], '1 Kulon = 1 Amper · 1 sekund.'],
    ['Elektr', 'medium', 'Ketma-ket ulangan rezistorlarda qaysi kattalik bir xil bo‘ladi?', 'Tok kuchi ($I$)', ['Kuchlanish ($U$)', 'Qarshilik ($R$)', 'Quvvat ($P$)'], 'Zanjirning har bir qismidan bir xil tok o‘tadi.'],
    ['Elektr', 'medium', 'Parallel ulangan rezistorlarda qaysi kattalik bir xil?', 'Kuchlanish ($U$)', ['Tok kuchi ($I$)', 'Qarshilik ($R$)', 'Zaryad ($q$)'], 'Barcha tarmoqlar bir xil kuchlanishga ulanadi.'],
    ['Issiqlik', 'easy', 'Qaysi haroratda suv normal bosimda qaynaydi?', '$100^\\circ\\text{C}$', ['$0^\\circ\\text{C}$', '$50^\\circ\\text{C}$', '$273^\\circ\\text{C}$'], 'Normal atmosfera bosimida $100^\\circ\\text{C}$ (373 K).'],
    ['Issiqlik', 'easy', 'Suvning normal sharoitda muzlash harorati qancha?', '$0^\\circ\\text{C}$', ['$-10^\\circ\\text{C}$', '$10^\\circ\\text{C}$', '$100^\\circ\\text{C}$'], '273 K = $0^\\circ\\text{C}$.'],
    ['Issiqlik', 'medium', 'Absolyut nol harorat qanchaga teng?', '$-273.15^\\circ\\text{C}$', ['$0^\\circ\\text{C}$', '$-100^\\circ\\text{C}$', '$-50^\\circ\\text{C}$'], 'Kelvin shkalasida 0 K.'],
    ['Optika', 'easy', 'Yassi ko‘zguda tasvir qanday bo‘ladi?', 'Mavhum va jismga teng', ['Haqiqiy va teskari', 'Kichraytirilgan', 'Kattalashtirilgan'], 'Ko‘zgu ortida simmetrik joylashadi.'],
    ['Optika', 'medium', 'Optik kuch ($D$) birligi qaysi?', 'Dioptriya (dptr)', ['Metr (m)', 'Gerts (Hz)', 'Tesla (T)'], '$D = 1/F$.'],
    ['To‘lqinlar', 'medium', 'Yorug‘lik to‘lqin uzunligi birligi odatda qaysi?', 'nanometr (nm)', ['kilometr', 'litr', 'amper'], 'Ko‘rinadigan yorug‘lik: 380–750 nm.'],
    ['Atom', 'easy', 'Atom yadrosi qaysi zarrachalardan tuzilgan?', 'Proton va neytron', ['Elektron va foton', 'Faqat elektron', 'Pozitron'], 'Proton (+) va neytron (0) yadroni tashkil qiladi.'],
    ['Atom', 'medium', 'Neytral atomda protonlar soni nimaga teng?', 'Elektronlar soniga', ['Neytronlar soniga', 'Massa soniga', 'Atom hajmiga'], 'Musbat va manfiy zaryadlar tenglashadi.'],
    ['Kosmologiya', 'easy', 'Yer Quyosh atrofida bir marta aylanib chiqish vaqti:', '365.25 kun (1 yil)', ['24 soat', '30 kun', '12 soat'], 'Shu sababli har 4 yilda kabisa yili bo‘ladi.'],
    ['Kosmologiya', 'easy', 'Oyning Yer atrofida aylanish davri taxminan qancha?', '27–29 kun', ['7 kun', '365 kun', '1 kun'], 'Bir oy tushunchasi shu davrdan kelib chiqqan.'],
    ['Mexanika', 'medium', 'Prujina bikrlik kuchi (Guk qonuni) formulasi:', '$F = k\\Delta x$', ['$F = ma$', '$F = \\mu N$', '$F = mg$'], 'Elastiklik kuchi deformatsiyaga proporsional.'],
    ['Elektr', 'hard', 'Transformator qaysi tokda ishlaydi?', 'O‘zgaruvchan tokda', ['O‘zgarmas tokda', 'Faqat statik zaryadda', 'Vakuumda'], 'Magnit oqimi o‘zgarishi induksiya hosil qiladi.'],
    ['Mexanika', 'hard', 'Birinchi kosmik tezlik Yer uchun taxminan qancha?', '7.9 km/s', ['11.2 km/s', '3.4 km/s', '1.0 km/s'], 'Sun’iy yo‘ldosh orbitasida qolish tezligi.'],
  ]);

  return [...kinQs, ...extra];
}

export function buildMegaChemistryQuestions(): TestQuestion[] {
  const elements: Array<[string, string, number]> = [
    ['Vodorod', 'H', 1], ['Geliy', 'He', 2], ['Litiy', 'Li', 3], ['Bor', 'B', 5],
    ['Azot', 'N', 7], ['Ftor', 'F', 9], ['Neon', 'Ne', 10], ['Natriy', 'Na', 11],
    ['Magniy', 'Mg', 12], ['Alyuminiy', 'Al', 13], ['Kremniy', 'Si', 14], ['Fosfor', 'P', 15],
    ['Oltingugurt', 'S', 16], ['Xlor', 'Cl', 17], ['Kaliy', 'K', 19], ['Kalsiy', 'Ca', 20],
    ['Temir', 'Fe', 26], ['Mis', 'Cu', 29], ['Rux', 'Zn', 30], ['Yod', 'I', 53],
  ];

  const elemQs: TestQuestion[] = elements.map(([name, sym, z], i) => {
    const askSym = i % 2 === 0;
    const ans = askSym ? sym : `${z}`;
    const dist = askSym
      ? [elements[(i + 1) % elements.length][1], elements[(i + 3) % elements.length][1], elements[(i + 5) % elements.length][1]]
      : [`${z + 1}`, `${Math.max(1, z - 1)}`, `${z + 2}`];
    const { options, correctIndex } = pickOptions(ans, dist);
    return {
      id: `chm-mega-el-${i + 1}`,
      subject: 'chemistry',
      topic: 'Davriy jadval',
      difficulty: z <= 12 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: askSym
        ? `**${name}** elementining kimyoviy belgisi qaysi?`
        : `**${name} (${sym})** elementining tartib raqami qancha?`,
      options,
      correctIndex,
      explanation: `${name}: belgisi **${sym}**, tartib raqami **${z}**.`,
      source: 'BoEdu Kimyo 1000+ (2026)',
      attribution: 'BoEdu Kimyo Bo‘limi',
      tags: ['chemistry', 'periodic-table'],
    };
  });

  const extra = makeRows('chemistry', 'chm-mega-r', 'BoEdu Kimyo 1000+ (2026)', 'BoEdu Kimyo Bo‘limi', 'uz', [
    ['Kislota', 'easy', 'Xlorid kislota formulasi qaysi?', '$\\text{HCl}$', ['$\\text{H}_2\\text{SO}_4$', '$\\text{HNO}_3$', '$\\text{NaCl}$'], 'Oshqozon shirasida ham oz miqdorda mavjud.'],
    ['Kislota', 'medium', 'Nitrat kislota formulasi qaysi?', '$\\text{HNO}_3$', ['$\\text{HCl}$', '$\\text{NH}_3$', '$\\text{H}_2\\text{CO}_3$'], 'Kuchli oksidlovchi kislota.'],
    ['Asos', 'easy', 'Natriy gidroksid (o‘yuvchi natriy) formulasi:', '$\\text{NaOH}$', ['$\\text{NaCl}$', '$\\text{Na}_2\\text{CO}_3$', '$\\text{KOH}$'], 'Kuchli ishqor.'],
    ['Tuz', 'medium', 'Ichimlik sodasi formulasi qaysi?', '$\\text{NaHCO}_3$', ['$\\text{Na}_2\\text{CO}_3$', '$\\text{NaOH}$', '$\\text{CaCO}_3$'], 'Natriy gidrokarbonat.'],
    ['Tuz', 'medium', 'Ohaktosh va bo‘rning asosiy tarkibi:', '$\\text{CaCO}_3$', ['$\\text{CaO}$', '$\\text{CaCl}_2$', '$\\text{Na}_2\\text{SO}_4$'], 'Kalsiy karbonat.'],
    ['Organik', 'medium', 'Etilen ($\\text{C}_2\\text{H}_4$) qaysi sinfga kiradi?', 'Alkenlar', ['Alkanlar', 'Alkinlar', 'Spirtlar'], 'Qo‘sh bog‘ saqlaydi.'],
    ['Organik', 'medium', 'Atsetilen ($\\text{C}_2\\text{H}_2$) qaysi sinfga kiradi?', 'Alkinlar', ['Alkanlar', 'Alkenlar', 'Aromatik'], 'Uch bog‘ saqlaydi.'],
    ['Organik', 'medium', 'Benzolning kimyoviy formulasi qaysi?', '$\\text{C}_6\\text{H}_6$', ['$\\text{C}_6\\text{H}_{12}$', '$\\text{C}_6\\text{H}_{14}$', '$\\text{C}_2\\text{H}_6$'], 'Aromatik halqali uglevodorod.'],
    ['Organik', 'easy', 'Sirka kislota formulasi qaysi?', '$\\text{CH}_3\\text{COOH}$', ['$\\text{C}_2\\text{H}_5\\text{OH}$', '$\\text{HCHO}$', '$\\text{CH}_4$'], 'Etanoik kislota.'],
    ['Gaz', 'easy', 'Yonishni qo‘llab-quvvatlovchi gaz qaysi?', 'Kislorod ($\\text{O}_2$)', ['Azot', 'Geliy', 'Karbonat angidrid'], 'Yonish oksidlanish reaksiyasidir.'],
    ['Gaz', 'easy', 'Eng yengil gaz qaysi?', 'Vodorod ($\\text{H}_2$)', ['Geliy', 'Kislorod', 'Azot'], 'Molyar massasi atigi 2 g/mol.'],
    ['Kimyo', 'medium', 'Metallar elektr tokini nima sababdan yaxshi o‘tkazadi?', 'Erkin elektronlar tufayli', ['Protonlar tufayli', 'Neytronlar tufayli', 'Og‘irlik tufayli'], 'Metall bog‘lanishda elektron gazi mavjud.'],
    ['Kimyo', 'medium', 'Oqsil monomerlari qaysilar?', 'Aminokislotalar', ['Uglevodlar', 'Alkanlar', 'Tuzlar'], 'Peptid bog‘i bilan ulanadi.'],
    ['Eritma', 'easy', 'Universal erituvchi deb qaysi modda ataladi?', 'Suv ($\\text{H}_2\\text{O}$)', ['Benzin', 'Simob', 'Efir'], 'Qutbli molekulasi ko‘p moddalarni eritadi.'],
    ['Reaksiya', 'medium', 'Issiqlik ajralib chiqadigan reaksiya qanday ataladi?', 'Ekzotermik', ['Endotermik', 'Katalitik', 'Qaytar'], 'Yonish reaksiyalari ekzotermikdir.'],
    ['Reaksiya', 'medium', 'Issiqlik yutiladigan reaksiya qanday ataladi?', 'Endotermik', ['Ekzotermik', 'Neytrallanish', 'Oksidlanish'], 'Masalan, ohaktoshning parchalanishi.'],
    ['Metall', 'easy', 'Xona haroratida suyuq bo‘lgan yagona metall:', 'Simob (Hg)', ['Galliy', 'Natriy', 'Mis'], 'Termometrlarda ishlatilgan.'],
    ['Stexiometriya', 'medium', '$\\text{O}_2$ ning molyar massasi qancha?', '32 g/mol', ['16 g/mol', '28 g/mol', '44 g/mol'], '$2 \\times 16 = 32\\ \\text{g/mol}$.'],
    ['Stexiometriya', 'medium', '$\\text{NaOH}$ ning molyar massasi qancha?', '40 g/mol', ['23 g/mol', '39 g/mol', '56 g/mol'], '$23 + 16 + 1 = 40\\ \\text{g/mol}$.'],
    ['Kislota', 'easy', 'Lakmus qog‘ozi kislotali muhitda qaysi rangga kiradi?', 'Qizil', ['Ko‘k', 'Yashil', 'Sariq'], 'Ishqoriy muhitda esa ko‘k rangga kiradi.'],
  ]);

  return [...elemQs, ...extra];
}

export function buildMegaBiologyQuestions(): TestQuestion[] {
  return makeRows('biology', 'bio-mega', 'BoEdu Biologiya 1000+ (2026)', 'BoEdu Tabiiy Fanlar', 'uz', [
    ['Sitologiya', 'easy', 'Yadrosiz (prokariot) organizmlarga qaysi biri kiradi?', 'Bakteriyalar', ['O‘simliklar', 'Hayvonlar', 'Zamburug‘lar'], 'Bakteriyalarda shakllangan yadro yo‘q.'],
    ['Sitologiya', 'easy', 'O‘simlik hujayra devori qaysi moddadan tuzilgan?', 'Sellyuloza', ['Xitin', 'Glikogen', 'Kraxmal'], 'Sellyuloza qattiq tayanch vazifasini bajaradi.'],
    ['Sitologiya', 'medium', 'Zamburug‘ hujayra devorida qaysi modda bo‘ladi?', 'Xitin', ['Sellyuloza', 'Kraxmal', 'Insulin'], 'Xitin bo‘g‘imoyoqlilarda ham uchraydi.'],
    ['Sitologiya', 'medium', 'Hujayrada moddalarni parchalovchi organoid:', 'Lizosoma', ['Ribosoma', 'Xloroplast', 'Yadrocha'], 'Gidrolitik fermentlar saqlaydi.'],
    ['Sitologiya', 'medium', 'Oqsil va lipidlarni qadoqlab tashish bilan shug‘ullanadigan organoid:', 'Golji majmuasi', ['Lizosoma', 'Sentriola', 'Vakuola'], 'Hujayraning pochta bo‘limi kabi ishlaydi.'],
    ['Botanika', 'easy', 'O‘simliklarda yashil rangni beruvchi pigment:', 'Xlorofill', ['Gemoglobin', 'Melanin', 'Karotin'], 'Quyosh nurini yutadi.'],
    ['Botanika', 'medium', 'Organik moddalarni bargdan ildizga tashuvchi to‘qima:', 'Floema', ['Ksilema', 'Mexanik', 'Qoplovchi'], 'Ksilema suv, floema organik modda tashiydi.'],
    ['Botanika', 'medium', 'Barglarda gaz almashinuvi qaysi tuzilma orqali boradi?', 'Og‘izchalar (stomata)', ['Ildiz tukchasi', 'Poya', 'Gultoj'], 'CO₂ kiradi, O₂ va suv bug‘i chiqadi.'],
    ['Anatomiya', 'easy', 'Inson qonining nechta asosiy guruhi bor?', '4 ta (I, II, III, IV)', ['2 ta', '3 ta', '6 ta'], 'ABO tizimiga ko‘ra 4 guruh.'],
    ['Anatomiya', 'medium', 'Qaysi qon guruhi universal donor hisoblanadi?', 'I (O)', ['IV (AB)', 'II (A)', 'III (B)'], 'Eritrotsitlarida antigen yo‘q.'],
    ['Anatomiya', 'medium', 'Qaysi qon guruhi universal retsipiyent hisoblanadi?', 'IV (AB)', ['I (O)', 'II (A)', 'III (B)'], 'Plazmasida antitela yo‘q.'],
    ['Anatomiya', 'easy', 'Inson ko‘zida yorug‘likni qabul qiluvchi qism:', 'To‘r parda (retina)', ['Shox parda', 'Gavhar', 'Rangdor parda'], 'Tayoqcha va kolbacha retseptorlari joylashgan.'],
    ['Anatomiya', 'easy', 'Tish emalini mustahkamlovchi kimyoviy element:', 'Ftor va kalsiy', ['Simob', 'Qo‘rg‘oshin', 'Uglerod'], 'Kalsiy suyak va tish asosi.'],
    ['Anatomiya', 'medium', 'Qonni yurakdan olib ketuvchi tomirlar:', 'Arteriyalar', ['Venalar', 'Limfa tugunlari', 'Bronxlar'], 'Arteriyalar qalin elastik devorga ega.'],
    ['Anatomiya', 'medium', 'Qonni yurakka qaytaruvchi tomirlar:', 'Venalar', ['Arteriyalar', 'Kapillyarlar', 'Traxeya'], 'Venalarda qon oqimini yo‘naltiruvchi klapanlar bor.'],
    ['Anatomiya', 'medium', 'O‘pkada gaz almashinuvi qaysi tuzilmada kechadi?', 'Alveolalar', ['Bronxlar', 'Nefronlar', 'Neyronlar'], 'Yupqa devorli pufakchalar.'],
    ['Genetika', 'easy', 'Insonning somatik hujayrasida nechta xromosoma bor?', '46 ta (23 juft)', ['23 ta', '48 ta', '44 ta'], 'Jinsiy hujayralarda esa 23 ta.'],
    ['Genetika', 'medium', 'Ayollarda jinsiy xromosomalar jufti qanday?', 'XX', ['XY', 'YY', 'XO'], 'Erkaklarda esa XY.'],
    ['Genetika', 'medium', 'DNK qo‘sh spiral modelini kimlar kashf etgan?', 'Uotson va Krik', ['Mendel', 'Darvin', 'Paster'], '1953-yilda e’lon qilingan.'],
    ['Biokimyo', 'easy', 'Inson organizmidagi asosiy tez energiya manbai:', 'Uglevodlar (glyukoza)', ['Vitaminlar', 'Tuzlar', 'Suv'], '1 g uglevod ~4.1 kkal beradi.'],
    ['Biokimyo', 'easy', '1 gramm yog‘ oksidlanganda qancha energiya ajraladi?', '~9.3 kkal', ['~4.1 kkal', '~1 kkal', '~20 kkal'], 'Yog‘lar eng ko‘p energiya saqlaydi.'],
    ['Vitamin', 'easy', 'Scurvy (singa) kasalligi qaysi vitamin yetishmasligidan kelib chiqadi?', 'Vitamin C', ['Vitamin D', 'Vitamin A', 'Vitamin K'], 'Sitrus mevalar va na’matakda ko‘p.'],
    ['Vitamin', 'easy', 'Raxit kasalligi qaysi vitamin yetishmasligidan paydo bo‘ladi?', 'Vitamin D', ['Vitamin C', 'Vitamin B1', 'Vitamin E'], 'Quyosh nuri ta’sirida terida sintezlanadi.'],
    ['Vitamin', 'easy', 'Shabko‘rlik (qorong‘ida yomon ko‘rish) qaysi vitamin yetishmovchiligi?', 'Vitamin A', ['Vitamin D', 'Vitamin K', 'Vitamin B12'], 'Sabzi va jigar tarkibida ko‘p.'],
    ['Mikrobiologiya', 'medium', 'Bakteriyalarga qarshi qo‘llaniladigan dorilar:', 'Antibiotiklar', ['Vaksinalar', 'Vitaminlar', 'Insulin'], 'Viruslarga ta’sir qilmaydi.'],
    ['Mikrobiologiya', 'easy', 'Penitsillinni kim kashf etgan?', 'Aleksandr Fleming', ['Lui Paster', 'Robert Kox', 'Ibn Sino'], '1928-yilda mog‘or zamburug‘idan ajratgan.'],
    ['Ekologiya', 'medium', 'Oziq zanjirida bir darajadan ikkinchisiga energiyaning qancha qismi o‘tadi?', '~10%', ['~50%', '~90%', '~1%'], 'Lindemanning 10% qoidasi.'],
    ['Ekologiya', 'easy', 'Ozon qatlami qaysi nurlardan himoya qiladi?', 'Ultrabinafsha (UV)', ['Infrqizil', 'Radio to‘lqin', 'Tovush'], 'Stratosferada joylashgan.'],
    ['Zoologiya', 'easy', 'Qaysi sutemizuvchi ucha oladi?', 'Ko‘rshapalak', ['Pingvin', 'Toshbaqa', 'Straus'], 'Qo‘lqanotlilar turkumi.'],
    ['Zoologiya', 'easy', 'Baliqlar nafas olish organi qaysi?', 'Jabra', ['O‘pka', 'Traxeya', 'Teri'], 'Suvda erigan kislorodni oladi.'],
    ['Anatomiya', 'medium', 'Bosh miyadagi muvozanat va harakat uyg‘unligi markazi:', 'Miyacha', ['Orqa miya', 'Gipotalamus', 'Ko‘prik'], 'Musiqa va sport koordinatsiyasini boshqaradi.'],
    ['Anatomiya', 'hard', 'Qon bosimini o‘lchash asbobi:', 'Tonometr', ['Termometr', 'Barometr', 'Spidometr'], 'Normal bosim ~120/80 mm sim. ust.'],
    ['Botanika', 'medium', 'Qo‘sh urug‘lanishni kim kashf etgan?', 'S. Navashin', ['G. Mendel', 'K. Linney', 'R. Guk'], '1898-yilda yopiq urug‘lilarda aniqlagan.'],
    ['Genetika', 'hard', 'Start kodon (oqsillarning boshlanishi) qaysi?', 'AUG', ['UAA', 'UAG', 'UGA'], 'Metionin aminokislotasini kodlaydi.'],
    ['Anatomiya', 'easy', 'Inson tanasidagi eng qattiq modda:', 'Tish emali', ['Suyak', 'Tog‘ay', 'Tirnoq'], '95% dan ortiq mineral moddalardan iborat.'],
  ]);
}

export function buildMegaHistoryQuestions(): TestQuestion[] {
  return makeRows('history', 'his-mega', 'BoEdu Tarix 1000+ (2026)', 'BoEdu Tarix Bo‘limi', 'uz', [
    ['O‘zbekiston', 'easy', 'Amir Temur qaysi shaharda tug‘ilgan?', 'Shahrisabz (Xo‘ja Ilg‘or)', ['Buxoro', 'Xiva', 'Toshkent'], '1336-yil 9-aprelda tug‘ilgan.'],
    ['O‘zbekiston', 'medium', 'Amir Temurning mashhur tuzuklar to‘plami:', '“Temur tuzuklari”', ['“Boburnoma”', '“Zafarnoma”', '“Shahnoma”'], 'Davlat boshqaruvi qonun-qoidalari.'],
    ['O‘zbekiston', 'easy', 'Samarqanddagi Go‘ri Amir maqbarasida kim dafn etilgan?', 'Amir Temur', ['Ibn Sino', 'Alisher Navoiy', 'Al-Xorazmiy'], 'Temuriylar oilaviy xilxonasi.'],
    ['O‘zbekiston', 'medium', 'Ulug‘bekning mashhur yulduzlar katalogi:', '“Ziji jadidi Ko‘ragoniy”', ['“Tib qonunlari”', '“Qutadg‘u bilig”', '“Xamsa”'], '1018 ta yulduz koordinatasi kiritilgan.'],
    ['O‘zbekiston', 'easy', 'Alisher Navoiy qaysi yilda tug‘ilgan?', '1441-yil', ['1405-yil', '1483-yil', '1501-yil'], '1441-yil 9-fevralda Hirotda tug‘ilgan.'],
    ['O‘zbekiston', 'easy', 'Zahiriddin Muhammad Bobur qaysi yilda tug‘ilgan?', '1483-yil', ['1441-yil', '1526-yil', '1336-yil'], 'Andijonda tug‘ilgan.'],
    ['O‘zbekiston', 'medium', 'O‘zbekiston Davlat gerbi qachon qabul qilingan?', '1992-yil 2-iyul', ['1991-yil 18-noyabr', '1992-yil 8-dekabr', '1992-yil 10-dekabr'], 'Gerbda Humo qushi tasvirlangan.'],
    ['O‘zbekiston', 'medium', 'O‘zbekiston Davlat madhiyasi qachon qabul qilingan?', '1992-yil 10-dekabr', ['1991-yil 1-sentabr', '1992-yil 2-iyul', '1993-yil 1-sentabr'], 'Abdulla Oripov so‘zi, Mutal Burhonov musiqasi.'],
    ['O‘zbekiston', 'easy', 'O‘zbek tiliga davlat tili maqomi qachon berilgan?', '1989-yil 21-oktabr', ['1991-yil 1-sentabr', '1992-yil 8-dekabr', '1995-yil 1-yanvar'], 'Har yili 21-oktabr nishonlanadi.'],
    ['Ilm-fan', 'easy', 'Abu Rayhon Beruniy qaysi sohalar bilan mashhur?', 'Astronomiya, geografiya, matematika', ['Faqat adabiyot', 'Faqat me’morchilik', 'Faqat musiqa'], 'Yer radiusini yuksak aniqlikda o‘lchagan.'],
    ['Ilm-fan', 'medium', 'Ahmad al-Farg‘oniy Yevropada qanday nom bilan tanilgan?', 'Alfraganus', ['Avicenna', 'Algoritmi', 'Tamerlan'], 'Nilometr qurilmasini loyihalagan.'],
    ['Ilm-fan', 'medium', 'Abu Ali ibn Sino Yevropada qanday nom bilan mashhur?', 'Avicenna', ['Alfraganus', 'Avveroes', 'Biruni'], '“Tib qonunlari” asrlar davomida darslik bo‘lgan.'],
    ['Qadimgi davr', 'easy', 'O‘zbekistondagi eng qadimiy shaharlardan biri — Afrosiyob qaysi shaharning qadimiy nomi?', 'Samarqand', ['Buxoro', 'Xiva', 'Qo‘qon'], '2750 yildan ortiq tarixga ega.'],
    ['Qadimgi davr', 'medium', 'Spitamen qaysi sarkardaga qarshi kurashgan?', 'Aleksandr Makedonskiy', ['Chingizxon', 'Doro I', 'Kir II'], 'Mil. avv. 329–327 yillar.'],
    ['O‘zbekiston', 'medium', 'Minorai Kalon qaysi shaharda joylashgan?', 'Buxoro', ['Samarqand', 'Xiva', 'Termiz'], '1127-yilda Qoraxoniylar davrida qurilgan.'],
    ['O‘zbekiston', 'medium', 'Kaltaminor minorasi qaysi shaharda joylashgan?', 'Xiva', ['Buxoro', 'Samarqand', 'Toshkent'], 'Ichan-qal’aning mashhur yodgorligi.'],
    ['O‘zbekiston', 'medium', 'O‘zbekiston tarixidagi uch xonlik:', 'Buxoro, Xiva, Qo‘qon', ['Samarqand, Toshkent, Xiva', 'Termiz, Nukus, Buxoro', 'Andijon, Urganch, Qarshi'], 'XVIII–XIX asrlarda mavjud bo‘lgan.'],
    ['Jahon tarixi', 'easy', 'Rim shahri qaysi davlat hududida joylashgan?', 'Italiya', ['Gretsiya', 'Ispaniya', 'Fransiya'], 'Qadimgi Rim imperiyasi poytaxti.'],
    ['Jahon tarixi', 'easy', 'Buyuk Xitoy devori qaysi davlatda?', 'Xitoy', ['Yaponiya', 'Hindiston', 'Koreya'], 'Dunyoning eng uzun mudofaa inshooti.'],
    ['Jahon tarixi', 'medium', 'Xristofor Kolumb Amerikaga qachon yetib borgan?', '1492-yil', ['1453-yil', '1519-yil', '1600-yil'], 'Buyuk geografik kashfiyotlar boshlanishi.'],
    ['Jahon tarixi', 'medium', 'Yer sharini ilk bor aylanib chiqqan ekspeditsiya rahbari:', 'Fernando Magellan', ['Kolumb', 'Vasko da Gama', 'Marko Polo'], '1519–1522 yillar.'],
    ['Jahon tarixi', 'medium', 'Telefonni 1876-yilda kim patentlagan?', 'Aleksandr Bell', ['Tomas Edison', 'Nikola Tesla', 'Albert Eynshteyn'], 'Aloqa sohasidagi ulkan ixtiro.'],
    ['Jahon tarixi', 'easy', 'Inson ilk bor Oyga qachon qadam qo‘ygan?', '1969-yil', ['1961-yil', '1957-yil', '1975-yil'], 'Apollon-11 missiyasi, Nil Armstrong.'],
    ['Jahon tarixi', 'easy', 'Birinchi sun’iy yo‘ldosh (Sputnik) qachon uchirilgan?', '1957-yil', ['1961-yil', '1969-yil', '1945-yil'], 'Kosmik eraning boshlanishi.'],
    ['Jahon tarixi', 'medium', 'AQSH Mustaqillik deklaratsiyasi qachon qabul qilingan?', '1776-yil', ['1789-yil', '1865-yil', '1914-yil'], '4-iyul kuni e’lon qilingan.'],
    ['Jahon tarixi', 'medium', 'Yevropa Ittifoqining markaziy shahri (shtab-kvartirasi):', 'Bryussel', ['London', 'Vena', 'Rim'], 'Belgiya poytaxti.'],
    ['Jahon tarixi', 'easy', 'BMT bosh qarorgohi qaysi shaharda?', 'Nyu-York', ['Jeneva', 'Parij', 'Tokyo'], 'AQSHda joylashgan.'],
    ['Jahon tarixi', 'medium', 'Konstantinopol qachon Usmonlilar tomonidan egallangan?', '1453-yil', ['1492-yil', '1370-yil', '1526-yil'], 'O‘rta asrlar yakuniy sanasi sifatida olinadi.'],
    ['Jahon tarixi', 'medium', 'Toj Mahal maqbarasi qaysi davlatda joylashgan?', 'Hindiston', ['Eron', 'Turkiya', 'Misr'], 'Shoh Jahon tomonidan Agra shahrida qurdirilgan.'],
    ['Jahon tarixi', 'medium', '“Mona Liza” asari muallifi kim?', 'Leonardo da Vinchi', ['Mikelanjelo', 'Rafael', 'Pikasso'], 'Italiya Uyg‘onish davri durdonasi.'],
    ['O‘zbekiston', 'easy', 'Jadid maktablari asoschilaridan biri, “Padarkush” muallifi:', 'Mahmudxo‘ja Behbudiy', ['Bobur', 'Lutfiy', 'Navoiy'], '1911-yilda yozilgan ilk o‘zbek dramasi.'],
    ['O‘zbekiston', 'medium', 'Toshkent metropoliteni qachon ishga tushirilgan?', '1977-yil', ['1966-yil', '1985-yil', '1991-yil'], 'Markaziy Osiyodagi birinchi metro.'],
    ['O‘zbekiston', 'easy', 'Toshkent zilzilasi qaysi yilda yuz bergan?', '1966-yil', ['1977-yil', '1950-yil', '1980-yil'], 'Shahar qayta tiklanib zamonaviy qiyofa oldi.'],
    ['Jahon tarixi', 'hard', 'G‘arbiy Rim imperiyasi qaysi yilda qulagan?', '476-yil', ['395-yil', '1453-yil', '800-yil'], 'Qadimgi dunyo tarixi tugagan sana.'],
    ['O‘zbekiston', 'hard', '“Devonu lug‘otit-turk” qaysi asrda yozilgan?', 'XI asr (1072–1074)', ['IX asr', 'XV asr', 'XIII asr'], 'Mahmud Qoshg‘ariy yaratgan ensiklopedik lug‘at.'],
  ]);
}

export function buildMegaInformaticsQuestions(): TestQuestion[] {
  const binQs: TestQuestion[] = [];
  for (let i = 1; i <= 10; i++) {
    const n = i * 2 + 3;
    const bin = n.toString(2);
    const { options, correctIndex } = pickOptions(bin, [(n + 1).toString(2), (n - 1).toString(2), (n + 2).toString(2)]);
    binQs.push({
      id: `inf-mega-b-${i}`,
      subject: 'informatics',
      topic: 'Ikkilik sanoq sistemasi',
      difficulty: n <= 12 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `O‘nlikdagi **$${n}$** sonini ikkilik sanoq sistemasiga o‘tkazing.`,
      options,
      correctIndex,
      explanation: `$${n}_{10} = ${bin}_2$.`,
      source: 'BoEdu IT 1000+ (2026)',
      attribution: 'BoEdu IT Bo‘limi',
      tags: ['informatics', 'binary'],
    });
  }

  const extra = makeRows('informatics', 'inf-mega-t', 'BoEdu IT 1000+ (2026)', 'BoEdu IT Bo‘limi', 'uz', [
    ['Ma’lumot o‘lchovi', 'easy', '1 megabayt (MB) necha kilobayt (KB)?', '1024 KB', ['100 KB', '512 KB', '2048 KB'], '$2^{10} = 1024$ KB.'],
    ['Ma’lumot o‘lchovi', 'easy', '1 gigabayt (GB) necha megabayt (MB)?', '1024 MB', ['100 MB', '512 MB', '10000 MB'], 'Ikkilik hisoblashda $1024$ MB.'],
    ['Apparat', 'easy', 'Kompyuterning “miyasi” deb qaysi qurilma ataladi?', 'Protsessor (CPU)', ['Monitor', 'Printer', 'Klaviatura'], 'Barcha hisob-kitoblarni bajaradi.'],
    ['Apparat', 'easy', 'Tezkor xotira qisqartmasi:', 'RAM', ['ROM', 'USB', 'LAN'], 'Random Access Memory.'],
    ['Dasturlash', 'easy', 'JavaScript tilida o‘zgarmas e’lon qilish kalit so‘zi:', 'const', ['varx', 'letvar', 'def'], '`const` qayta tayinlashga yo‘l qo‘ymaydi.'],
    ['Dasturlash', 'easy', 'HTML da eng katta sarlavha tegi qaysi?', '<h1>', ['<h6>', '<head>', '<p>'], '`h1` asosiy sarlavha.'],
    ['Dasturlash', 'easy', 'HTML da havola (link) tegi:', '<a>', ['<img>', '<div>', '<span>'], '`<a href="...">`.'],
    ['Dasturlash', 'medium', 'CSS da ichki bo‘shliq (padding) nimani belgilaydi?', 'Matn va chegara orasidagi masofa', ['Chegara tashqarisidagi masofa', 'Shrift o‘lchami', 'Rang'], 'Margin — tashqi, padding — ichki.'],
    ['Dasturlash', 'medium', 'JSON formatida kalitlar qanday tirnoqda yoziladi?', 'Qo‘sh tirnoqda ("key")', ['Bitta tirnoqda', 'Tirnoqsiz', 'Qavsda'], 'JSON standarti qat’iy qo‘sh tirnoq talab qiladi.'],
    ['Algoritm', 'medium', 'Quick Sort o‘rtacha vaqt murakkabligi:', '$O(n \\log n)$', ['$O(n^2)$', '$O(n)$', '$O(1)$'], 'Divide and conquer algoritmi.'],
    ['Algoritm', 'medium', 'Hash Map da kalit bo‘yicha o‘rtacha qidiruv tezligi:', '$O(1)$', ['$O(n)$', '$O(\\log n)$', '$O(n^2)$'], 'Doimiy vaqtda ishlaydi.'],
    ['SQL', 'easy', 'Jadvalga yangi yozuv qo‘shish SQL buyrug‘i:', 'INSERT', ['SELECT', 'DROP', 'ALTER'], '`INSERT INTO table VALUES (...)`.'],
    ['SQL', 'easy', 'Mavjud yozuvni o‘zgartirish SQL buyrug‘i:', 'UPDATE', ['INSERT', 'DELETE', 'SHOW'], '`UPDATE table SET ... WHERE ...`.'],
    ['SQL', 'medium', 'Natijalarni kamayish tartibida saralash:', 'ORDER BY col DESC', ['SORT DESC', 'GROUP BY DESC', 'FILTER DESC'], 'DESC = descending.'],
    ['Tarmoq', 'easy', 'Mahalliy tarmoq qisqartmasi:', 'LAN', ['WAN', 'CPU', 'RAM'], 'Local Area Network.'],
    ['Tarmoq', 'medium', 'IPv4 manzili necha bitdan iborat?', '32 bit', ['16 bit', '64 bit', '128 bit'], '4 ta oktet (`192.168.1.1`).'],
    ['Xavfsizlik', 'medium', '2FA nimani anglatadi?', 'Ikki bosqichli tasdiqlash', ['Ikki faylli arxiv', 'Tezkor tarmoq', 'Yashirin rejim'], 'Parol + SMS/authenticator kod.'],
    ['Git', 'easy', 'Yangi Git omborini yaratish buyrug‘i:', 'git init', ['git stop', 'git make', 'git start'], '`.git` papkasini yaratadi.'],
    ['Git', 'medium', 'Uzoq serverdagi o‘zgarishlarni yuklab olish:', 'git pull', ['git push', 'git add', 'git rm'], 'Fetch + merge bajaradi.'],
    ['AI', 'easy', 'Matnni tushunuvchi va generatsiya qiluvchi modellar:', 'LLM (Large Language Model)', ['SQL', 'CSS', 'BIOS'], 'Transformer arxitekturasiga asoslangan.'],
  ]);

  return [...binQs, ...extra];
}

export function buildMegaUzbekLitQuestions(): TestQuestion[] {
  return makeRows('uzbek_literature', 'uz-mega', 'BoEdu Filologiya 1000+ (2026)', 'BoEdu Filologiya Bo‘limi', 'uz', [
    ['Adabiyot', 'easy', 'Alisher Navoiyning “Xamsa”sidagi birinchi doston:', '“Hayrat ul-abror”', ['“Farhod va Shirin”', '“Layli va Majnun”', '“Saddi Iskandariy”'], 'Falsafiy-axloqiy doston.'],
    ['Adabiyot', 'easy', '“Xamsa”dagi ikkinchi doston qaysi?', '“Farhod va Shirin”', ['“Sab’ai sayyor”', '“Hayrat ul-abror”', '“Layli va Majnun”'], 'Mehnat, ilm va muhabbat dostoni.'],
    ['Adabiyot', 'medium', '“Sab’ai sayyor” so‘zining ma’nosi nima?', 'Yetti sayyora', ['Besh doston', 'Ikki qalb', 'Oltin bog‘'], 'Yetti hikoyadan iborat doston.'],
    ['Adabiyot', 'medium', '“O‘tkan kunlar” romanidagi bosh qahramonlar:', 'Otabek va Kumush', ['Anvar va Ra’no', 'Yusuf va Zaynab', 'Mirzakarim va Zeb'], 'O‘zbek romanchiligi durdonasi.'],
    ['Adabiyot', 'medium', '“Mehrobdan chayon” romanining muallifi kim?', 'Abdulla Qodiriy', ['Cho‘lpon', 'Oybek', 'Said Ahmad'], 'Anvar va Ra’no muhabbati tasvirlangan.'],
    ['Adabiyot', 'easy', '“Mening o‘g‘rigina bolam” hikoyasi muallifi:', 'G‘afur G‘ulom', ['Abdulla Qahhor', 'Oybek', 'O‘tkir Hoshimov'], 'Mehribonlik va insoniylik haqida.'],
    ['Adabiyot', 'medium', '“Bemor” hikoyasining muallifi kim?', 'Abdulla Qahhor', ['Said Ahmad', 'G‘afur G‘ulom', 'Cho‘lpon'], 'Qisqa va ta’sirchan realistik hikoya.'],
    ['Adabiyot', 'medium', '“Oltin zanglamas” romanini kim yozgan?', 'Shuhrat', ['Oybek', 'Odil Yoqubov', 'Tog‘ay Murod'], 'XX asr o‘zbek nasrining yirik asari.'],
    ['Adabiyot', 'medium', '“Ikki eshik orasi” romani muallifi kim?', 'O‘tkir Hoshimov', ['Pirimqul Qodirov', 'Said Ahmad', 'Abdulla Qodiriy'], 'Urush davri insoniy taqdirlari.'],
    ['Adabiyot', 'easy', '“O‘zbekiston” qasidasini yozgan mashhur shoir:', 'Erkin Vohidov', ['Alisher Navoiy', 'Bobur', 'Lutfiy'], 'Vatanparvarlik ruhidagi mashhur she’r.'],
    ['Adabiyot', 'easy', '“Ona tilim” va “Xalq” she’rlari bilan mashhur shoir:', 'Muhammad Yusuf', ['G‘afur G‘ulom', 'Hamza', 'Fitrat'], 'Soddalik va samimiylik shoiri.'],
    ['Adabiyot', 'medium', 'Xalq og‘zaki ijodidagi eng yirik qahramonlik dostoni:', '“Alpomish”', ['“Shum bola”', '“Navoiy”', '“Ufq”'], 'Baxshilar kuylagan abadiy doston.'],
    ['Grammatika', 'easy', 'Miqdor va tartibni bildiruvchi so‘z turkumi:', 'Son', ['Ot', 'Sifat', 'Fe’l'], '“Nechta?”, “nechanchi?” so‘roqlari.'],
    ['Grammatika', 'easy', 'Ot, sifat yoki son o‘rnida keluvchi so‘z turkumi:', 'Olmosh', ['Ravish', 'Yuklama', 'Bog‘lovchi'], 'Men, sen, u, bu, shu, hamma.'],
    ['Grammatika', 'medium', '“Toshkentda” so‘zi qaysi kelishikda?', 'O‘rin-payt kelishigi', ['Jo‘nalish', 'Chiqish', 'Tushum'], '`-da` qo‘shimchasi.'],
    ['Grammatika', 'medium', '“Maktabga” so‘zi qaysi kelishikda?', 'Jo‘nalish kelishigi', ['O‘rin-payt', 'Chiqish', 'Qaratqich'], '`-ga` qo‘shimchasi.'],
    ['Grammatika', 'medium', '“Vatanning” so‘zi qaysi kelishikda?', 'Qaratqich kelishigi', ['Tushum', 'Bosh', 'Chiqish'], '`-ning` qo‘shimchasi.'],
    ['Imlo', 'easy', 'Qaysi so‘z to‘g‘ri yozilgan?', 'g‘alaba', ['g’alaba', 'galaba', 'g"alaba'], '`g‘` harfi o‘q belgisi bilan yoziladi.'],
    ['Imlo', 'easy', 'Qaysi so‘z to‘g‘ri yozilgan?', 'me’mor', ['me‘mor', 'memor', 'me"mor'], 'Tutuq belgisi (`’`) qo‘yiladi.'],
    ['Imlo', 'medium', 'Qaysi so‘z to‘g‘ri yozilgan?', 'san’at', ['san‘at', 'sanat', 'san"at'], '“San’at” so‘zida tutuq belgisi bor.'],
    ['Imlo', 'medium', 'Qaysi so‘z to‘g‘ri yozilgan?', 'e’tibor', ['e‘tibor', 'etibor', 'e"tibor'], '“E’tibor” so‘zida tutuq belgisi yoziladi.'],
    ['Badiiy san’at', 'medium', 'Ikki narsani bir-biriga o‘xshatish san’ati:', 'Tashbeh', ['Tazod', 'Mubolag‘a', 'Talmeh'], 'Masalan: “oydek yuz”.'],
    ['Badiiy san’at', 'medium', 'Hodisani bo‘rttirib tasvirlash san’ati:', 'Mubolag‘a', ['Tashbeh', 'Tazod', 'Takror'], 'Giperbola ma’nosida.'],
    ['Badiiy san’at', 'medium', 'Qarama-qarshi ma’noli so‘zlarni yonma-yon keltirish:', 'Tazod', ['Tashbeh', 'Istiora', 'Saj'], 'Antiteza san’ati.'],
    ['Sintaksis', 'easy', 'Gap oxirida so‘roq ohangini bildiruvchi belgi:', 'So‘roq belgisi (?)', ['Nuqta (.)', 'Vergul (,)', 'Tire (—)'], 'Savol gaplarda ishlatiladi.'],
    ['Sintaksis', 'medium', '“Bu — bilim maskani.” gapidagi tire nima sababdan qo‘yilgan?', 'Ega va kesim ot bilan ifodalangan', ['Undalma ajratilgan', 'Ro‘yxat boshlangan', 'Savol berilgan'], 'Kesim ot bo‘lib bog‘lama tushganda tire qo‘yiladi.'],
    ['Fonetika', 'easy', 'O‘zbek tilida nechta unli tovush bor?', '6 ta', ['5 ta', '8 ta', '10 ta'], 'a, o, i, e, u, o‘.'],
    ['Fonetika', 'medium', '“Kitob” so‘zida nechta bo‘g‘in bor?', '2 ta', ['1 ta', '3 ta', '4 ta'], 'ki-tob (2 ta unli).'],
    ['Mumtoz', 'medium', 'Ikki misrali mustaqil she’riy janr:', 'Bayt (fard)', ['Ruboiy', 'Tuyuq', 'G‘azal'], 'G‘azal baytlardan tashkil topadi.'],
    ['Mumtoz', 'medium', 'To‘rt misrali falsafiy she’riy janr:', 'Ruboiy', ['Fard', 'Masnaviy', 'Qasida'], 'Ko‘pincha a-a-b-a qofiyalanadi.'],
  ]);
}
