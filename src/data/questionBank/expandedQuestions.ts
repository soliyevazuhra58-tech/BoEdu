import type { TestQuestion } from '../../types/boedu';

const pickOptions = (correct: string, distractors: string[]): { options: string[]; correctIndex: number } => {
  const unique = Array.from(new Set([correct, ...distractors])).slice(0, 4);
  while (unique.length < 4) unique.push(`${correct} ${unique.length}`);
  let hash = 0;
  for (let i = 0; i < correct.length; i++) hash = (hash * 31 + correct.charCodeAt(i)) % 97;
  const shift = hash % unique.length;
  const rotated = unique.slice(shift).concat(unique.slice(0, shift));
  return { options: rotated, correctIndex: rotated.indexOf(correct) };
};

function makeTupleQuestions(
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

export function buildExpandedMathQuestions(): TestQuestion[] {
  const list: TestQuestion[] = [];

  // 15 Geometric progression questions
  for (let i = 1; i <= 15; i++) {
    const b1 = (i % 4) + 2;
    const q = i % 2 === 0 ? 2 : 3;
    const n = (i % 3) + 3;
    const bn = b1 * Math.pow(q, n - 1);
    const { options, correctIndex } = pickOptions(`${bn}`, [`${bn * q}`, `${Math.round(bn / q)}`, `${bn + q * 2}`]);
    list.push({
      id: `math-exp-gp-${i}`,
      subject: 'mathematics',
      topic: 'Geometrik progressiya',
      difficulty: n === 3 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `Birinchi hadi $b_1 = ${b1}$ va maxraji $q = ${q}$ bo‘lgan geometrik progressiyaning $${n}$-hadini toping.`,
      options,
      correctIndex,
      explanation: `$b_n = b_1 \\cdot q^{n-1} = ${b1} \\cdot ${q}^{${n - 1}} = ${bn}$.`,
      source: 'BoEdu Matematika Banki (2026)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['mathematics', 'geometric-progression'],
    });
  }

  // 15 Percentage & Ratio problems
  for (let i = 1; i <= 15; i++) {
    const base = (i + 2) * 40;
    const pct = [10, 15, 20, 25, 30, 40, 50][(i - 1) % 7];
    const ans = Math.round((base * pct) / 100);
    const { options, correctIndex } = pickOptions(`${ans}`, [`${ans + 10}`, `${Math.max(1, ans - 10)}`, `${ans + pct}`]);
    list.push({
      id: `math-exp-pct-${i}`,
      subject: 'mathematics',
      topic: 'Foizlar va nisbat',
      difficulty: pct % 10 === 0 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$${base}$ sonining $${pct}\\%$ qismi nechaga teng?`,
      options,
      correctIndex,
      explanation: `$\\frac{${base} \\cdot ${pct}}{100} = ${ans}$.`,
      source: 'BoEdu Matematika Banki (2026)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['mathematics', 'percentages'],
    });
  }

  // 10 Definite integral & geometry questions
  const extraGeo = makeTupleQuestions('mathematics', 'math-exp-geo', 'OpenStax Calculus & Geometry', 'BoEdu Matematika Bo‘limi', 'uz', [
    ['Aniq integral', 'medium', '$\\int_0^2 4x\\,dx$ integralni hisoblang.', '8', ['4', '16', '2'], 'Boshlang‘ich funksiya $2x^2$, demak $2(4) - 0 = 8$.'],
    ['Aniq integral', 'medium', '$\\int_1^3 2\\,dx$ qiymatini toping.', '4', ['2', '6', '8'], '$[2x]_1^3 = 6 - 2 = 4$.'],
    ['Geometriya', 'easy', 'Tomoni $7$ ga teng bo‘lgan kvadratning yuzi qancha?', '49', ['28', '14', '56'], '$S = a^2 = 7^2 = 49$.'],
    ['Geometriya', 'easy', 'Katetlari $3$ va $4$ bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasini toping.', '5', ['7', '6', '25'], '$c = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.'],
    ['Geometriya', 'medium', 'Radiusi $5$ ga teng aylana uzunligi ($\\pi$ bilan) qancha?', '$10\\pi$', ['$25\\pi$', '$5\\pi$', '$20\\pi$'], '$C = 2\\pi R = 10\\pi$.'],
    ['Trigonometriya', 'easy', '$\\sin 30^\\circ + \\cos 60^\\circ$ qiymati nechaga teng?', '1', ['0.5', '0', '2'], '$\\frac{1}{2} + \\frac{1}{2} = 1$.'],
    ['Trigonometriya', 'medium', '$\\tan 45^\\circ$ qiymati nechaga teng?', '1', ['0', '$\\sqrt{2}$', '$\\frac{1}{2}$'], '$\\frac{\\sin 45^\\circ}{\\cos 45^\\circ} = 1$.'],
    ['Ehtimollik', 'easy', 'Oddiy 6 qirrali zarda toq son tushish ehtimoli qancha?', '1/2', ['1/3', '1/6', '2/3'], 'Toq sonlar: 1, 3, 5 (3 ta), jami 6 ta: $3/6 = 1/2$.'],
    ['Kombinatorika', 'medium', '$5!$ (5 faktorial) qiymatini hisoblang.', '120', ['60', '24', '720'], '$5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$.'],
    ['Algebra', 'medium', '$\\sqrt{144} + \\sqrt{81}$ ifoda qiymati nechaga teng?', '21', ['19', '22', '15'], '$12 + 9 = 21$.'],
  ]);

  return [...list, ...extraGeo];
}

export function buildExpandedEnglishQuestions(): TestQuestion[] {
  return makeTupleQuestions('english', 'en-exp', 'BoEdu CEFR B1–B2 Bank (2026)', 'BoEdu English Department', 'en', [
    ['Modals', 'easy', 'You ___ smoke inside the hospital; it is strictly forbidden.', 'mustn’t', ['don’t have to', 'needn’t', 'might not'], '"Mustn’t" expresses strict prohibition.'],
    ['Modals', 'medium', 'She ___ have forgotten the meeting—she is usually very punctual.', 'might', ['can', 'mustn’t', 'should to'], '"Might have + V3" expresses past possibility.'],
    ['Conditionals', 'medium', 'If you heat ice to 0°C, it ___.', 'melts', ['melted', 'would melt', 'is melting'], 'Zero Conditional describes scientific facts.'],
    ['Conditionals', 'hard', 'Were I in your position, I ___ accept the scholarship.', 'would', ['will', 'had', 'am'], 'Inverted Second Conditional uses "would + base verb".'],
    ['Passive Voice', 'medium', 'A new library ___ in our district next year.', 'will be built', ['will build', 'is building', 'built'], 'Future Simple Passive: will be + V3.'],
    ['Passive Voice', 'easy', 'These textbooks ___ in Uzbekistan.', 'are printed', ['print', 'printed', 'are printing'], 'Present Simple Passive for plural subjects.'],
    ['Tenses', 'medium', 'She ___ three research papers so far this year.', 'has written', ['wrote', 'writes', 'is writing'], '"So far this year" signals Present Perfect.'],
    ['Tenses', 'medium', 'When I called him, he ___ dinner.', 'was cooking', ['cooked', 'cooks', 'has cooked'], 'Interrupted background action uses Past Continuous.'],
    ['Prepositions', 'easy', 'We are very proud ___ your achievements.', 'of', ['for', 'with', 'about'], 'Fixed phrase: "proud of".'],
    ['Prepositions', 'medium', 'The outcome depends ___ consistent daily practice.', 'on', ['in', 'from', 'at'], 'Fixed verb + preposition: "depend on".'],
    ['Prepositions', 'medium', 'Please apologize ___ the delay.', 'for', ['to', 'about', 'at'], '"Apologize for something".'],
    ['Prepositions', 'easy', 'I met my classmate ___ the airport.', 'at', ['on', 'between', 'over'], 'Use "at" for specific locations/points.'],
    ['Articles', 'medium', 'She plays ___ violin in the youth orchestra.', 'the', ['a', 'an', 'no article'], 'Use "the" with musical instruments.'],
    ['Articles', 'easy', 'He wants to become ___ engineer after graduation.', 'an', ['a', 'the', 'no article'], '"Engineer" starts with a vowel sound → "an".'],
    ['Gerund/Infinitive', 'medium', 'They decided ___ early to avoid traffic.', 'to leave', ['leaving', 'leave', 'left'], '"Decide" is followed by to-infinitive.'],
    ['Gerund/Infinitive', 'medium', 'Do you mind ___ the window slightly?', 'opening', ['to open', 'open', 'opened'], '"Mind" is always followed by a gerund (V-ing).'],
    ['Gerund/Infinitive', 'medium', 'She promised ___ us as soon as she arrived.', 'to call', ['calling', 'call', 'called'], '"Promise" takes to-infinitive.'],
    ['Reported Speech', 'medium', 'Tom said that he ___ the exam the previous day.', 'had passed', ['passed', 'has passed', 'will pass'], 'Past Simple shifts to Past Perfect in reported speech.'],
    ['Relative Clauses', 'medium', 'The student ___ laptop was lost reported it to security.', 'whose', ['who', 'which', 'whom'], '"Whose" shows possession.'],
    ['Phrasal Verbs', 'medium', 'Please ___ the form carefully before submitting.', 'fill in', ['give up', 'turn off', 'run out'], '"Fill in" means complete a form.'],
    ['Phrasal Verbs', 'medium', 'Never ___ on your goals, even when the topic feels hard.', 'give up', ['look after', 'take off', 'put out'], '"Give up" means quit.'],
    ['Phrasal Verbs', 'hard', 'The seminar was ___ until next Friday due to weather.', 'put off', ['put on', 'called in', 'set up'], '"Put off" means postpone.'],
    ['Vocabulary', 'easy', 'Synonym for "accurate":', 'precise', ['careless', 'rough', 'false'], 'Accurate means exact/precise.'],
    ['Vocabulary', 'medium', 'Antonym of "expand":', 'shrink', ['grow', 'widen', 'stretch'], '"Shrink" means become smaller.'],
    ['Vocabulary', 'medium', 'Synonym for "crucial":', 'vital', ['minor', 'trivial', 'casual'], 'Crucial and vital both mean extremely important.'],
    ['Vocabulary', 'hard', 'A text that can be interpreted in two ways is ___.', 'ambiguous', ['transparent', 'concise', 'uniform'], 'Ambiguous means unclear or having multiple meanings.'],
    ['Vocabulary', 'medium', 'Word meaning "to reduce stress or pain":', 'alleviate', ['aggravate', 'complicate', 'prolong'], 'Alleviate means make less severe.'],
    ['Vocabulary', 'easy', 'The person who leads a university faculty is a ___.', 'dean', ['chef', 'pilot', 'cashier'], 'A dean oversees an academic faculty.'],
    ['Vocabulary', 'medium', 'Collocation: "___ research".', 'conduct', ['make', 'build', 'drive'], 'Standard academic collocation: "conduct research".'],
    ['Vocabulary', 'medium', 'Collocation: "___ a conclusion".', 'reach', ['take', 'give', 'drop'], 'We say "reach a conclusion".'],
    ['Vocabulary', 'hard', '"Ubiquitous" most nearly means ___.', 'found everywhere', ['extremely rare', 'fragile', 'outdated'], 'Ubiquitous means present everywhere.'],
    ['Reading', 'easy', 'What does "skimming" help a reader do?', 'Get the general idea quickly', ['Memorize every comma', 'Check spelling', 'Count vowels'], 'Skimming captures main ideas rapidly.'],
    ['Reading', 'medium', 'Which transition word introduces a contrast?', 'nevertheless', ['moreover', 'therefore', 'likewise'], '"Nevertheless" signals contrast.'],
    ['Reading', 'medium', 'Which transition word adds supporting information?', 'furthermore', ['however', 'instead', 'otherwise'], '"Furthermore" adds another point.'],
    ['Word Formation', 'medium', 'Choose the noun form of "decide":', 'decision', ['decisive', 'decidedly', 'decidingly'], 'Decision is the noun form.'],
    ['Word Formation', 'medium', 'Choose the adjective form of "science":', 'scientific', ['scientist', 'scientifically', 'sciences'], 'Scientific describes something related to science.'],
    ['Word Formation', 'hard', 'Choose the opposite prefix for "regular":', 'irregular', ['unregular', 'disregular', 'inregular'], 'Words starting with "r" often take prefix "ir-".'],
    ['Error Correction', 'medium', 'Pick the correct sentence:', 'I am looking forward to seeing you.', ['I look forward to see you.', 'I am looking forward seeing you.', 'I look forward seeing to you.'], '"Look forward to" requires V-ing.'],
    ['Error Correction', 'hard', 'Pick the correct sentence:', 'Hardly had we started when the bell rang.', ['Hardly we started when the bell rang.', 'Hardly had we started than the bell rang.', 'Hardly did we started when the bell rang.'], 'Correct inversion with "Hardly had ... when".'],
    ['Error Correction', 'easy', 'Pick the correct sentence:', 'She speaks English fluently.', ['She speaks fluent Englishly.', 'She speak English fluently.', 'She is speak English fluent.'], 'Adverb "fluently" modifies the verb "speaks".'],
  ]);
}

export function buildExpandedPhysicsQuestions(): TestQuestion[] {
  return makeTupleQuestions('physics', 'phy-exp', 'OpenStax University Physics / BoEdu', 'BoEdu Fizika Bo‘limi', 'uz', [
    ['Kinematika', 'easy', 'Tezlikning Xalqaro birliklar tizimidagi (SI) birligi qaysi?', 'm/s', ['km/h', 'm/s²', 'N'], 'SI tizimida tezlik metr/sekund (m/s) da o‘lchanadi.'],
    ['Kinematika', 'medium', 'Erkin tushish tezlanishi $g$ ning taqribiy qiymati qancha?', '$9.8\\ \\text{m/s}^2$', ['$6.67\\ \\text{m/s}^2$', '$3.14\\ \\text{m/s}^2$', '$1.6\\ \\text{m/s}^2$'], 'Yer sirtiga yaqin joyda $g \\approx 9.8\\ \\text{m/s}^2$.'],
    ['Dinamika', 'easy', 'Kuch birligi Nyuton (N) nimaga teng?', '$\\text{kg}\\cdot\\text{m/s}^2$', ['$\\text{kg}\\cdot\\text{m/s}$', '$\\text{J/s}$', '$\\text{W}\\cdot\\text{s}$'], 'Nyuton 2-qonuniga ko‘ra $F = ma$.'],
    ['Dinamika', 'medium', 'Massasi $4\\ \\text{kg}$ jismga $20\\ \\text{N}$ kuch ta’sir qilsa, tezlanishi qancha?', '$5\\ \\text{m/s}^2$', ['$80\\ \\text{m/s}^2$', '$16\\ \\text{m/s}^2$', '$0.2\\ \\text{m/s}^2$'], '$a = F/m = 20/4 = 5\\ \\text{m/s}^2$.'],
    ['Energiya', 'medium', 'Massasi $3\\ \\text{kg}$ jism $10\\ \\text{m}$ balandlikda ($g=10$) qancha potensial energiyaga ega?', '300 J', ['30 J', '150 J', '13 J'], '$E_p = mgh = 3 \\cdot 10 \\cdot 10 = 300\\ \\text{J}$.'],
    ['Energiya', 'easy', 'Quvvatning SI tizimidagi birligi qaysi?', 'Vatt (W)', ['Joul (J)', 'Amper (A)', 'Paskal (Pa)'], '$1\\ \\text{W} = 1\\ \\text{J/s}$.'],
    ['Bosim', 'easy', 'Bosim formulasi qaysi?', '$P = F / S$', ['$P = F \\cdot S$', '$P = m \\cdot g$', '$P = U \\cdot I$'], 'Bosim — yuza birligiga ta’sir etuvchi kuch.'],
    ['Bosim', 'medium', 'Suv zichligi taxminan nechaga teng?', '$1000\\ \\text{kg/m}^3$', ['$100\\ \\text{kg/m}^3$', '$500\\ \\text{kg/m}^3$', '$13600\\ \\text{kg/m}^3$'], 'Toza suv zichligi $1000\\ \\text{kg/m}^3$ ($1\\ \\text{g/cm}^3$).'],
    ['Elektr', 'easy', 'Qarshilikning o‘lchov birligi qaysi?', 'Om ($\\Omega$)', ['Volt (V)', 'Amper (A)', 'Kulon (C)'], 'Elektr qarshiligi Om bilan o‘lchanadi.'],
    ['Elektr', 'medium', '$6\\ \\Omega$ va $3\\ \\Omega$ rezistorlar parallel ulansa, umumiy qarshilik qancha?', '$2\\ \\Omega$', ['$9\\ \\Omega$', '$4.5\\ \\Omega$', '$1\\ \\Omega$'], '$R = \\frac{6\\cdot 3}{6+3} = 2\\ \\Omega$.'],
    ['Elektr', 'medium', '$10\\ \\Omega$ va $15\\ \\Omega$ rezistorlar ketma-ket ulansa, umumiy qarshilik qancha?', '$25\\ \\Omega$', ['$6\\ \\Omega$', '$12.5\\ \\Omega$', '$5\\ \\Omega$'], 'Ketma-ket ulanishda qarshiliklar qo‘shiladi.'],
    ['Elektr', 'medium', 'Kuchlanish $220\\ \\text{V}$, tok kuchi $2\\ \\text{A}$ bo‘lsa, quvvat nechaga teng?', '440 W', ['110 W', '222 W', '880 W'], '$P = U \\cdot I = 220 \\cdot 2 = 440\\ \\text{W}$.'],
    ['Optika', 'easy', 'Yorug‘likning vakuumdagi tezligi qancha?', '$3 \\times 10^8\\ \\text{m/s}$', ['$3 \\times 10^6\\ \\text{m/s}$', '$340\\ \\text{m/s}$', '$1.5 \\times 10^8\\ \\text{m/s}$'], 'Vakuumda yorug‘lik tezligi $c \\approx 3\\times 10^8\\ \\text{m/s}$.'],
    ['Optika', 'medium', 'Qavariq linza qanday linza hisoblanadi?', 'Yig‘uvchi', ['Sochuvchi', 'Yassi', 'Qaytaruvchi'], 'O‘rtasi qalin linza nurlarni fokusga yig‘adi.'],
    ['To‘lqinlar', 'easy', 'Chastota birligi qaysi?', 'Gerts (Hz)', ['Metr (m)', 'Nyuton (N)', 'Tesla (T)'], '$1\\ \\text{Hz} = 1\\ \\text{s}^{-1}$.'],
    ['To‘lqinlar', 'medium', 'Tovush havoda taxminan qanday tezlikda tarqaladi?', '$340\\ \\text{m/s}$', ['$300000\\ \\text{km/s}$', '$1500\\ \\text{m/s}$', '$50\\ \\text{m/s}$'], 'Xona haroratida havoda tovush tezligi ~340 m/s.'],
    ['To‘lqinlar', 'medium', 'Tovush qaysi muhitda tarqala olmaydi?', 'Vakuumda', ['Havoda', 'Suvda', 'Po‘latda'], 'Tovush mexanik to‘lqin bo‘lib, muhit talab qiladi.'],
    ['Termodinamika', 'easy', '$0^\\circ\\text{C}$ harorat Kelvin shkalasida nechaga teng?', '273 K', ['100 K', '373 K', '0 K'], '$T = t + 273$.'],
    ['Termodinamika', 'medium', '$100^\\circ\\text{C}$ Kelvin shkalasida nechaga teng?', '373 K', ['273 K', '100 K', '473 K'], '$100 + 273 = 373\\ \\text{K}$.'],
    ['Termodinamika', 'medium', 'Doimiy haroratda ($T=\\text{const}$) kechadigan jarayon nima deyiladi?', 'Izotermik', ['Izobarik', 'Izoxorik', 'Adiabatik'], 'Izo- (bir xil) + terma (harorat).'],
    ['Termodinamika', 'medium', 'Doimiy bosimda ($P=\\text{const}$) kechadigan jarayon:', 'Izobarik', ['Izotermik', 'Izoxorik', 'Izotrop'], 'Bosim o‘zgarmaydigan jarayon — izobarik.'],
    ['Termodinamika', 'hard', 'Doimiy hajmda ($V=\\text{const}$) gaz bajargan ish nechaga teng?', '0', ['$P\\Delta V$', '$nRT$', '$Q$'], '$A = P\\Delta V$, hajm o‘zgarmasa $\\Delta V = 0$.'],
    ['Magnetizm', 'easy', 'Magnit induksiya birligi qaysi?', 'Tesla (T)', ['Veber (Wb)', 'Farad (F)', 'Genri (H)'], 'Magnit induksiya $B$ Tesla (T) da o‘lchanadi.'],
    ['Atom fizikasi', 'medium', 'Elektron zaryadining ishorasi qanday?', 'Manfiy', ['Musbat', 'Neytral', 'O‘zgaruvchan'], 'Elektron manfiy zaryadli elementar zarracha.'],
    ['Atom fizikasi', 'medium', 'Foton energiyasi formulasi qaysi?', '$E = h\\nu$', ['$E = mv^2/2$', '$E = mgh$', '$E = kq/r$'], 'Plank formulasiga ko‘ra $E = h\\nu$.'],
    ['Mexanika', 'medium', 'Impuls ($p$) qaysi formula bilan hisoblanadi?', '$p = mv$', ['$p = ma$', '$p = F/t$', '$p = mv^2$'], 'Jism impulsi massa va tezlik ko‘paytmasi.'],
    ['Mexanika', 'easy', 'Jismning erkin tebranish davri $T=0.5\\ \\text{s}$ bo‘lsa, chastotasi qancha?', '2 Hz', ['0.5 Hz', '5 Hz', '1 Hz'], '$f = 1/T = 1/0.5 = 2\\ \\text{Hz}$.'],
    ['Elektr', 'hard', 'Kondensator sig‘imining birligi qaysi?', 'Farad (F)', ['Om ($\\Omega$)', 'Tesla (T)', 'Vatt (W)'], 'Elektr sig‘imi Farad (F) da o‘lchanadi.'],
    ['Optika', 'medium', 'Qaysi rangdagi yorug‘lik to‘lqin uzunligi eng katta?', 'Qizil', ['Binafsha', 'Ko‘k', 'Yashil'], 'Ko‘rinadigan spektrda qizil yorug‘lik eng uzun to‘lqinli.'],
    ['Astronomiya', 'easy', 'Quyoshga eng yaqin sayyora qaysi?', 'Merkuriy', ['Venera', 'Mars', 'Yer'], 'Quyosh tizimidagi birinchi sayyora — Merkuriy.'],
  ]);
}

export function buildExpandedChemistryQuestions(): TestQuestion[] {
  return makeTupleQuestions('chemistry', 'chm-exp', 'OpenStax Chemistry / BoEdu', 'BoEdu Kimyo Bo‘limi', 'uz', [
    ['Stexiometriya', 'easy', 'Suv ($\\text{H}_2\\text{O}$) ning molyar massasi qancha?', '18 g/mol', ['16 g/mol', '20 g/mol', '34 g/mol'], '$2(1) + 16 = 18\\ \\text{g/mol}$.'],
    ['Stexiometriya', 'medium', '$\\text{CO}_2$ ning molyar massasi qancha?', '44 g/mol', ['28 g/mol', '32 g/mol', '48 g/mol'], '$12 + 2(16) = 44\\ \\text{g/mol}$.'],
    ['Stexiometriya', 'medium', 'Normal sharoitda 2 mol gaz qancha hajm egallaydi?', '44.8 L', ['22.4 L', '11.2 L', '67.2 L'], '$V = 2 \\times 22.4 = 44.8\\ \\text{L}$.'],
    ['Stexiometriya', 'medium', 'Avogadro doimiysi qancha?', '$6.02 \\times 10^{23}$', ['$3.14 \\times 10^{23}$', '$9.8 \\times 10^{23}$', '$6.02 \\times 10^{10}$'], '1 mol moddadagi zarrachalar soni.'],
    ['Davriy jadval', 'easy', 'Uglerod (C) ning tartib raqami qancha?', '6', ['8', '12', '14'], 'Uglerod jadvalda 6-o‘rinda joylashgan.'],
    ['Davriy jadval', 'easy', 'Kislorod (O) ning tartib raqami qancha?', '8', ['6', '16', '7'], 'Kislorod yadrosida 8 ta proton bor.'],
    ['Davriy jadval', 'easy', 'Oltinning kimyoviy belgisi qaysi?', 'Au', ['Ag', 'Fe', 'Cu'], 'Lotincha "Aurum" so‘zidan olingan.'],
    ['Davriy jadval', 'easy', 'Kumushning kimyoviy belgisi qaysi?', 'Ag', ['Au', 'Si', 'Hg'], 'Lotincha "Argentum" dan olingan.'],
    ['Davriy jadval', 'medium', 'Simobning kimyoviy belgisi qaysi?', 'Hg', ['Pb', 'Sn', 'Mg'], 'Simob — xona haroratida suyuq metall.'],
    ['Davriy jadval', 'medium', 'Eng elektromanfiy element qaysi?', 'Ftor (F)', ['Kislorod (O)', 'Xlor (Cl)', 'Azot (N)'], 'Ftor Poling shkalasida 4.0 qiymatga ega.'],
    ['Kislota-asos', 'easy', 'Toza suvning pH qiymati nechaga teng?', '7', ['0', '14', '5'], 'Toza suv neytral muhitga ega.'],
    ['Kislota-asos', 'medium', 'pH = 11 bo‘lgan eritma qanday muhitga ega?', 'Ishqoriy (asosli)', ['Kislotali', 'Neytral', 'O‘ta nordon'], '$\\text{pH} > 7$ bo‘lsa ishqoriy muhit.'],
    ['Kislota-asos', 'easy', 'Osh tuzining kimyoviy formulasi qaysi?', 'NaCl', ['KCl', 'NaOH', 'HCl'], 'Natriy xlorid — osh tuzi.'],
    ['Kislota-asos', 'medium', 'Sulfat kislota formulasi qaysi?', '$\\text{H}_2\\text{SO}_4$', ['$\\text{HCl}$', '$\\text{HNO}_3$', '$\\text{H}_3\\text{PO}_4$'], 'Eng muhim kuchli mineral kislotalardan biri.'],
    ['Bog‘lanish', 'medium', 'NaCl molekulasida qanday bog‘lanish mavjud?', 'Ionli', ['Kovalent qutbsiz', 'Metall', 'Vodorod'], 'Metall (Na) va metallmas (Cl) orasida ionli bog‘.'],
    ['Bog‘lanish', 'medium', '$\\text{O}_2$ molekulasida qanday bog‘lanish mavjud?', 'Kovalent qutbsiz', ['Ionli', 'Kovalent qutbli', 'Metall'], 'Bir xil atomlar orasida elektron juft teng bo‘linadi.'],
    ['Organik kimyo', 'easy', 'Metan gazi formulasi qaysi?', '$\\text{CH}_4$', ['$\\text{C}_2\\text{H}_6$', '$\\text{C}_2\\text{H}_4$', '$\\text{CO}$'], 'Eng sodda alkan — metan.'],
    ['Organik kimyo', 'medium', 'Alkanlarning umumiy formulasi qaysi?', '$C_nH_{2n+2}$', ['$C_nH_{2n}$', '$C_nH_{2n-2}$', '$C_nH_{2n}O$'], 'To‘yingan uglevodorodlar formulasi.'],
    ['Organik kimyo', 'medium', 'Alkenlarning umumiy formulasi qaysi?', '$C_nH_{2n}$', ['$C_nH_{2n+2}$', '$C_nH_{2n-2}$', '$C_nH_n$'], 'Bitta qo‘sh bog‘ saqlovchi uglevodorodlar.'],
    ['Organik kimyo', 'medium', 'Etanolning kimyoviy formulasi qaysi?', '$\\text{C}_2\\text{H}_5\\text{OH}$', ['$\\text{CH}_3\\text{OH}$', '$\\text{C}_2\\text{H}_6$', '$\\text{CH}_3\\text{COOH}$'], 'Etil spirti formulasi.'],
    ['Reaksiyalar', 'easy', 'Elektron berish jarayoni nima deb ataladi?', 'Oksidlanish', ['Qaytarilish', 'Dissotsiatsiya', 'Gidroliz'], 'Oksidlanish darajasi ortadi.'],
    ['Reaksiyalar', 'medium', 'Reaksiya tezligini oshirib, o‘zi sarflanmaydigan modda:', 'Katalizator', ['Ingibitor', 'Erigan modda', 'Oksidlovchi'], 'Katalizator aktivlanish energiyasini kamaytiradi.'],
    ['Gazlar', 'easy', 'Havo tarkibida qaysi gaz eng ko‘p uchraydi?', 'Azot (~78%)', ['Kislorod (~21%)', 'Argon (~1%)', 'CO₂ (~0.04%)'], 'Atmosfera havosining 78% qismi azotdir.'],
    ['Gazlar', 'easy', 'Ohakli suvni loyqalantiradigan gaz qaysi?', '$\\text{CO}_2$', ['$\\text{O}_2$', '$\\text{N}_2$', '$\\text{H}_2$'], 'Karbonat angidrid kaltsiy karbonat cho‘kmasini beradi.'],
    ['Atom tuzilishi', 'easy', 'Proton va neytronlar atomning qayerida joylashadi?', 'Yadroda', ['Qobiqda', 'Elektron bulutda', 'Vakuumda'], 'Atom massasi yadroda jamlangan.'],
    ['Atom tuzilishi', 'medium', 'Izotoplar bir-biridan nimasi bilan farq qiladi?', 'Neytronlar soni', ['Protonlar soni', 'Zaryadi', 'Elektronlar soni'], 'Proton bir xil, neytron soni har xil.'],
    ['Eritmalar', 'medium', '100 g eritmada 20 g tuz erigan bo‘lsa, massa ulushi qancha?', '20%', ['25%', '10%', '80%'], '$w = 20/100 \\times 100\\% = 20\\%$.'],
    ['Metallar', 'easy', 'Elektr tokini eng yaxshi o‘tkazuvchi metall qaysi?', 'Kumush (Ag)', ['Temir (Fe)', 'Alyuminiy (Al)', 'Qo‘rg‘oshin (Pb)'], 'Kumush eng yuqori elektr o‘tkazuvchanlikka ega.'],
    ['Oksidlar', 'hard', '$\\text{CO}_2$ qaysi oksid turiga kiradi?', 'Kislotali oksid', ['Asosli oksid', 'Amfoter oksid', 'Tuz hosil qilmaydigan'], 'Suv bilan karbonat kislota hosil qiladi.'],
    ['Kimyo', 'easy', 'Zanglash jarayonida temir qaysi gaz bilan reaksiyaga kirishadi?', 'Kislorod', ['Geliy', 'Azot', 'Argon'], 'Nam havoda temir oksidlanadi.'],
  ]);
}

export function buildExpandedBiologyQuestions(): TestQuestion[] {
  return makeTupleQuestions('biology', 'bio-exp', 'BoEdu Biologiya Banki (2026)', 'BoEdu Tabiiy Fanlar', 'uz', [
    ['Sitologiya', 'easy', 'Hujayraning energiya stansiyasi qaysi organoid?', 'Mitoxondriya', ['Ribosoma', 'Lizosoma', 'Vakuola'], 'Mitoxondriyada ATF sintez qilinadi.'],
    ['Sitologiya', 'easy', 'Oqsil sintezi qaysi organoidda kechadi?', 'Ribosoma', ['Xloroplast', 'Yadrocha', 'Golji majmuasi'], 'Ribosoma aminokislotalardan oqsil yig‘adi.'],
    ['Sitologiya', 'medium', 'O‘simlik hujayrasida bo‘lib, hayvon hujayrasida bo‘lmaydigan organoid:', 'Xloroplast', ['Mitoxondriya', 'Ribosoma', 'Membrana'], 'Fotosintez xloroplastda sodir bo‘ladi.'],
    ['Genetika', 'easy', 'DNK qo‘sh spiralida Adenin qaysi asosga juftlashadi?', 'Timin (T)', ['Guanin (G)', 'Sitozin (C)', 'Uratsil (U)'], 'Komplementarlik qoidasi: A–T, G–C.'],
    ['Genetika', 'medium', 'RNK molekulasida timin o‘rniga qaysi asos bo‘ladi?', 'Uratsil (U)', ['Adenin (A)', 'Guanin (G)', 'Sitozin (C)'], 'RNK tarkibida timin yo‘q, uratsil bor.'],
    ['Genetika', 'medium', 'Mitoz natijasida 1 hujayradan nechta hujayra hosil bo‘ladi?', '2 ta', ['4 ta', '8 ta', '1 ta'], 'Somatik hujayra teng ikkiga bo‘linadi.'],
    ['Genetika', 'medium', 'Meyoz natijasida nechta gaploid hujayra hosil bo‘ladi?', '4 ta', ['2 ta', '1 ta', '6 ta'], 'Jinsiy hujayralar (gametalar) meyozda hosil bo‘ladi.'],
    ['Anatomiya', 'easy', 'Inson yuragi nechta kameradan iborat?', '4 ta', ['2 ta', '3 ta', '5 ta'], '2 bo‘lmacha va 2 qorincha.'],
    ['Anatomiya', 'easy', 'Kislorod tashuvchi qon hujayralari qaysi?', 'Eritrotsitlar', ['Leykotsitlar', 'Trombotsitlar', 'Neyronlar'], 'Gemoglobin saqlovchi qizil qon tanachalari.'],
    ['Anatomiya', 'medium', 'Organizmni infeksiyalardan himoya qiluvchi qon hujayralari:', 'Leykotsitlar', ['Eritrotsitlar', 'Trombotsitlar', 'Osteotsitlar'], 'Oq qon tanachalari immunitet uchun javobgar.'],
    ['Anatomiya', 'medium', 'Qon ivishida qaysi hujayralar asosiy rol o‘ynaydi?', 'Trombotsitlar', ['Eritrotsitlar', 'Leykotsitlar', 'Neyronlar'], 'Qon plastinkalari jarohatda ivishni ta’minlaydi.'],
    ['Anatomiya', 'easy', 'Inson tanasidagi eng katta bez qaysi?', 'Jigar', ['Oshqozon osti bezi', 'Qalqonsimon bez', 'Gipofiz'], 'Jigar eng yirik ichki bez hisoblanadi.'],
    ['Anatomiya', 'medium', 'Insulin gormoni qaysi bezda ishlab chiqariladi?', 'Oshqozon osti bezi', ['Jigar', 'Buyrak usti', 'Qalqonsimon'], 'Insulin qondagi qand miqdorini tartibga soladi.'],
    ['Anatomiya', 'easy', 'Kattalar organizmida taxminan nechta suyak bor?', '206 ta', ['120 ta', '350 ta', '150 ta'], 'Voyaga yetgan odam skeletida 206 ta suyak.'],
    ['Botanika', 'easy', 'Fotosintezda qaysi gaz ajralib chiqadi?', 'Kislorod (O₂)', ['Karbonat angidrid', 'Azot', 'Metan'], 'O‘simliklar yorug‘likda O₂ chiqaradi.'],
    ['Botanika', 'medium', 'O‘simliklarda suv va minerallar qaysi to‘qima orqali ko‘tariladi?', 'Ksilema', ['Floema', 'Epiderma', 'Parenxima'], 'Ksilema ildizdan bargga suv tashiydi.'],
    ['Biokimyo', 'easy', 'Oqsillar qaysi monomerlardan tuzilgan?', 'Aminokislotalar', ['Monosaxaridlar', 'Nukleotidlar', 'Yog‘ kislotalari'], '20 xil aminokislota oqsillarni hosil qiladi.'],
    ['Biokimyo', 'medium', 'DNK monomeri nima deb ataladi?', 'Nukleotid', ['Aminokislota', 'Glukoza', 'Lipid'], 'Nukleotid = asos + shakar + fosfat.'],
    ['Ekologiya', 'easy', 'Oziq zanjirida o‘simliklar qaysi bo‘g‘inga kiradi?', 'Produtsentlar', ['Konsumentlar', 'Redutsentlar', 'Parazitlar'], 'Organik modda yaratuvchi organizmlar.'],
    ['Ekologiya', 'medium', 'Bakteriya va zamburug‘lar ekotizimda qanday vazifa bajaradi?', 'Redutsentlar (parchalovchilar)', ['Produtsentlar', 'Yirtqichlar', 'Iste’molchilar'], 'Qoldiqlarni minerallarga parchalaydi.'],
    ['Evolyutsiya', 'easy', 'Tabiiy tanlanish nazariyasi muallifi kim?', 'Charlz Darvin', ['Gregor Mendel', 'Lui Paster', 'Karl Linney'], 'Darvin evolyutsion ta’limot asoschisi.'],
    ['Genetika', 'medium', 'Irasiyat qonunlarini kashf etgan olim kim?', 'Gregor Mendel', ['Charlz Darvin', 'Robert Guk', 'Ivan Pavlov'], 'Mendel no‘xat o‘simligida tajribalar o‘tkazgan.'],
    ['Mikrobiologiya', 'easy', 'Hujayra atamasini fanga kiritgan olim kim?', 'Robert Guk', ['Lui Paster', 'Anton Levenguk', 'Ibn Sino'], '1665-yilda po‘kak kesimida hujayrani ko‘rgan.'],
    ['Anatomiya', 'medium', 'Asab tizimining asosiy hujayrasi qaysi?', 'Neyron', ['Eritrotsit', 'Nefron', 'Osteotsit'], 'Neyron nerv impulslarini o‘tkazadi.'],
    ['Anatomiya', 'hard', 'Buyrakning funksional birligi nima?', 'Nefron', ['Neyron', 'Alveola', 'Gepatosit'], 'Har bir buyrakda millionga yaqin nefron bor.'],
  ]);
}

export function buildExpandedHistoryQuestions(): TestQuestion[] {
  return makeTupleQuestions('history', 'his-exp', 'BoEdu Tarix Banki (2026)', 'BoEdu Tarix Bo‘limi', 'uz', [
    ['O‘zbekiston tarixi', 'easy', 'Amir Temur qachon markazlashgan davlatga asos solgan?', '1370-yil', ['1336-yil', '1405-yil', '1395-yil'], '1370-yilda Amir Temur Movarounnahr hukmdori bo‘ldi.'],
    ['O‘zbekiston tarixi', 'easy', 'Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?', 'Samarqand', ['Buxoro', 'Xiva', 'Shahrisabz'], 'XV asrda Samarqandda barpo etilgan.'],
    ['O‘zbekiston tarixi', 'easy', 'O‘zbekiston Respublikasi Konstitutsiyasi qachon qabul qilingan?', '1992-yil 8-dekabr', ['1991-yil 1-sentabr', '1992-yil 2-mart', '1991-yil 18-noyabr'], 'Har yili 8-dekabr Konstitutsiya kuni.'],
    ['O‘zbekiston tarixi', 'medium', 'O‘zbekiston Davlat bayrog‘i qachon tasdiqlangan?', '1991-yil 18-noyabr', ['1992-yil 2-iyul', '1991-yil 1-sentabr', '1992-yil 10-dekabr'], '1991-yil 18-noyabrda qabul qilingan.'],
    ['O‘zbekiston tarixi', 'medium', 'O‘zbekiston qachon BMTga a’zo bo‘lgan?', '1992-yil 2-mart', ['1991-yil 31-avgust', '1993-yil 15-iyul', '1992-yil 8-dekabr'], '1992-yil 2-martda to‘laqonli a’zo bo‘ldi.'],
    ['Ilm-fan tarixi', 'easy', '“Tib qonunlari” asarining muallifi kim?', 'Abu Ali ibn Sino', ['Al-Beruniy', 'Al-Xorazmiy', 'Al-Farg‘oniy'], 'Ibn Sino mashhur tabib va faylasuf.'],
    ['Ilm-fan tarixi', 'easy', 'Algebra faniga asos solgan buyuk alloma:', 'Muhammad al-Xorazmiy', ['Ulug‘bek', 'Alisher Navoiy', 'Bobur'], '“Al-jabr val-muqobala” asari muallifi.'],
    ['Ilm-fan tarixi', 'medium', 'Qadimiy “Boburnoma” memuar asarini kim yozgan?', 'Zahiriddin Muhammad Bobur', ['Amir Temur', 'Alisher Navoiy', 'Lutfiy'], 'XVI asrning nodir tarixiy-adabiy manbasi.'],
    ['O‘zbekiston tarixi', 'medium', 'Somoniylar davlatining poytaxti qaysi shahar edi?', 'Buxoro', ['Xiva', 'Toshkent', 'Qo‘qon'], 'IX–X asrlarda Buxoro yirik ilm markazi bo‘lgan.'],
    ['O‘zbekiston tarixi', 'medium', 'Jaloliddin Manguberdi qaysi davlat shahzodasi bo‘lgan?', 'Xorazmshohlar', ['Somoniylar', 'Temuriylar', 'Qoraxoniylar'], 'XIII asr boshida jasorat bilan kurashgan.'],
    ['Jadidchilik', 'medium', 'Turkistonda jadidchilikning yetakchi namoyandalaridan biri:', 'Mahmudxo‘ja Behbudiy', ['Abu Rayhon Beruniy', 'Ahmad Yassaviy', 'Al-Farg‘oniy'], '“Padarkush” dramasi va yangi usul maktablari muallifi.'],
    ['Qadimgi davr', 'medium', 'Buyuk Ipak yo‘li qaysi qit’alarni bog‘lagan?', 'Osiyo va Yevropa', ['Afrika va Avstraliya', 'Amerika va Osiyo', 'Yevropa va Amerika'], 'Savdo va madaniy almashinuv karvon yo‘li.'],
    ['Jahon tarixi', 'easy', 'Qadimgi piramidalar qaysi davlatda joylashgan?', 'Misr', ['Yunoniston', 'Rim', 'Xitoy'], 'Giza piramidalari Qadimgi Misr merosi.'],
    ['Jahon tarixi', 'medium', 'Ilk bosma dastgohni XV asrda kim ixtiro qilgan?', 'Iogann Gutenberg', ['Leonardo da Vinchi', 'Galileo Galiley', 'Isaak Nyuton'], '1440-yillarda kitob chop etishni boshlagan.'],
    ['Jahon tarixi', 'easy', 'Birinchi Jahon urushi qachon boshlangan?', '1914-yil', ['1918-yil', '1939-yil', '1905-yil'], '1914–1918 yillarda bo‘lib o‘tgan.'],
    ['Jahon tarixi', 'easy', 'Ikkinchi Jahon urushi qachon yakunlangan?', '1945-yil', ['1941-yil', '1939-yil', '1950-yil'], '1939–1945 yillarda davom etgan.'],
    ['Jahon tarixi', 'medium', 'Sanoat inqilobi dastlab qaysi davlatda boshlangan?', 'Angliya', ['Fransiya', 'Ispaniya', 'Xitoy'], 'XVIII asrda Buyuk Britaniyada boshlangan.'],
    ['Jahon tarixi', 'medium', 'Birlashgan Millatlar Tashkiloti (BMT) qachon tuzilgan?', '1945-yil', ['1919-yil', '1955-yil', '1961-yil'], '1945-yil 24-oktabrda rasman tashkil topgan.'],
    ['Jahon tarixi', 'medium', 'Qadimgi Olimpiya o‘yinlari qayerda vujudga kelgan?', 'Yunoniston', ['Rim', 'Misr', 'Bobil'], 'Mil. avv. 776-yilda Yunonistonda boshlangan.'],
    ['Jahon tarixi', 'hard', 'Buyuk fransuz inqilobi qaysi yilda boshlangan?', '1789-yil', ['1776-yil', '1812-yil', '1848-yil'], 'Bastiliya qal’asining olinishi bilan boshlangan.'],
    ['O‘zbekiston tarixi', 'medium', 'Samarqanddagi Registon maydonida nechta madrasa bor?', '3 ta', ['2 ta', '4 ta', '5 ta'], 'Ulug‘bek, Sherdor va Tillakori madrasalari.'],
    ['O‘zbekiston tarixi', 'easy', 'Xiva shahrining qadimiy ichki qal’asi nima deb ataladi?', 'Ichan-qal’a', ['Ark', 'Chorsu', 'Kaltaminor'], 'YuNESKO merosi ro‘yxatiga kiritilgan.'],
    ['O‘zbekiston tarixi', 'medium', 'Buxorodagi tarixiy qal’a nomi:', 'Ark', ['Registon', 'Go‘ri Amir', 'Afrosiyob'], 'Buxoro amirlarining qadimiy qarorgohi.'],
    ['O‘zbekiston tarixi', 'hard', 'O‘zbekistonda milliy valyuta — so‘m qachon muomalaga kiritilgan?', '1994-yil 1-iyul', ['1991-yil 1-sentabr', '1992-yil 8-dekabr', '1996-yil 1-yanvar'], '1994-yil 1-iyuldan rasmiy muomalaga kiritilgan.'],
    ['Jahon tarixi', 'easy', 'Inson tarixda ilk bor kosmosga qachon uchgan?', '1961-yil', ['1957-yil', '1969-yil', '1975-yil'], 'Yuriy Gagarin 1961-yil 12-aprelda uchgan.'],
  ]);
}

export function buildExpandedInformaticsQuestions(): TestQuestion[] {
  return makeTupleQuestions('informatics', 'inf-exp', 'BoEdu IT Banki (2026)', 'BoEdu IT Bo‘limi', 'uz', [
    ['Sanoq sistemalari', 'easy', '1 bayt necha bitga teng?', '8 bit', ['4 bit', '16 bit', '10 bit'], 'Standart 1 bayt = 8 bit.'],
    ['Sanoq sistemalari', 'easy', 'O‘nlikdagi $10$ soni ikkilik sanoq sistemasida qanday yoziladi?', '1010', ['1100', '1001', '1110'], '$8 + 2 = 10 \\implies 1010_2$.'],
    ['Sanoq sistemalari', 'medium', 'O‘nlikdagi $15$ soni o‘n oltilik (HEX) sistemasida qaysi harf bilan yoziladi?', 'F', ['E', 'D', 'A'], 'A=10, B=11, C=12, D=13, E=14, F=15.'],
    ['Sanoq sistemalari', 'medium', '1 kilobayt (KB) ikkilik birlikda necha bayt?', '1024 bayt', ['1000 bayt', '512 bayt', '2048 bayt'], '$2^{10} = 1024$ bayt.'],
    ['Algoritmlar', 'medium', 'Ikkilik qidiruv (Binary Search) murakkabligi qancha?', '$O(\\log n)$', ['$O(n)$', '$O(n^2)$', '$O(1)$'], 'Har qadamda qidiruv sohasi ikkiga qisqaradi.'],
    ['Algoritmlar', 'medium', 'Chiziqli qidiruv (Linear Search) eng yomon holatda nechta amal bajaradi?', '$O(n)$', ['$O(\\log n)$', '$O(1)$', '$O(n^2)$'], 'Barcha elementlar birma-bir tekshirilishi mumkin.'],
    ['Algoritmlar', 'medium', 'Bubble Sort algoritmining o‘rtacha murakkabligi qancha?', '$O(n^2)$', ['$O(n \\log n)$', '$O(n)$', '$O(\\log n)$'], 'Ichma-ich ikki sikl tufayli kvadratik.'],
    ['Ma’lumot tuzilmalari', 'easy', 'LIFO (oxirgi kirgan birinchi chiqadi) qaysi tuzilmaga tegishli?', 'Stack (Stek)', ['Queue (Navbat)', 'Array', 'Graph'], 'Stek tepasidan qo‘shiladi va olinadi.'],
    ['Ma’lumot tuzilmalari', 'easy', 'FIFO (birinchi kirgan birinchi chiqadi) qaysi tuzilmaga tegishli?', 'Queue (Navbat)', ['Stack (Stek)', 'Tree', 'Set'], 'Navbatda birinchi kelgan birinchi xizmat oladi.'],
    ['Mantiq', 'easy', '`1 AND 0` mantiqiy amali natijasi qancha?', '0', ['1', '2', 'null'], 'AND faqat ikkalasi 1 bo‘lganda 1 beradi.'],
    ['Mantiq', 'easy', '`1 OR 0` mantiqiy amali natijasi qancha?', '1', ['0', '-1', 'null'], 'OR kamida bittasi 1 bo‘lsa 1 beradi.'],
    ['Mantiq', 'medium', '`NOT (1 AND 1)` natijasi qancha?', '0', ['1', '2', 'Aniqlanmagan'], '1 AND 1 = 1, NOT 1 = 0.'],
    ['Tarmoq', 'easy', 'Veb-sahifalarni xavfsiz uzatish protokoli qaysi?', 'HTTPS', ['FTP', 'SMTP', 'TELNET'], 'HTTPS shifrlangan TLS ulanishidan foydalanadi.'],
    ['Tarmoq', 'medium', 'Domen nomlarini IP-manzilga aylantiruvchi xizmat nima?', 'DNS', ['DHCP', 'SSH', 'HTTP'], 'DNS — Domain Name System.'],
    ['Tarmoq', 'easy', 'HTTP status kodi `404` nimani anglatadi?', 'Sahifa topilmadi', ['Server xatosi', 'Muvaffaqiyat', 'Ruxsat yo‘q'], '404 Not Found.'],
    ['Tarmoq', 'medium', 'HTTP status kodi `200` nimani anglatadi?', 'Muvaffaqiyatli so‘rov (OK)', ['Qayta yo‘naltirish', 'Xato', 'Vaqt tugadi'], '200 OK — muvaffaqiyatli javob.'],
    ['Dasturlash', 'easy', 'Python tilida ro‘yxat (list) uzunligini topish funksiyasi:', 'len()', ['size()', 'length()', 'count()'], '`len([1, 2, 3])` 3 qaytaradi.'],
    ['Dasturlash', 'easy', 'Python tilida izoh (comment) qaysi belgi bilan boshlanadi?', '#', ['//', '/*', '--'], 'Python’da bir qatorli izoh `#` bilan yoziladi.'],
    ['Veb', 'easy', 'Veb-sahifaning tuzilishini belgilaydigan til:', 'HTML', ['CSS', 'SQL', 'JSON'], 'HTML — HyperText Markup Language.'],
    ['Veb', 'easy', 'Veb-sahifa dizayni va ranglarini belgilaydigan til:', 'CSS', ['HTML', 'Python', 'C++'], 'CSS — Cascading Style Sheets.'],
    ['Ma’lumotlar bazasi', 'easy', 'Ma’lumotlar bazasidan qator olish uchun qaysi SQL buyrug‘i ishlatiladi?', 'SELECT', ['INSERT', 'DELETE', 'DROP'], '`SELECT * FROM users;` ma’lumot o‘qiydi.'],
    ['Ma’lumotlar bazasi', 'medium', 'Jadvaldan yozuvni o‘chirish uchun SQL buyrug‘i:', 'DELETE', ['SELECT', 'UPDATE', 'CREATE'], '`DELETE FROM ... WHERE ...`'],
    ['Kiberxavfsizlik', 'medium', 'Qaysi parol eng ishonchli hisoblanadi?', '12+ belgi: harf, raqam va simvollar', ['12345678', 'qwerty2026', 'tug‘ilgan yil'], 'Murakkab va uzun parollar himoyani kuchaytiradi.'],
    ['Git', 'easy', 'Git omboridagi o‘zgarishlarni serverga yuborish buyrug‘i:', 'git push', ['git pull', 'git clone', 'git init'], '`git push` lokal commitlarni remote’ga yuklaydi.'],
    ['AI asoslari', 'medium', 'Belgilar (label) berilgan ma’lumotlarda o‘qitish qanday ataladi?', 'Supervised learning', ['Unsupervised learning', 'Hardcoding', 'Caching'], 'Nazorat ostida o‘rganish.'],
  ]);
}

export function buildExpandedUzbekLitQuestions(): TestQuestion[] {
  return makeTupleQuestions('uzbek_literature', 'uz-exp', 'BoEdu Ona tili va Adabiyot (2026)', 'BoEdu Filologiya Bo‘limi', 'uz', [
    ['Adabiyot', 'easy', '“Xamsa” asari nechta dostondan iborat?', '5 ta', ['4 ta', '6 ta', '7 ta'], '“Xamsa” arabcha “beshlik” degan ma’noni anglatadi.'],
    ['Adabiyot', 'easy', '“O‘tkan kunlar” romanining muallifi kim?', 'Abdulla Qodiriy', ['Cho‘lpon', 'Oybek', 'G‘afur G‘ulom'], 'O‘zbek romanchiligining asosiy asari.'],
    ['Adabiyot', 'easy', '“Kecha va kunduz” romanini kim yozgan?', 'Cho‘lpon', ['Abdulla Qodiriy', 'Fitrat', 'Hamza'], 'Abdulhamid Sulaymon o‘g‘li Cho‘lpon asari.'],
    ['Adabiyot', 'medium', '“Navoiy” romanining muallifi kim?', 'Oybek', ['Abdulla Qahhor', 'Said Ahmad', 'Pirimqul Qodirov'], 'Muso Toshmuhammad o‘g‘li Oybek qalamiga mansub.'],
    ['Adabiyot', 'medium', '“Yulduzli tunlar” romanini kim yozgan?', 'Pirimqul Qodirov', ['Oybek', 'Odil Yoqubov', 'Tog‘ay Murod'], 'Zahiriddin Muhammad Bobur hayotiga bag‘ishlangan.'],
    ['Adabiyot', 'medium', '“Ulug‘bek xazinasi” romani muallifi kim?', 'Odil Yoqubov', ['Said Ahmad', 'O‘tkir Hoshimov', 'Abdulla Qodiriy'], 'Mirzo Ulug‘bek va Ali Qushchi haqidagi tarixiy roman.'],
    ['Adabiyot', 'easy', '“Dunyoning ishlari” asarini kim yozgan?', 'O‘tkir Hoshimov', ['Said Ahmad', 'Erkin Vohidov', 'Abdulla Oripov'], 'Ona haqidagi eng mashhur qissa.'],
    ['Adabiyot', 'medium', '“Ufq” trilogiyasi muallifi kim?', 'Said Ahmad', ['Abdulla Qahhor', 'Oybek', 'O‘tkir Hoshimov'], 'Urush va mehnat haqidagi yirik asar.'],
    ['Adabiyot', 'easy', 'O‘zbekiston Davlat madhiyasi matnini kim yozgan?', 'Abdulla Oripov', ['Erkin Vohidov', 'Mutal Burhonov', 'Muhammad Yusuf'], 'Matn — Abdulla Oripov, musiqa — Mutal Burhonov.'],
    ['Adabiyot', 'medium', '“Shum bola” qissasi muallifi kim?', 'G‘afur G‘ulom', ['Abdulla Qahhor', 'Oybek', 'Cho‘lpon'], 'O‘zbek bolalar adabiyotining mashhur asari.'],
    ['Adabiyot', 'medium', '“Sinchalak” qissasini kim yozgan?', 'Abdulla Qahhor', ['Said Ahmad', 'Pirimqul Qodirov', 'G‘afur G‘ulom'], 'Abdulla Qahhorning mashhur nasriy asari.'],
    ['Imlo', 'easy', 'Qaysi so‘zda tutuq belgisi (`’`) to‘g‘ri qo‘yilgan?', 'ma’no', ['ma‘no', 'mano', 'ma"no'], '“Ma’no” so‘zida tutuq belgisi yoziladi.'],
    ['Imlo', 'easy', 'Qaysi so‘z to‘g‘ri yozilgan?', 'o‘quvchi', ['o’quvchi', 'oquvchi', 'o"quvchi'], 'O‘zbek lotin alifbosida o‘ harfi `‘` bilan yoziladi.'],
    ['Imlo', 'medium', 'Qaysi so‘z to‘g‘ri yozilgan?', 'she’r', ['she‘r', 'sher', 'shyer'], '“She’r” (poeziya) va “sher” (hayvon) farqlanadi.'],
    ['Grammatika', 'easy', '“Kim?”, “nima?” so‘roqlariga qaysi so‘z turkumi javob beradi?', 'Ot', ['Sifat', 'Fe’l', 'Son'], 'Ot predmet va shaxs nomini bildiradi.'],
    ['Grammatika', 'easy', '“Qanday?”, “qanaqa?” so‘roqlariga javob beruvchi turkum:', 'Sifat', ['Ot', 'Ravish', 'Olmosh'], 'Sifat belgi bildiradi.'],
    ['Grammatika', 'easy', 'Harakat va holatni bildiruvchi so‘z turkumi:', 'Fe’l', ['Ot', 'Son', 'Sifat'], 'Fe’l “nima qilmoq?” so‘rog‘iga javob beradi.'],
    ['Grammatika', 'medium', '“Chiroyli” so‘zining ma’nodoshi (sinonimi) qaysi?', 'Go‘zal', ['Xunuk', 'Tez', 'Katta'], 'Bir xil yoki yaqin ma’noli so‘zlar — sinonimlar.'],
    ['Grammatika', 'easy', '“Katta” so‘zining qarama-qarshi ma’noli (antonim) jufti:', 'Kichik', ['Ulkan', 'Baland', 'Keng'], 'Zid ma’noli so‘zlar — antonimlar.'],
    ['Grammatika', 'medium', 'O‘zbek tilida nechta kelishik bor?', '6 ta', ['5 ta', '7 ta', '4 ta'], 'Bosh, qaratqich, tushum, jo‘nalish, o‘rin-payt, chiqish.'],
    ['Grammatika', 'medium', '“Kitobni” so‘zi qaysi kelishikda turibdi?', 'Tushum kelishigi', ['Qaratqich', 'Jo‘nalish', 'Chiqish'], '`-ni` qo‘shimchasi tushum kelishigi belgisi.'],
    ['Grammatika', 'medium', '“Maktabdan” so‘zi qaysi kelishikda?', 'Chiqish kelishigi', ['O‘rin-payt', 'Jo‘nalish', 'Bosh'], '`-dan` qo‘shimchasi chiqish kelishigi belgisi.'],
    ['Sintaksis', 'medium', '“Bobur dars tayyorladi” gapidagi ega qaysi?', 'Bobur', ['dars', 'tayyorladi', 'yo‘q'], '“Kim?” so‘rog‘iga javob beruvchi bosh bo‘lak — Bobur.'],
    ['Mumtoz adabiyot', 'medium', '“Devonu lug‘otit-turk” asarini kim yozgan?', 'Mahmud Qoshg‘ariy', ['Yusuf Xos Hojib', 'Alisher Navoiy', 'Ahmad Yassaviy'], 'XI asrda yozilgan nodir lug‘at.'],
    ['Mumtoz adabiyot', 'medium', '“Qutadg‘u bilig” asarining muallifi kim?', 'Yusuf Xos Hojib', ['Mahmud Qoshg‘ariy', 'Al-Beruniy', 'Lutfiy'], '“Baxt eltuvchi bilim” dostoni (1069).'],
  ]);
}
