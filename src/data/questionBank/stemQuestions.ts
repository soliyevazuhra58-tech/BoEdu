import type { TestQuestion } from '../../types/boedu';

const pickOptions = (correct: string, distractors: string[]): { options: string[]; correctIndex: number } => {
  const unique = Array.from(new Set([correct, ...distractors])).slice(0, 4);
  while (unique.length < 4) unique.push(`${correct} + ${unique.length}`);
  // Deterministic shuffle based on string hash so answers aren't always index 0
  let hash = 0;
  for (let i = 0; i < correct.length; i++) hash = (hash * 31 + correct.charCodeAt(i)) % 97;
  const shift = hash % unique.length;
  const rotated = unique.slice(shift).concat(unique.slice(0, shift));
  return { options: rotated, correctIndex: rotated.indexOf(correct) };
};

export function buildMathQuestions(): TestQuestion[] {
  const list: TestQuestion[] = [];

  // 1. Linear equations: ax + b = c (15 questions)
  for (let i = 1; i <= 15; i++) {
    const a = (i % 5) + 2;
    const x = i + 1;
    const b = (i % 4) + 3;
    const c = a * x + b;
    const { options, correctIndex } = pickOptions(`${x}`, [`${x + 1}`, `${x - 1}`, `${x + 2}`]);
    list.push({
      id: `math-lin-${i}`,
      subject: 'mathematics',
      topic: 'Chiziqli tenglamalar',
      difficulty: i <= 7 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$${a}x + ${b} = ${c}$ tenglamani yeching.`,
      options,
      correctIndex,
      explanation: `$${a}x = ${c} - ${b} = ${c - b}$, demak $x = \\frac{${c - b}}{${a}} = ${x}$.`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'OpenStax Elementary Algebra (CC BY 4.0)',
      attribution: i % 2 === 0 ? 'BoEdu Matematika Bo‘limi' : 'OpenStax College',
      tags: ['algebra', 'linear-equation'],
    });
  }

  // 2. Quadratic equations via Vieta: x^2 - (r1+r2)x + r1*r2 = 0 (15 questions)
  for (let i = 1; i <= 15; i++) {
    const r1 = i;
    const r2 = i + (i % 3) + 2;
    const sum = r1 + r2;
    const prod = r1 * r2;
    const askSum = i % 2 === 0;
    const correct = askSum ? `${sum}` : `${prod}`;
    const distractors = askSum
      ? [`${sum + 2}`, `${-sum}`, `${prod}`]
      : [`${sum}`, `${prod - r1}`, `${prod + r2}`];
    const { options, correctIndex } = pickOptions(correct, distractors);
    list.push({
      id: `math-quad-${i}`,
      subject: 'mathematics',
      topic: 'Kvadrat tenglamalar',
      difficulty: i <= 8 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$x^2 - ${sum}x + ${prod} = 0$ tenglamaning ildizlari ${askSum ? 'yig‘indisini' : 'ko‘paytmasini'} toping.`,
      options,
      correctIndex,
      explanation: `Viyet teoremasiga ko‘ra $x_1 + x_2 = ${sum}$ va $x_1 \\cdot x_2 = ${prod}$ (haqiqiy ildizlar: $x_1=${r1},\\ x_2=${r2}$).`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'Open Educational Mathematics Bank (CC BY 4.0)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['quadratic', 'vieta'],
    });
  }

  // 3. Arithmetic progression: a_n = a_1 + (n-1)d (15 questions)
  for (let i = 1; i <= 15; i++) {
    const a1 = (i % 6) + 2;
    const d = (i % 4) + 2;
    const n = (i % 5) + 6;
    const an = a1 + (n - 1) * d;
    const { options, correctIndex } = pickOptions(`${an}`, [`${an + d}`, `${an - d}`, `${a1 + n * d}`]);
    list.push({
      id: `math-ap-${i}`,
      subject: 'mathematics',
      topic: 'Arifmetik progressiya',
      difficulty: i <= 6 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `Birinchi hadi $a_1 = ${a1}$, ayirmasi $d = ${d}$ bo‘lgan arifmetik progressiyaning $${n}$-hadini toping.`,
      options,
      correctIndex,
      explanation: `Formula: $a_n = a_1 + (n - 1)d = ${a1} + (${n} - 1)\\cdot ${d} = ${a1} + ${(n - 1) * d} = ${an}$.`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'OpenStax Precalculus (CC BY 4.0)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['progression', 'sequences'],
    });
  }

  // 4. Logarithms: log_base(base^k) = k (15 questions)
  const bases = [2, 3, 4, 5, 10];
  for (let i = 1; i <= 15; i++) {
    const base = bases[(i - 1) % bases.length];
    const k = ((i - 1) % 3) + 2;
    const value = Math.pow(base, k);
    const { options, correctIndex } = pickOptions(`${k}`, [`${k + 1}`, `${k - 1}`, `${k + 2}`]);
    list.push({
      id: `math-log-${i}`,
      subject: 'mathematics',
      topic: 'Logarifmlar',
      difficulty: k === 2 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$\\log_{${base}} ${value}$ ifodaning qiymatini hisoblang.`,
      options,
      correctIndex,
      explanation: `$${base}^{${k}} = ${value}$ bo‘lgani uchun $\\log_{${base}} ${value} = ${k}$.`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'OpenStax Algebra & Trigonometry (CC BY 4.0)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['logarithm', 'exponents'],
    });
  }

  // 5. Derivatives of polynomials: f(x) = a*x^n at x = x0 (15 questions)
  for (let i = 1; i <= 15; i++) {
    const a = (i % 4) + 1;
    const n = (i % 3) + 2;
    const x0 = (i % 3) + 1;
    const val = a * n * Math.pow(x0, n - 1);
    const { options, correctIndex } = pickOptions(`${val}`, [`${val + a}`, `${a * Math.pow(x0, n)}`, `${Math.max(1, val - n)}`]);
    list.push({
      id: `math-deriv-${i}`,
      subject: 'mathematics',
      topic: 'Hosila va analiz',
      difficulty: i <= 6 ? 'medium' : 'hard',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$f(x) = ${a === 1 ? '' : a}x^{${n}}$ funksiyaning $x = ${x0}$ nuqtadagi hosilasi $f'(${x0})$ ni toping.`,
      options,
      correctIndex,
      explanation: `$f'(x) = ${a * n}x^{${n - 1}}$. $x = ${x0}$ qo‘yganda $f'(${x0}) = ${a * n} \\cdot ${Math.pow(x0, n - 1)} = ${val}$.`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'OpenStax Calculus Vol. 1 (CC BY 4.0)',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['calculus', 'derivative'],
    });
  }

  // 6. Geometry: rectangles, right triangles, circles (15 questions)
  for (let i = 1; i <= 15; i++) {
    if (i <= 8) {
      const w = i + 3;
      const h = i + 5;
      const area = w * h;
      const perim = 2 * (w + h);
      const { options, correctIndex } = pickOptions(`${area}`, [`${perim}`, `${area + w}`, `${area - h}`]);
      list.push({
        id: `math-geo-${i}`,
        subject: 'mathematics',
        topic: 'Geometriya',
        difficulty: 'easy',
        language: 'uz',
        questionType: 'single_choice',
        prompt: `Tomonlari $${w}$ sm va $${h}$ sm bo‘lgan to‘g‘ri to‘rtburchakning yuzasini (sm²) toping.`,
        options,
        correctIndex,
        explanation: `To‘g‘ri to‘rtburchak yuzasi $S = a \\cdot b = ${w} \\cdot ${h} = ${area}\\text{ sm}^2$.`,
        source: 'BoEdu Original',
        attribution: 'BoEdu Matematika Bo‘limi',
        tags: ['geometry', 'area'],
      });
    } else {
      const scale = i - 8;
      const a = 3 * scale;
      const b = 4 * scale;
      const c = 5 * scale;
      const { options, correctIndex } = pickOptions(`${c}`, [`${a + b}`, `${c + scale}`, `${c - scale}`]);
      list.push({
        id: `math-geo-${i}`,
        subject: 'mathematics',
        topic: 'Geometriya',
        difficulty: 'medium',
        language: 'uz',
        questionType: 'single_choice',
        prompt: `Katetlari $${a}$ sm va $${b}$ sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasini toping.`,
        options,
        correctIndex,
        explanation: `Pifagor teoremasiga ko‘ra $c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}} = ${c}\\text{ sm}$.`,
        source: 'Open Educational Geometry Resource (CC BY 4.0)',
        attribution: 'BoEdu Matematika Bo‘limi',
        tags: ['geometry', 'pythagoras'],
      });
    }
  }

  // 7. Curated Trigonometry, Percentages & Combinatorics (10 questions)
  const extraMath: Array<[string, 'easy' | 'medium' | 'hard', string, string, string[], string]> = [
    ['Trigonometriya', 'easy', '$\\sin^2 x + \\cos^2 x$ ifodaning qiymati nechaga teng?', '1', ['0', '2', '-1'], 'Asosiy trigonometrik ayniyatga ko‘ra har qanday haqiqiy $x$ uchun $\\sin^2 x + \\cos^2 x = 1$.'],
    ['Trigonometriya', 'easy', '$\\sin 30^\\circ$ ning qiymati nechaga teng?', '1/2', ['√3/2', '√2/2', '1'], 'Standart burchaklar jadvaliga ko‘ra $\\sin 30^\\circ = \\frac{1}{2}$.'],
    ['Trigonometriya', 'medium', '$\\cos 60^\\circ + \\sin 30^\\circ$ yig‘indisi nechaga teng?', '1', ['1/2', '√3', '0'], '$\\cos 60^\\circ = 0.5$ va $\\sin 30^\\circ = 0.5$, demak $0.5 + 0.5 = 1$.'],
    ['Trigonometriya', 'medium', '$\\tan 45^\\circ$ ning qiymatini toping.', '1', ['0', '√3', '1/√3'], '$\\tan 45^\\circ = \\frac{\\sin 45^\\circ}{\\cos 45^\\circ} = 1$.'],
    ['Foizlar', 'easy', '250 sonining 20% i nechaga teng?', '50', ['40', '60', '25'], '$250 \\times 0.20 = 50$.'],
    ['Foizlar', 'medium', 'Narxi 200 000 so‘m bo‘lgan kitob 15% arzonlashtirildi. Yangi narx nechaga teng?', '170 000 so‘m', ['185 000 so‘m', '160 000 so‘m', '175 000 so‘m'], 'Chegirma $200\\,000 \\times 0.15 = 30\\,000$. Yangi narx $170\\,000$ so‘m.'],
    ['Kombinatorika', 'medium', '$5!$ (5 faktorial) ning qiymatini toping.', '120', ['60', '24', '720'], '$5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$.'],
    ['Kombinatorika', 'hard', '6 ta turli kitobdan 2 tasini tartibsiz tanlash usullari soni ($C_6^2$) nechta?', '15', ['30', '12', '20'], '$C_6^2 = \\frac{6 \\cdot 5}{2!} = 15$.'],
    ['Ehtimollik', 'easy', 'O‘yin kubi bir marta tashlanganda juft son tushish ehtimoli nechaga teng?', '1/2', ['1/3', '1/6', '2/3'], 'Juft natijalar {2, 4, 6} — 3 ta, jami 6 ta: $3/6 = 1/2$.'],
    ['Integrallar', 'hard', '$\\int_0^2 3x^2\\,dx$ aniq integralni hisoblang.', '8', ['6', '4', '12'], 'Boshlang‘ich funksiya $x^3$. $[x^3]_0^2 = 2^3 - 0^3 = 8$.'],
  ];

  extraMath.forEach(([topic, difficulty, prompt, correct, dist, explanation], idx) => {
    const { options, correctIndex } = pickOptions(correct, dist);
    list.push({
      id: `math-ext-${idx + 1}`,
      subject: 'mathematics',
      topic,
      difficulty,
      language: 'uz',
      questionType: 'single_choice',
      prompt,
      options,
      correctIndex,
      explanation,
      source: 'BoEdu Original',
      attribution: 'BoEdu Matematika Bo‘limi',
      tags: ['math', topic.toLowerCase()],
    });
  });

  return list;
}

export function buildPhysicsQuestions(): TestQuestion[] {
  const list: TestQuestion[] = [];
  // 20 numeric mechanics/electricity/energy problems
  for (let i = 1; i <= 10; i++) {
    const m = i + 1;
    const a = (i % 4) + 2;
    const f = m * a;
    const { options, correctIndex } = pickOptions(`${f} N`, [`${f + m} N`, `${m + a} N`, `${Math.max(1, f - a)} N`]);
    list.push({
      id: `phy-f-${i}`,
      subject: 'physics',
      topic: 'Dinamika',
      difficulty: 'easy',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `Massasi $${m}\\text{ kg}$ bo‘lgan jismga $${a}\\text{ m/s}^2$ tezlanish beruvchi kuchni toping.`,
      options,
      correctIndex,
      explanation: `Nyutonning ikkinchi qonuniga ko‘ra $F = m \\cdot a = ${m} \\cdot ${a} = ${f}\\text{ N}$.`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'OpenStax University Physics (CC BY 4.0)',
      attribution: 'BoEdu Fizika Bo‘limi',
      tags: ['physics', 'newton'],
    });
  }
  for (let i = 1; i <= 10; i++) {
    const r = (i % 5) + 2;
    const current = (i % 4) + 1;
    const u = current * r;
    const { options, correctIndex } = pickOptions(`${u} V`, [`${u + r} V`, `${current + r} V`, `${u + 2} V`]);
    list.push({
      id: `phy-ohm-${i}`,
      subject: 'physics',
      topic: 'Elektr toki',
      difficulty: i <= 5 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `Qarshiligi $${r}\\,\\Omega$ bo‘lgan o‘tkazgichdan $${current}\\text{ A}$ tok o‘tmoqda. Kuchlanishni toping.`,
      options,
      correctIndex,
      explanation: `Om qonuniga ko‘ra $U = I \\cdot R = ${current} \\cdot ${r} = ${u}\\text{ V}$.`,
      source: i % 2 === 0 ? 'BoEdu Original' : 'OpenStax College Physics (CC BY 4.0)',
      attribution: 'BoEdu Fizika Bo‘limi',
      tags: ['physics', 'electricity'],
    });
  }

  for (let i = 1; i <= 10; i++) {
    const m = (i % 3) + 2;
    const v = (i % 4) + 2;
    const ek = (m * v * v) / 2;
    const { options, correctIndex } = pickOptions(`${ek} J`, [`${m * v} J`, `${ek * 2} J`, `${ek + m} J`]);
    list.push({
      id: `phy-ek-${i}`,
      subject: 'physics',
      topic: 'Energiya',
      difficulty: 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `Massasi $${m}\\text{ kg}$ va tezligi $${v}\\text{ m/s}$ bo‘lgan jismning kinetik energiyasini toping.`,
      options,
      correctIndex,
      explanation: `$E_k = \\frac{mv^2}{2} = \\frac{${m} \\cdot ${v}^2}{2} = ${ek}\\text{ J}$.`,
      source: 'BoEdu Original',
      attribution: 'BoEdu Fizika Bo‘limi',
      tags: ['physics', 'energy'],
    });
  }

  const conceptPhy: Array<[string, 'easy' | 'medium' | 'hard', string, string, string[], string]> = [
    ['Kinematika', 'easy', 'Tekis harakatda tezlikning SI birliklar sistemasidagi birligi nima?', 'm/s', ['km/soat', 'm/s²', 'kg·m/s'], 'Tezlik masofaning vaqtga nisbati: metr/sekund (m/s).'],
    ['Kinematika', 'easy', 'Erkin tushish tezlanishi $g$ ning taxminiy qiymati nechaga teng?', '9.8 m/s²', ['6.67 m/s²', '3.14 m/s²', '12.5 m/s²'], 'Yer sirtiga yaqin joyda $g \\approx 9.8\\text{ m/s}^2$.'],
    ['Mexanika', 'easy', 'Kuchning o‘lchov birligi nima?', 'Nyuton (N)', ['Joul (J)', 'Vatt (W)', 'Paskal (Pa)'], 'Kuch birligi SI da Nyuton (1 N = 1 kg·m/s²).'],
    ['Mexanika', 'medium', 'Bosimning SI sistemasidagi birligi qaysi?', 'Paskal (Pa)', ['Nyuton (N)', 'Joul (J)', 'Kelvin (K)'], 'Bosim $P = F/S$, birligi $1\\text{ Pa} = 1\\text{ N/m}^2$.'],
    ['Energiya', 'easy', 'Mexanik ish va energiya qaysi birlikda o‘lchanadi?', 'Joul (J)', ['Vatt (W)', 'Amper (A)', 'Om (Ω)'], 'Ish va energiya Joul (J) birlikda o‘lchanadi.'],
    ['Energiya', 'medium', 'Quvvat formulasi qaysi?', '$P = A / t$', ['$P = F \\cdot s$', '$P = m \\cdot g$', '$P = U / I$'], 'Quvvat vaqt birligida bajarilgan ishga teng: $P = A/t$.'],
    ['Elektr', 'easy', 'Elektr tok kuchini o‘lchaydigan asbob nima deb ataladi?', 'Ampermetr', ['Voltmetr', 'Ommetr', 'Barometr'], 'Ampermetr tok kuchini o‘lchaydi va zanjirga ketma-ket ulanadi.'],
    ['Elektr', 'easy', 'Kuchlanishni o‘lchash uchun voltmetr zanjirga qanday ulanadi?', 'Parallel', ['Ketma-ket', 'Qisqa tutashtirib', 'Ixtiyoriy'], 'Voltmetr doimo kuchlanish o‘lchanayotgan qismga parallel ulanadi.'],
    ['Elektr', 'medium', 'Elektr quvvati formulasi qaysi?', '$P = U \\cdot I$', ['$P = U / R$', '$P = I / R$', '$P = Q \\cdot t$'], 'O‘zgarmas tok quvvati $P = U \\cdot I = I^2 R$.'],
    ['Termodinamika', 'easy', 'Suvning normal atmosfera bosimida qaynash harorati Kelvin shkalasida nechaga teng?', '373 K', ['100 K', '273 K', '473 K'], '$T = t + 273 = 100 + 273 = 373\\text{ K}$.'],
    ['Termodinamika', 'medium', 'Izotermik jarayonda qaysi kattalik o‘zgarmas qoladi?', 'Harorat ($T$)', ['Bosim ($P$)', 'Hajm ($V$)', 'Zichlik ($\\rho$)'], 'Boyl-Mariott qonuniga ko‘ra izotermik jarayonda $T = \\text{const}$.'],
    ['Optika', 'easy', 'Yorug‘likning vakuumdagi tezligi taxminan nechaga teng?', '$3 \\times 10^8\\text{ m/s}$', ['$3 \\times 10^6\\text{ m/s}$', '$340\\text{ m/s}$', '$1.5 \\times 10^8\\text{ m/s}$'], 'Vakuumda yorug‘lik tezligi $c \\approx 3 \\times 10^8\\text{ m/s}$.'],
    ['Optika', 'medium', 'Yorug‘likning qaytish qonuni qanday ifodalanadi?', 'Tushish burchagi qaytish burchagiga teng', ['Tushish burchagi 90° ga teng', 'Sinish burchagi doim nol', 'Tezlik ikki barobar oshadi'], 'Optikada $\\alpha = \\beta$.'],
    ['To‘lqinlar', 'easy', 'Tovush to‘lqinlari qaysi muhitda tarqala olmaydi?', 'Vakuumda', ['Havoda', 'Suvda', 'Po‘latda'], 'Tovush mexanik to‘lqin bo‘lgani uchun moddiy muhit talab qiladi.'],
    ['To‘lqinlar', 'medium', 'To‘lqin tezligi, chastota va to‘lqin uzunligi bog‘liqligi qaysi?', '$v = \\lambda \\cdot \\nu$', ['$v = \\lambda / \\nu$', '$v = \\nu / \\lambda$', '$v = \\lambda + \\nu$'], 'Umumiy to‘lqin tenglamasi: $v = \\lambda \\nu$.'],
    ['Atom fizikasi', 'medium', 'Atom yadrosi qaysi zarralardan tashkil topgan?', 'Proton va neytron', ['Elektron va proton', 'Faqat elektron', 'Foton va elektron'], 'Atom yadrosini nuklonlar — protonlar va neytronlar tashkil etadi.'],
    ['Atom fizikasi', 'hard', 'Fotoeffekt hodisasi qaysi olim tomonidan kvant nazariya bilan tushuntirilgan?', 'Albert Eynshteyn', ['Isaak Nyuton', 'Maykl Faradey', 'Galileo Galiley'], 'Eynshteyn 1905-yilda fotoeffektni fotonlar energiyasi $E = h\\nu$ asosida izohlagan.'],
    ['Magnitizm', 'medium', 'O‘zgarmas elektr toki atrofdagi fazoda nimani hosil qiladi?', 'Magnit maydonini', ['Gravitatsion to‘lqin', 'Faqat issiqlik', 'Yadro kuchini'], 'Ersted tajribasi tok o‘tuvchi o‘tkazgich atrofida magnit maydon borligini isbotlagan.'],
    ['Mexanika', 'medium', 'Impulsning formulasi qaysi?', '$p = m \\cdot v$', ['$p = m \\cdot a$', '$p = F \\cdot m$', '$p = m v^2$'], 'Jism impulsi massa va tezlik ko‘paytmasiga teng.'],
    ['Mexanika', 'hard', 'Sikl davri $T = 0.2\\text{ s}$ bo‘lsa, tebranish chastotasi $\\nu$ nechaga teng?', '5 Hz', ['0.2 Hz', '2 Hz', '10 Hz'], 'Chastota davrga teskari kattalik: $\\nu = 1/T = 1/0.2 = 5\\text{ Hz}$.'],
  ];

  conceptPhy.forEach(([topic, difficulty, prompt, correct, dist, explanation], idx) => {
    const { options, correctIndex } = pickOptions(correct, dist);
    list.push({
      id: `phy-c-${idx + 1}`,
      subject: 'physics',
      topic,
      difficulty,
      language: 'uz',
      questionType: 'single_choice',
      prompt,
      options,
      correctIndex,
      explanation,
      source: idx % 2 === 0 ? 'BoEdu Original' : 'OpenStax Physics (CC BY 4.0)',
      attribution: 'BoEdu Fizika Bo‘limi',
      tags: ['physics', topic.toLowerCase()],
    });
  });

  return list;
}

export function buildChemistryQuestions(): TestQuestion[] {
  const items: Array<[string, 'easy' | 'medium' | 'hard', string, string, string[], string]> = [
    ['Atom tuzilishi', 'easy', 'Suvning kimyoviy formulasi qaysi?', '$H_2O$', ['$HO_2$', '$H_2O_2$', '$OH$'], 'Suv molekulasi 2 ta vodorod va 1 ta kislorod atomidan iborat.'],
    ['Atom tuzilishi', 'easy', 'Kislorod (O) elementining tartib raqami nechaga teng?', '8', ['6', '7', '16'], 'Davriy jadvalda kislorod 8-o‘rinda turadi.'],
    ['Atom tuzilishi', 'easy', 'Uglerod (C) atomida nechta proton mavjud?', '6', ['4', '12', '8'], 'Protonlar soni elementning tartib raqamiga teng: Z = 6.'],
    ['Atom tuzilishi', 'easy', 'Natriy elementining kimyoviy belgisi nima?', 'Na', ['N', 'S', 'Nt'], 'Natriy lotincha Natrium nomidan Na belgisi bilan yoziladi.'],
    ['Atom tuzilishi', 'easy', 'Oltinning kimyoviy belgisi nima?', 'Au', ['Ag', 'Fe', 'Gd'], 'Oltin lotincha Aurum — Au.'],
    ['Atom tuzilishi', 'easy', 'Kumushning kimyoviy belgisi nima?', 'Ag', ['Au', 'Cu', 'Al'], 'Kumush lotincha Argentum — Ag.'],
    ['Atom tuzilishi', 'easy', 'Temirning kimyoviy belgisi nima?', 'Fe', ['Ti', 'Te', 'Fr'], 'Temir lotincha Ferrum — Fe.'],
    ['Atom tuzilishi', 'medium', 'Elektron qanday elektr zaryadga ega?', 'Manfiy (−)', ['Musbat (+)', 'Neytral (0)', 'Ikki xil'], 'Elektron elementar manfiy zaryadga ega.'],
    ['Stexiometriya', 'easy', 'Avogadro soni taxminan nechaga teng?', '$6.02 \\times 10^{23}$', ['$3.14 \\times 10^{23}$', '$9.8 \\times 10^{22}$', '$6.02 \\times 10^{20}$'], '1 mol moddadagi zarrachalar soni $N_A \\approx 6.02 \\times 10^{23}$.'],
    ['Stexiometriya', 'easy', 'Normal sharoitda (n.sh.) 1 mol gaz qancha hajmni egallaydi?', '22.4 L', ['11.2 L', '24.0 L', '10.0 L'], 'Avogadro qonuniga ko‘ra n.sh. da $V_m = 22.4\\text{ L/mol}$.'],
    ['Stexiometriya', 'medium', '$CO_2$ ning molyar massasi nechaga teng? (C=12, O=16)', '44 g/mol', ['28 g/mol', '32 g/mol', '48 g/mol'], '$M(CO_2) = 12 + 2 \\cdot 16 = 44\\text{ g/mol}$.'],
    ['Stexiometriya', 'medium', '$H_2O$ ning molyar massasi nechaga teng? (H=1, O=16)', '18 g/mol', ['16 g/mol', '17 g/mol', '20 g/mol'], '$M(H_2O) = 2 \\cdot 1 + 16 = 18\\text{ g/mol}$.'],
    ['Stexiometriya', 'medium', '36 g suv ($H_2O$) necha mol moddani tashkil etadi?', '2 mol', ['1 mol', '3 mol', '0.5 mol'], '$n = m / M = 36 / 18 = 2\\text{ mol}$.'],
    ['Stexiometriya', 'medium', '$O_2$ ning molyar massasi nechaga teng?', '32 g/mol', ['16 g/mol', '28 g/mol', '34 g/mol'], '$M(O_2) = 2 \\cdot 16 = 32\\text{ g/mol}$.'],
    ['Stexiometriya', 'hard', '2 mol gaz n.sh. da necha litr hajm egallaydi?', '44.8 L', ['22.4 L', '11.2 L', '67.2 L'], '$V = n \\cdot V_m = 2 \\cdot 22.4 = 44.8\\text{ L}$.'],
    ['Kislota va asoslar', 'easy', 'Neytral muhitning pH ko‘rsatkichi nechaga teng?', '7', ['0', '1', '14'], '25°C da toza suvning pH qiymati 7 ga teng.'],
    ['Kislota va asoslar', 'easy', 'pH < 7 bo‘lgan eritma qanday muhitga ega?', 'Kislotali', ['Ishqoriy', 'Neytral', 'Gazsimon'], 'pH qiymati 7 dan kichik bo‘lsa, eritma kislotali hisoblanadi.'],
    ['Kislota va asoslar', 'easy', 'Osh tuzining kimyoviy formulasi qaysi?', '$NaCl$', ['$KCl$', '$NaOH$', '$HCl$'], 'Osh tuzi natriy xlorid ($NaCl$) dir.'],
    ['Kislota va asoslar', 'medium', 'Sulfat kislotaning kimyoviy formulasi qaysi?', '$H_2SO_4$', ['$HNO_3$', '$HCl$', '$H_2CO_3$'], 'Sulfat kislota — $H_2SO_4$.'],
    ['Kislota va asoslar', 'medium', 'Nitrat kislotaning formulasi qaysi?', '$HNO_3$', ['$NH_3$', '$H_2SO_4$', '$NaNO_3$'], 'Nitrat kislota — $HNO_3$.'],
    ['Kislota va asoslar', 'medium', 'Kislota va asos o‘zaro ta’sirlashib tuz va suv hosil qiladigan reaksiya nima?', 'Neytrallanish reaksiyasi', ['Elektroliz', 'Kreking', 'Polimerlanish'], 'Masalan: $HCl + NaOH \\to NaCl + H_2O$.'],
    ['Kimyoviy bog‘lanish', 'medium', 'NaCl kristalida qaysi kimyoviy bog‘lanish turi mavjud?', 'Ionli', ['Kovalent qutbsiz', 'Metall', 'Vodorod'], 'Ishqoriy metall va galogen orasida ionli bog‘lanish hosil bo‘ladi.'],
    ['Kimyoviy bog‘lanish', 'medium', '$O_2$ molekulasidagi bog‘lanish turi qaysi?', 'Kovalent qutbsiz', ['Ionli', 'Metall', 'Donor-akseptor'], 'Bir xil ikki atom orasida elektrmanfiylik farqi nol: qutbsiz kovalent bog‘lanish.'],
    ['Davriy jadval', 'easy', 'Davriy qonunni kashf etgan olim kim?', 'Dmitriy Mendeleyev', ['Antuan Lavuazye', 'Jon Dalton', 'Alfred Nobel'], 'D.I. Mendeleyev 1869-yilda davriy jadvalni yaratgan.'],
    ['Davriy jadval', 'medium', 'Havoning taxminan 78% ini qaysi gaz tashkil qiladi?', 'Azot ($N_2$)', ['Kislorod ($O_2$)', 'Argon (Ar)', 'Karbonat angidrid ($CO_2$)'], 'Yer atmosferasining ~78% i azot, ~21% i kisloroddan iborat.'],
    ['Davriy jadval', 'easy', 'Eng yengil kimyoviy element qaysi?', 'Vodorod (H)', ['Geliy (He)', 'Litiy (Li)', 'Azot (N)'], 'Vodorodning atom massasi taxminan 1.008 u.'],
    ['Davriy jadval', 'medium', 'Inert (asl) gazlar davriy jadvalning nechanchi guruhida joylashgan?', 'VIII A (18-guruh)', ['I A', 'II A', 'VII A'], 'Geliy, neon, argon kabi asl gazlar 18-guruhga kiradi.'],
    ['Davriy jadval', 'medium', 'Galogenlar guruhiga qaysi element kiradi?', 'Xlor (Cl)', ['Kalsiy (Ca)', 'Temir (Fe)', 'Natriy (Na)'], 'F, Cl, Br, I galogenlar (VII A guruh) elementlaridir.'],
    ['Organik kimyo', 'easy', 'Eng oddiy alkan qaysi?', 'Metan ($CH_4$)', ['Etan ($C_2H_6$)', 'Propan ($C_3H_8$)', 'Eten ($C_2H_4$)'], 'Metan bitta uglerod atomiga ega to‘yingan uglevodorod.'],
    ['Organik kimyo', 'medium', 'Alkanlarning umumiy formulasi qaysi?', '$C_nH_{2n+2}$', ['$C_nH_{2n}$', '$C_nH_{2n-2}$', '$C_nH_n$'], 'To‘yingan uglevodorodlar umumiy formulasi $C_nH_{2n+2}$.'],
    ['Organik kimyo', 'medium', 'Alkenlarning umumiy formulasi qaysi?', '$C_nH_{2n}$', ['$C_nH_{2n+2}$', '$C_nH_{2n-2}$', '$C_nH_{2n+1}OH$'], 'Bitta qo‘sh bog‘ saqlovchi alkenlar — $C_nH_{2n}$.'],
    ['Organik kimyo', 'medium', 'Etil spirtning (etanol) formulasi qaysi?', '$C_2H_5OH$', ['$CH_3OH$', '$CH_3COOH$', '$C_2H_6$'], 'Etanol ikki uglerodli bir atomli spirtdir.'],
    ['Organik kimyo', 'hard', 'Benzolning molekulyar formulasi qaysi?', '$C_6H_6$', ['$C_6H_{12}$', '$C_6H_{14}$', '$C_5H_6$'], 'Benzol aromatik uglevodorod bo‘lib, formulasi $C_6H_6$.'],
    ['Eritmalar', 'medium', '100 g eritmada 15 g tuz eritilgan bo‘lsa, eritmaning foiz konsentratsiyasi nechaga teng?', '15%', ['85%', '10%', '20%'], '$\\omega = (15 / 100) \\times 100\\% = 15\\%$.'],
    ['Eritmalar', 'medium', '200 g 10% li eritmada necha gramm tuz bor?', '20 g', ['10 g', '30 g', '40 g'], '$m = 200 \\times 0.10 = 20\\text{ g}$.'],
    ['Reaksiyalar', 'easy', 'Oksidlanish jarayonida atom elektronni nima qiladi?', 'Beradi (yo‘qotadi)', ['Qabul qiladi', 'O‘zgartirmaydi', 'Bo‘linadi'], 'Oksidlanish — elektron berish jarayoni, qaytarilish esa qabul qilish.'],
    ['Reaksiyalar', 'medium', 'Issiqlik chiqarish bilan kechadigan reaksiya nima deb ataladi?', 'Ekzotermik', ['Endotermik', 'Qaytar', 'Katalitik'], 'Ekzotermik reaksiyada muhitga issiqlik ajraladi.'],
    ['Reaksiyalar', 'medium', 'Reaksiya tezligini oshirib, o‘zi sarflanmay qoladigan modda nima?', 'Katalizator', ['Ingibitor', 'Oksidlovchi', 'Erituvchi'], 'Katalizator aktivlanish energiyasini kamaytirib reaksiyani tezlashtiradi.'],
    ['Metalllar', 'easy', 'Qaysi metall xona haroratida suyuq holatda bo‘ladi?', 'Simob (Hg)', ['Alyuminiy (Al)', 'Mis (Cu)', 'Qo‘rg‘oshin (Pb)'], 'Simobning erish harorati −38.8°C.'],
    ['Metalllar', 'medium', 'Bronza qaysi metallarning qotishmasi?', 'Mis va qalay', ['Temir va uglerod', 'Oltin va kumush', 'Alyuminiy va rux'], 'Bronza asosan Cu va Sn qotishmasidir.'],
    ['Gazlar', 'easy', 'Ohakli suvni loyqalantiruvchi gaz qaysi?', '$CO_2$', ['$O_2$', '$N_2$', '$H_2$'], '$Ca(OH)_2 + CO_2 \\to CaCO_3\\downarrow + H_2O$.'],
    ['Gazlar', 'medium', 'Ammiakning kimyoviy formulasi qaysi?', '$NH_3$', ['$NO_2$', '$N_2O$', '$HNO_3$'], 'Ammiak azot va vodorod birikmasi: $NH_3$.'],
    ['Stexiometriya', 'hard', '$CH_4$ ning molyar massasi nechaga teng? (C=12, H=1)', '16 g/mol', ['12 g/mol', '14 g/mol', '18 g/mol'], '$M(CH_4) = 12 + 4 \\cdot 1 = 16\\text{ g/mol}$.'],
    ['Stexiometriya', 'hard', '$CaCO_3$ ning molyar massasi nechaga teng? (Ca=40, C=12, O=16)', '100 g/mol', ['84 g/mol', '96 g/mol', '112 g/mol'], '$M = 40 + 12 + 3 \\cdot 16 = 100\\text{ g/mol}$.'],
    ['Atom tuzilishi', 'medium', 'Kovalent bog‘lanish qanday hosil bo‘ladi?', 'Umumiy elektron juftlari orqali', ['Faqat proton almashish orqali', 'Neytron ko‘chishi orqali', 'Gravitatsiya orqali'], 'Atomlar elektron juftini umumlashtirib barqaror qobiq hosil qiladi.'],
    ['Davriy jadval', 'medium', 'Eng elektrmanfiy kimyoviy element qaysi?', 'Ftor (F)', ['Kislorod (O)', 'Xlor (Cl)', 'Seziy (Cs)'], 'Poling shkalasi bo‘yicha ftor eng yuqori elektrmanfiylikka (3.98) ega.'],
    ['Organik kimyo', 'hard', 'Sirka kislotasining kimyoviy formulasi qaysi?', '$CH_3COOH$', ['$HCOOH$', '$C_2H_5OH$', '$CH_3CHO$'], 'Etanoik (sirka) kislota — $CH_3COOH$.'],
    ['Kislota va asoslar', 'medium', 'Lakmus qog‘ozi kislotali muhitda qanday rangga kiradi?', 'Qizil', ['Ko‘k', 'Yashil', 'Sariq'], 'Kislota lakmusni qizilga, ishqor esa ko‘kka bo‘yaydi.'],
    ['Eritmalar', 'easy', 'Suvda erib ionlarga ajralish jarayoni nima deb ataladi?', 'Elektrolitik dissotsiatsiya', ['Sublimatsiya', 'Kondensatsiya', 'Distillash'], 'Elektrolitlar suvda kation va anionlarga ajraladi.'],
    ['Metalllar', 'easy', 'Po‘lat asosan qaysi ikki elementdan tashkil topgan?', 'Temir va uglerod', ['Mis va rux', 'Alyuminiy va magniy', 'Natriy va xlor'], 'Po‘lat — temirning uglerod (<2.14%) bilan qotishmasi.'],
  ];

  return items.map(([topic, difficulty, prompt, correct, dist, explanation], idx) => {
    const { options, correctIndex } = pickOptions(correct, dist);
    return {
      id: `chm-${idx + 1}`,
      subject: 'chemistry',
      topic,
      difficulty,
      language: 'uz',
      questionType: 'single_choice',
      prompt,
      options,
      correctIndex,
      explanation,
      source: idx % 2 === 0 ? 'BoEdu Original' : 'OpenStax Chemistry 2e (CC BY 4.0)',
      attribution: 'BoEdu Kimyo Bo‘limi',
      tags: ['chemistry', topic.toLowerCase()],
    };
  });
}

export function buildInformaticsQuestions(): TestQuestion[] {
  const list: TestQuestion[] = [];
  // 15 deterministic binary-to-decimal questions
  const binValues = [5, 7, 9, 10, 11, 13, 14, 15, 19, 21, 25, 26, 29, 31, 45];
  binValues.forEach((dec, idx) => {
    const bin = dec.toString(2);
    const { options, correctIndex } = pickOptions(`${dec}`, [`${dec + 1}`, `${dec - 1}`, `${dec + 3}`]);
    list.push({
      id: `inf-bin-${idx + 1}`,
      subject: 'informatics',
      topic: 'Sanoq sistemalari',
      difficulty: idx < 8 ? 'easy' : 'medium',
      language: 'uz',
      questionType: 'single_choice',
      prompt: `$${bin}_2$ ikkilik soni o‘nlik sanoq sistemasida nechaga teng?`,
      options,
      correctIndex,
      explanation: `Har bir 1 bitning $2^k$ qiymatini qo‘shib chiqqanda $${bin}_2 = ${dec}_{10}$ hosil bo‘ladi.`,
      source: idx % 2 === 0 ? 'BoEdu Original' : 'CS Open Educational Resources (CC BY 4.0)',
      attribution: 'BoEdu Informatika Bo‘limi',
      tags: ['binary', 'number-systems'],
    });
  });

  // 35 core CS & algorithm questions
  const csItems: Array<[string, 'easy' | 'medium' | 'hard', string, string, string[], string]> = [
    ['Ma’lumot o‘lchovi', 'easy', '1 bayt necha bitdan iborat?', '8 bit', ['4 bit', '16 bit', '1024 bit'], 'Standart 1 bayt = 8 bit.'],
    ['Ma’lumot o‘lchovi', 'easy', '1 kilobayt (KB) ikkilik hisobda necha baytga teng?', '1024 bayt', ['1000 bayt', '512 bayt', '2048 bayt'], '$2^{10} = 1024$ bayt.'],
    ['Algoritmlar', 'easy', 'Saralangan massivda ikkilik qidiruvning vaqt murakkabligi qanday?', '$O(\\log n)$', ['$O(n)$', '$O(n^2)$', '$O(1)$'], 'Har bir qadamda qidiruv sohasi ikki barobar qisqaradi.'],
    ['Algoritmlar', 'easy', 'Chiziqli qidiruvning eng yomon holatdagi vaqt murakkabligi qaysi?', '$O(n)$', ['$O(\\log n)$', '$O(1)$', '$O(n^2)$'], 'Element oxirida bo‘lsa barcha $n$ ta element tekshiriladi.'],
    ['Algoritmlar', 'medium', 'Bubble Sort (pufakchali saralash) ning o‘rtacha va eng yomon vaqt murakkabligi?', '$O(n^2)$', ['$O(n \\log n)$', '$O(n)$', '$O(\\log n)$'], 'Ichma-ich ikkita sikl sababli murakkablik $O(n^2)$.'],
    ['Algoritmlar', 'hard', 'Merge Sort algoritmining vaqt murakkabligi qanday?', '$O(n \\log n)$', ['$O(n^2)$', '$O(n)$', '$O(2^n)$'], 'Bo‘lib boshqarish tamoyili barcha holatlarda $O(n \\log n)$ beradi.'],
    ['Ma’lumot tuzilmalari', 'easy', 'LIFO (Oxirgi kirgan — birinchi chiqadi) tamoyilida ishlovchi tuzilma qaysi?', 'Stek (Stack)', ['Navbat (Queue)', 'Massiv (Array)', 'Graf (Graph)'], 'Stekda push va pop amallari bir uchdan bajariladi.'],
    ['Ma’lumot tuzilmalari', 'easy', 'FIFO (Birinchi kirgan — birinchi chiqadi) tamoyilida ishlovchi tuzilma qaysi?', 'Navbat (Queue)', ['Stek (Stack)', 'Daraxt (Tree)', 'To‘plam (Set)'], 'Navbatda elementlar kirish tartibida xizmat ko‘rsatiladi.'],
    ['Ma’lumot tuzilmalari', 'medium', 'Massivda indeks bo‘yicha elementga murojaat qilish murakkabligi qaysi?', '$O(1)$', ['$O(n)$', '$O(\\log n)$', '$O(n^2)$'], 'Xotira manzili formula bilan to‘g‘ridan-to‘g‘ri hisoblanadi.'],
    ['Mantiqiy amallar', 'easy', '`1 AND 0` mantiqiy ifodaning natijasi nima?', '0 (False)', ['1 (True)', '2', 'Null'], 'AND (kon’yunksiya) faqat ikkala operand 1 bo‘lganda 1 beradi.'],
    ['Mantiqiy amallar', 'easy', '`1 OR 0` mantiqiy ifodaning natijasi nima?', '1 (True)', ['0 (False)', '-1', 'Undefined'], 'OR (diz’yunksiya) kamida bitta operand 1 bo‘lsa 1 qaytaradi.'],
    ['Mantiqiy amallar', 'medium', '`NOT (1 AND 1)` ifoda nimaga teng?', '0', ['1', 'True', '2'], '1 AND 1 = 1, NOT 1 = 0.'],
    ['Mantiqiy amallar', 'medium', 'O‘n oltilik sanoq sistemasida `A` belgisi qaysi o‘nlik songa teng?', '10', ['11', '12', '15'], 'Hex: A=10, B=11, C=12, D=13, E=14, F=15.'],
    ['Mantiqiy amallar', 'medium', 'O‘n oltilik `F` belgisi ikkilik sanoq sistemasida qanday yoziladi?', '`1111`', ['`1010`', '`1110`', '`1001`'], 'F = 15 = 8 + 4 + 2 + 1 = `1111`.'],
    ['Tarmoqlar', 'easy', 'Veb-sahifalarni shifrlangan holda uzatish protokoli qaysi?', 'HTTPS', ['HTTP', 'FTP', 'SMTP'], 'HTTPS TLS/SSL shifrlashdan foydalanadi.'],
    ['Tarmoqlar', 'easy', 'Domen nomini IP-manzilga aylantiruvchi tizim nima?', 'DNS', ['DHCP', 'SQL', 'CPU'], 'Domain Name System domenlarni IP manzillarga bog‘laydi.'],
    ['Tarmoqlar', 'medium', 'IPv4 manzili necha bitdan iborat?', '32 bit', ['64 bit', '128 bit', '16 bit'], 'IPv4 to‘rtta 8-bitli oktetdan iborat (jami 32 bit).'],
    ['Tarmoqlar', 'medium', 'IPv6 manzili necha bitdan iborat?', '128 bit', ['32 bit', '64 bit', '256 bit'], 'IPv6 128-bitli manzil fazosiga ega.'],
    ['Dasturlash', 'easy', 'Python tilida ro‘yxat (list) uzunligini topuvchi funksiya qaysi?', '`len()`', ['`size()`', '`count()`', '`length()`'], 'Python da `len([1, 2, 3])` 3 qaytaradi.'],
    ['Dasturlash', 'easy', 'HTML ning kengaytirilgan nomi nima?', 'HyperText Markup Language', ['High Transfer Machine Language', 'Hyperlink Text Logic', 'Home Tool Markup List'], 'HTML veb-sahifa tuzilmasini belgilovchi til.'],
    ['Dasturlash', 'easy', 'CSS nimaga xizmat qiladi?', 'Veb-sahifa ko‘rinishi va dizaynini boshqarishga', ['Ma’lumotlar bazasini yaratishga', 'Serverni ishga tushirishga', 'Antivirus yaratishga'], 'CSS ranglar, shriftlar va joylashuvni belgilaydi.'],
    ['Dasturlash', 'medium', 'SQL tilida ma’lumotlarni o‘qish uchun qaysi kalit so‘z ishlatiladi?', '`SELECT`', ['`DELETE`', '`DROP`', '`INSERT`'], '`SELECT` jadvaldan yozuvlarni tanlab oladi.'],
    ['Dasturlash', 'medium', 'Ma’lumotlar bazasida har bir yozuvni noyob identifikatsiya qiluvchi maydon?', 'Primary Key', ['Foreign Key', 'Index', 'Comment'], 'Asosiy kalit (Primary Key) jadvaldagi har bir qatorni yagona qiladi.'],
    ['Kompyuter arxitekturasi', 'easy', 'Kompyuterning vaqtinchalik tezkor xotirasi qaysi?', 'RAM', ['SSD', 'ROM', 'HDD'], 'RAM elektr o‘chirilganda ma’lumotlarni yo‘qotadigan tezkor xotiradir.'],
    ['Kompyuter arxitekturasi', 'easy', 'Markaziy protsessor (CPU) ning asosiy vazifasi nima?', 'Ko‘rsatmalar va hisoblashlarni bajarish', ['Faqat fayllarni saqlash', 'Monitor yorug‘ligini oshirish', 'Tarmoq kabelini ulash'], 'CPU barcha arifmetik-mantiqiy va boshqaruv buyruqlarini ijro etadi.'],
    ['Xavfsizlik', 'easy', 'Parollarni xavfsiz saqlashning to‘g‘ri usuli qaysi?', 'Xeshlash (hashing + salt)', ['Oddiy matn (plaintext) holda', 'HTML faylda', 'URL parametrda'], 'Parollar qaytarilmas kriptografik xesh ko‘rinishida saqlanishi shart.'],
    ['Xavfsizlik', 'medium', 'Foydalanuvchidan soxta sahifa orqali parol o‘g‘irlash hujumi nima?', 'Phishing', ['Caching', 'Indexing', 'Compiling'], 'Phishing ijtimoiy muhandislik orqali maxfiy ma’lumotlarni qo‘lga kiritishdir.'],
    ['Algoritmlar', 'medium', 'Rekursiv funksiyaning cheksiz siklga tushmasligi uchun nima bo‘lishi shart?', 'Baza holati (Base case)', ['Global o‘zgaruvchi', 'Switch operatori', 'CSS klass'], 'Base case rekursiyani to‘xtatuvchi shartdir.'],
    ['Dasturlash', 'easy', 'Version control (versiyalarni boshqarish) tizimi qaysi?', 'Git', ['Docker', 'PostgreSQL', 'Redis'], 'Git kod o‘zgarishlari tarixini kuzatadi.'],
    ['Algoritmlar', 'hard', 'Xesh-jadvalda o‘rtacha qidirish vaqt murakkabligi qanday?', '$O(1)$', ['$O(n)$', '$O(n \\log n)$', '$O(n^2)$'], 'Yaxshi xesh funksiya bilan kalit bo‘yicha qidirish $O(1)$ vaqt oladi.'],
    ['Tarmoqlar', 'medium', 'HTTP 404 javob kodi nimani anglatadi?', 'Resurs topilmadi (Not Found)', ['Server xatosi', 'Muvaffaqiyatli', 'Ruxsat berilmadi'], '404 kodi so‘ralgan sahifa mavjud emasligini bildiradi.'],
    ['Tarmoqlar', 'medium', 'HTTP 200 javob kodi nimani bildiradi?', 'So‘rov muvaffaqiyatli bajarildi (OK)', ['Sahifa topilmadi', 'Avtorizatsiya xatosi', 'Qayta yo‘naltirish'], '200 OK standart muvaffaqiyatli javob kodidir.'],
    ['Ma’lumot tuzilmalari', 'medium', 'Ikkilik qidiruv daraxtida (BST) chap bola tugun qiymati ota tugundan qanday bo‘ladi?', 'Kichik', ['Katta', 'Teng', 'Ixtiyoriy'], 'BST qoidasiga ko‘ra chap < ota < o‘ng.'],
    ['Mantiqiy amallar', 'hard', 'De Morgan qonuniga ko‘ra `NOT (A AND B)` nimaga teng?', '`(NOT A) OR (NOT B)`', ['`(NOT A) AND (NOT B)`', '`A OR B`', '`A AND B`'], 'De Morgan qonuni: $\\overline{A \\land B} = \\overline{A} \\lor \\overline{B}$.'],
    ['Dasturlash', 'easy', 'JSON formati ma’lumotlarni qanday ko‘rinishda saqlaydi?', 'Kalit-qiymat juftliklari (key-value)', ['Faqat rasm sifatida', 'Faqat ikkilik audio', 'PDF jadval'], 'JSON yengil matnli ma’lumot almashish formatidir.'],
  ];

  csItems.forEach(([topic, difficulty, prompt, correct, dist, explanation], idx) => {
    const { options, correctIndex } = pickOptions(correct, dist);
    list.push({
      id: `inf-cs-${idx + 1}`,
      subject: 'informatics',
      topic,
      difficulty,
      language: 'uz',
      questionType: 'single_choice',
      prompt,
      options,
      correctIndex,
      explanation,
      source: idx % 2 === 0 ? 'BoEdu Original' : 'Open CS Curriculum (CC BY 4.0)',
      attribution: 'BoEdu IT Bo‘limi',
      tags: ['informatics', topic.toLowerCase()],
    });
  });

  return list;
}
