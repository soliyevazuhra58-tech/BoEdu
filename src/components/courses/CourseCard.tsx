import React, { useState } from 'react';
import { BookOpen, Clock, Layers, Star } from 'lucide-react';
import type { CourseItem } from '../../types/boedu';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/categoriesAndCourses';

interface CourseCardProps {
  course: CourseItem;
  onOpen: (slug: string) => void;
  progressPercent?: number;
}

export function CourseCard({ course, onOpen, progressPercent }: CourseCardProps) {
  const { language, t } = useApp();
  const [imgFailed, setImgFailed] = useState(false);

  const cat = CATEGORIES.find((c) => c.id === course.category);
  const categoryName = cat ? cat.name[language] : course.category;
  const difficultyLabel = t(course.difficulty);

  const toneBg =
    course.thumbnailTone === 'emerald'
      ? 'bg-[#0F766E]'
      : course.thumbnailTone === 'teal'
      ? 'bg-[#115E59]'
      : course.thumbnailTone === 'slate'
      ? 'bg-[#334155]'
      : 'bg-[#172B4D]';

  return (
    <article
      onClick={() => onOpen(course.slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(course.slug);
        }
      }}
      tabIndex={0}
      role="button"
      className="group boedu-card-interactive flex flex-col bg-white border border-[#E2E8F0] rounded-xl overflow-hidden text-left hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] cursor-pointer"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FA]">
        {course.thumbnailUrl && !imgFailed ? (
          <img
            src={course.thumbnailUrl}
            alt={course.title[language]}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className={`w-full h-full ${toneBg} flex flex-col items-center justify-center p-6 text-white`}>
            <BookOpen className="w-8 h-8 mb-2 opacity-80" />
            <span className="text-xs font-medium tracking-wide opacity-90 text-center">
              {categoryName}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#0F766E] mb-2">
          <span>{categoryName}</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span className="text-[#526071]">{difficultyLabel}</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span className="text-[#172B4D]">{t('freeLabel')}</span>
        </div>

        <h3 className="text-base font-semibold text-[#172B4D] leading-snug mb-2 group-hover:text-[#0F766E] transition-colors line-clamp-2">
          {course.title[language]}
        </h3>

        <p className="text-sm text-[#526071] leading-relaxed mb-4 line-clamp-2 flex-1">
          {course.shortDescription[language]}
        </p>

        {typeof progressPercent === 'number' && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-[#526071] mb-1.5">
              <span>{t('overallProgress')}</span>
              <span className="font-mono font-medium text-[#172B4D] tabular-nums">{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#EDF1F6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0D9488] rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
              />
            </div>
          </div>
        )}

        <div className="pt-3.5 border-t border-[#E2E8F0] flex items-center justify-between gap-3 text-xs text-[#526071] tabular-nums">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Layers className="w-3.5 h-3.5 text-[#64748B]" />
              {course.lessonCount} {t('lessons')}
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#64748B]" />
              {course.durationHours} {t('hours')}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-medium text-[#172B4D] shrink-0">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            {course.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}
