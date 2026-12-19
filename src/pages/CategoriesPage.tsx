import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categoriesAndCourses';

export function CategoriesPage() {
  const { language, t, navigate } = useApp();

  return (
    <div className="bg-[#F5F7FA] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0F766E] mb-2">BoEdu Directory</p>
          <h1 className="text-3xl font-bold text-[#172B4D] mb-3">{t('navCategories')}</h1>
          <p className="text-sm sm:text-base text-[#526071]">{t('popularCategoriesSub')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between hover:border-[#0D9488] transition-colors"
            >
              <div>
                <h2 className="text-lg font-semibold text-[#172B4D] mb-2">{cat.name[language]}</h2>
                <p className="text-sm text-[#526071] leading-relaxed mb-5">{cat.description[language]}</p>
              </div>
              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#526071] tabular-nums">
                <span>
                  {cat.courseCount} {t('navExplore').toLowerCase()}
                  {cat.questionCount > 0 ? ` · ${cat.questionCount} savol` : ''}
                </span>
                <button
                  onClick={() => navigate(`/explore?cat=${cat.id}`)}
                  className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:text-[#172B4D] cursor-pointer"
                >
                  {t('viewCourses')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
