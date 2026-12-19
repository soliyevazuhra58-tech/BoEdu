import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categoriesAndCourses';
import { fetchAllCourses } from '../lib/firebase/services';
import type { CourseItem, Difficulty, Language } from '../types/boedu';
import { CourseCard } from '../components/courses/CourseCard';

export function ExploreCoursesPage({ initialCategory = '', initialQuery = '' }: { initialCategory?: string; initialQuery?: string }) {
  const { language, t, navigate } = useApp();
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || 'all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [courseLang, setCourseLang] = useState<Language | 'all'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'rating'>('popular');

  useEffect(() => {
    setCategory(initialCategory || 'all');
  }, [initialCategory]);

  useEffect(() => {
    setSearch(initialQuery || '');
  }, [initialQuery]);

  useEffect(() => {
    let active = true;
    fetchAllCourses().then((list) => {
      if (active) {
        setCourses(list);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses
      .filter((c) => {
        if (category !== 'all' && c.category !== category) return false;
        if (difficulty !== 'all' && c.difficulty !== difficulty) return false;
        if (courseLang !== 'all' && c.language !== courseLang) return false;
        if (q) {
          const hay = `${c.title[language]} ${c.title.uz} ${c.title.en} ${c.shortDescription[language]} ${c.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return b.createdAtIso.localeCompare(a.createdAtIso);
        if (sortBy === 'rating') return b.rating - a.rating;
        return b.enrolledCount - a.enrolledCount;
      });
  }, [courses, category, difficulty, courseLang, search, sortBy, language]);

  const resetAll = () => {
    setSearch('');
    setCategory('all');
    setDifficulty('all');
    setCourseLang('all');
    setSortBy('popular');
  };

  return (
    <div className="bg-[#F5F7FA] min-h-[75vh] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#0F766E] mb-1.5">BoEdu Catalog · 100% {t('freeLabel')}</p>
          <h1 className="text-3xl font-bold text-[#172B4D]">{t('exploreCourses')}</h1>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full pl-9 pr-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <select
              aria-label={t('category')}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white focus:outline-none focus:border-[#0D9488]"
            >
              <option value="all">{t('category')}: {t('all')}</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name[language]}</option>
              ))}
            </select>

            <select
              aria-label={t('difficulty')}
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
              className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white focus:outline-none focus:border-[#0D9488]"
            >
              <option value="all">{t('difficulty')}: {t('all')}</option>
              <option value="beginner">{t('beginner')}</option>
              <option value="intermediate">{t('intermediate')}</option>
              <option value="advanced">{t('advanced')}</option>
            </select>

            <select
              aria-label={t('sortBy')}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'newest' | 'rating')}
              className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white focus:outline-none focus:border-[#0D9488]"
            >
              <option value="popular">{t('sortPopular')}</option>
              <option value="newest">{t('sortNewest')}</option>
              <option value="rating">{t('sortRating')}</option>
            </select>
          </div>

          <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#526071]">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="tabular-nums">{filtered.length} kurs</span>
              <span aria-hidden="true">·</span>
              <div className="flex items-center gap-1">
                {(['all', 'uz', 'en', 'ru'] as const).map((lng) => (
                  <button
                    key={lng}
                    onClick={() => setCourseLang(lng)}
                    className={`px-2 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                      courseLang === lng ? 'bg-[#172B4D] text-white' : 'hover:bg-[#F5F7FA] text-[#526071]'
                    }`}
                  >
                    {lng === 'all' ? t('all') : lng.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={resetAll}
              className="text-[#0F766E] font-medium hover:underline cursor-pointer"
            >
              {t('resetFilters')}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl h-80 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center">
            <h3 className="text-lg font-semibold text-[#172B4D] mb-2">{t('noResults')}</h3>
            <p className="text-sm text-[#526071] mb-5">{t('noResultsSub')}</p>
            <button
              onClick={resetAll}
              className="px-4 py-2 bg-[#172B4D] text-white text-sm font-medium rounded-lg cursor-pointer"
            >
              {t('resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onOpen={(slug) => navigate(`/courses/${slug}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
