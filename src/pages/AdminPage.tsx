import React, { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, FileText, Plus, ShieldAlert, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  createAdminAssignment,
  createAdminCourse,
  createAdminQuestion,
  fetchAllCourses,
  fetchAllQuestions,
  fetchAssignments,
} from '../lib/firebase/services';
import { CATEGORIES } from '../data/categoriesAndCourses';
import type { AssignmentItem, CourseItem, TestQuestion } from '../types/boedu';

export function AdminPage() {
  const { isAdmin, user, t, navigate, language } = useApp();
  const [tab, setTab] = useState<'overview' | 'courses' | 'questions' | 'assignments'>('overview');
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [msg, setMsg] = useState('');

  // Course form
  const [cTitle, setCTitle] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cCat, setCCat] = useState('mathematics');
  const [cDiff, setCDiff] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [cLang, setCLang] = useState<'uz' | 'en' | 'ru'>('uz');
  const [cHours, setCHours] = useState(6);

  // Question form
  const [qSubject, setQSubject] = useState('mathematics');
  const [qTopic, setQTopic] = useState('');
  const [qPrompt, setQPrompt] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [qExp, setQExp] = useState('');
  const [batchJson, setBatchJson] = useState('');

  // Assignment form
  const [aTitle, setATitle] = useState('');
  const [aSubject, setASubject] = useState('Matematika');
  const [aDesc, setADesc] = useState('');
  const [aDeadline, setADeadline] = useState('2027-02-15');

  const refreshAll = async () => {
    const [cs, qs, as] = await Promise.all([fetchAllCourses(), fetchAllQuestions(), fetchAssignments()]);
    setCourses(cs);
    setQuestions(qs);
    setAssignments(as);
  };

  useEffect(() => {
    if (isAdmin) refreshAll();
  }, [isAdmin]);

  if (!user || !isAdmin) {
    return (
      <div className="min-h-[75vh] bg-[#F5F7FA] flex items-center justify-center p-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 max-w-md text-center">
          <ShieldAlert className="w-10 h-10 text-amber-600 mx-auto mb-3" />
          <h1 className="text-xl font-bold text-[#172B4D] mb-2">Ruxsat cheklangan</h1>
          <p className="text-sm text-[#526071] mb-6">
            Admin panel faqat vakolatli administratorlar uchun ochiq.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2.5 bg-[#172B4D] text-white text-sm font-medium rounded-lg cursor-pointer"
          >
            {t('navDashboard')}
          </button>
        </div>
      </div>
    );
  }

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim() || !cDesc.trim()) return;
    await createAdminCourse({
      title: cTitle,
      description: cDesc,
      category: cCat,
      difficulty: cDiff,
      language: cLang,
      durationHours: cHours,
      lessonCount: 1,
      author: 'BoEdu Admin',
    });
    setCTitle('');
    setCDesc('');
    setMsg('Yangi bepul kurs Firestore bazasiga qo‘shildi.');
    refreshAll();
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !qOptA.trim() || !qOptB.trim()) return;
    const opts = [qOptA, qOptB, qOptC, qOptD].map((x) => x.trim()).filter(Boolean);
    const safeCorrect = Math.max(0, Math.min(opts.length - 1, qCorrect));
    await createAdminQuestion({
      subject: qSubject,
      topic: qTopic || 'Umumiy',
      difficulty: 'medium',
      language: 'uz',
      prompt: qPrompt,
      options: opts,
      correctIndex: safeCorrect,
      explanation: qExp || 'Administrator tomonidan tasdiqlangan javob.',
      source: 'BoEdu Admin Import',
    });
    setQPrompt('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQExp('');
    setMsg('Savol Test bankiga qo‘shildi.');
    refreshAll();
  };

  const handleBatchImport = async () => {
    try {
      const parsed = JSON.parse(batchJson);
      if (!Array.isArray(parsed)) throw new Error('JSON massiv bo‘lishi kerak.');
      let imported = 0;
      for (const item of parsed.slice(0, 20)) {
        if (item.prompt && Array.isArray(item.options) && item.options.length >= 2) {
          const cleanOpts = item.options.map(String).filter((x: string) => x.trim().length > 0);
          if (cleanOpts.length < 2) continue;
          const safeIdx = Math.max(0, Math.min(cleanOpts.length - 1, Number(item.correctIndex) || 0));
          await createAdminQuestion({
            subject: item.subject || 'mathematics',
            topic: item.topic || 'Umumiy',
            difficulty: item.difficulty || 'medium',
            language: item.language || 'uz',
            prompt: String(item.prompt),
            options: cleanOpts,
            correctIndex: safeIdx,
            explanation: String(item.explanation || 'Import qilingan izoh'),
            source: String(item.source || 'BoEdu Batch Import'),
          });
          imported++;
        }
      }
      setBatchJson('');
      setMsg(`${imported} ta savol muvaffaqiyatli import qilindi.`);
      refreshAll();
    } catch (err) {
      setMsg(`Import xatosi: ${err instanceof Error ? err.message : 'Noto‘g‘ri JSON'}`);
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aTitle.trim() || !aDesc.trim()) return;
    await createAdminAssignment({ title: aTitle, subject: aSubject, description: aDesc, deadline: aDeadline });
    setATitle('');
    setADesc('');
    setMsg('Topshiriq yaratildi.');
    refreshAll();
  };

  return (
    <div className="bg-[#F5F7FA] min-h-[82vh] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0F766E] mb-1">Administrator Workspace</p>
            <h1 className="text-3xl font-bold text-[#172B4D]">{t('adminPanel')}</h1>
          </div>
          <div className="flex gap-1.5 bg-white border border-[#E2E8F0] rounded-xl p-1 overflow-x-auto no-scrollbar max-w-full">
            {(['overview', 'courses', 'questions', 'assignments'] as const).map((id) => (
              <button
                key={id}
                onClick={() => { setTab(id); setMsg(''); }}
                className={`px-3.5 min-h-[38px] text-xs font-semibold rounded-lg capitalize whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tab === id ? 'bg-[#172B4D] text-white' : 'text-[#526071] hover:bg-[#F5F7FA]'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {msg && (
          <div className="mb-6 p-3.5 bg-[#F0FDFA] border border-[#99F6E4] rounded-xl text-sm text-[#0F766E] font-medium">
            {msg}
          </div>
        )}

        {tab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 tabular-nums">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
              <BookOpen className="w-5 h-5 text-[#0F766E] mb-3" />
              <p className="text-3xl font-bold text-[#172B4D]">{courses.length}</p>
              <p className="text-sm text-[#526071] mt-1">Bepul kurslar (jami)</p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
              <ClipboardCheck className="w-5 h-5 text-[#0F766E] mb-3" />
              <p className="text-3xl font-bold text-[#172B4D]">{questions.length}</p>
              <p className="text-sm text-[#526071] mt-1">Test bank savollari</p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
              <FileText className="w-5 h-5 text-[#0F766E] mb-3" />
              <p className="text-3xl font-bold text-[#172B4D]">{assignments.length}</p>
              <p className="text-sm text-[#526071] mt-1">Faol topshiriqlar</p>
            </div>
          </div>
        )}

        {tab === 'courses' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateCourse} className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4 h-fit">
              <h2 className="text-base font-bold text-[#172B4D] flex items-center gap-2">
                <Plus className="w-4 h-4" /> Yangi bepul kurs
              </h2>
              <input value={cTitle} onChange={(e) => setCTitle(e.target.value)} required placeholder="Kurs nomi" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <textarea value={cDesc} onChange={(e) => setCDesc(e.target.value)} required rows={4} placeholder="Kurs tavsifi va dars mazmuni" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <div className="grid grid-cols-2 gap-3">
                <select value={cCat} onChange={(e) => setCCat(e.target.value)} className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white">
                  {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name[language]}</option>)}
                </select>
                <select value={cDiff} onChange={(e) => setCDiff(e.target.value as any)} className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white">
                  <option value="beginner">{t('beginner')}</option>
                  <option value="intermediate">{t('intermediate')}</option>
                  <option value="advanced">{t('advanced')}</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={cLang} onChange={(e) => setCLang(e.target.value as any)} className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white">
                  <option value="uz">O‘zbek</option>
                  <option value="en">English</option>
                  <option value="ru">Русский</option>
                </select>
                <input type="number" min={1} max={100} value={cHours} onChange={(e) => setCHours(Number(e.target.value))} className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer">
                Kursni nashr etish
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="p-4 border-b border-[#E2E8F0] font-bold text-sm text-[#172B4D]">Barcha kurslar ({courses.length})</div>
              <div className="divide-y divide-[#E2E8F0]">
                {courses.map((c) => (
                  <div key={c.id} className="p-4 flex items-center justify-between gap-4 text-sm">
                    <div className="min-w-0">
                      <p className="font-semibold text-[#172B4D] truncate">{c.title[language]}</p>
                      <p className="text-xs text-[#64748B]">{c.category} · {c.difficulty} · {c.isCustom ? 'Firestore' : 'Core'}</p>
                    </div>
                    <button onClick={() => navigate(`/courses/${c.slug}`)} className="text-xs font-semibold text-[#0F766E] whitespace-nowrap cursor-pointer">
                      Ko‘rish
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'questions' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form onSubmit={handleCreateQuestion} className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <h2 className="text-base font-bold text-[#172B4D]">Bitta savol qo‘shish</h2>
              <div className="grid grid-cols-2 gap-3">
                <select value={qSubject} onChange={(e) => setQSubject(e.target.value)} className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white">
                  <option value="mathematics">Matematika</option>
                  <option value="english">Ingliz tili</option>
                  <option value="physics">Fizika</option>
                  <option value="chemistry">Kimyo</option>
                  <option value="biology">Biologiya</option>
                  <option value="history">Tarix</option>
                  <option value="informatics">Informatika</option>
                  <option value="uzbek_literature">Ona tili</option>
                </select>
                <input value={qTopic} onChange={(e) => setQTopic(e.target.value)} placeholder="Mavzu" className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              </div>
              <textarea value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} required rows={2} placeholder="Savol matni ($LaTeX$ qo‘llab-quvvatlanadi)" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <div className="grid grid-cols-2 gap-2">
                <input value={qOptA} onChange={(e) => setQOptA(e.target.value)} required placeholder="Variant A" className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
                <input value={qOptB} onChange={(e) => setQOptB(e.target.value)} required placeholder="Variant B" className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
                <input value={qOptC} onChange={(e) => setQOptC(e.target.value)} placeholder="Variant C" className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
                <input value={qOptD} onChange={(e) => setQOptD(e.target.value)} placeholder="Variant D" className="px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              </div>
              <select value={qCorrect} onChange={(e) => setQCorrect(Number(e.target.value))} className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white">
                <option value={0}>To‘g‘ri javob: A</option>
                <option value={1}>To‘g‘ri javob: B</option>
                <option value={2}>To‘g‘ri javob: C</option>
                <option value={3}>To‘g‘ri javob: D</option>
              </select>
              <textarea value={qExp} onChange={(e) => setQExp(e.target.value)} rows={2} placeholder="Batafsil yechim / izoh" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <button type="submit" className="w-full py-2.5 bg-[#172B4D] text-white text-sm font-semibold rounded-lg cursor-pointer">
                Savolni saqlash
              </button>
            </form>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <h2 className="text-base font-bold text-[#172B4D] flex items-center gap-2">
                <Upload className="w-4 h-4" /> JSON Batch Import (maks. 20 ta)
              </h2>
              <textarea
                value={batchJson}
                onChange={(e) => setBatchJson(e.target.value)}
                rows={10}
                placeholder='[{"subject":"mathematics","topic":"Algebra","prompt":"2+2=?","options":["3","4","5","6"],"correctIndex":1,"explanation":"2+2=4"}]'
                className="w-full p-3 font-mono text-xs border border-[#CBD5E1] rounded-lg"
              />
              <button onClick={handleBatchImport} className="w-full py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer">
                Savollarni import qilish
              </button>
            </div>
          </div>
        )}

        {tab === 'assignments' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateAssignment} className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4 h-fit">
              <h2 className="text-base font-bold text-[#172B4D]">Yangi topshiriq yaratish</h2>
              <input value={aTitle} onChange={(e) => setATitle(e.target.value)} required placeholder="Topshiriq nomi" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <input value={aSubject} onChange={(e) => setASubject(e.target.value)} required placeholder="Fan" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <textarea value={aDesc} onChange={(e) => setADesc(e.target.value)} required rows={4} placeholder="Topshiriq sharti" className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <input type="date" value={aDeadline} onChange={(e) => setADeadline(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg" />
              <button type="submit" className="w-full py-2.5 bg-[#0F766E] text-white text-sm font-semibold rounded-lg cursor-pointer">
                Topshiriqni qo‘shish
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
              {assignments.map((a) => (
                <div key={a.id} className="p-5">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">{a.subject} · Muddat: {a.deadline}</p>
                  <p className="text-sm font-bold text-[#172B4D] mb-1">{a.title}</p>
                  <p className="text-xs text-[#526071]">{a.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
