import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BoEduLogo } from '../ui/BoEduLogo';
import { PWAInstallButton } from '../ui/PWAInstallButton';
import type { Language } from '../../types/boedu';

export function PublicHeader() {
  const { language, setLanguage, t, route, navigate, user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/explore', label: t('navExplore') },
    { path: '/lessons', label: t('lessonsNav') },
    { path: '/categories', label: t('navCategories') },
    { path: '/test-bank', label: t('navTestBank') },
    { path: '/exams', label: t('navExams') },
    { path: '/verify-certificate', label: t('navVerify') },
  ];

  const handleGo = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          onClick={() => handleGo('/')}
          className="focus-visible:outline-2 focus-visible:outline-[#0D9488] rounded-md cursor-pointer"
          aria-label="BoEdu Home"
        >
          <BoEduLogo variant="light" size="md" />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#526071]">
          {navItems.map((item) => {
            const active = route === item.path || (item.path !== '/' && route.startsWith(item.path));
            return (
              <button
                key={item.path}
                onClick={() => handleGo(item.path)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 cursor-pointer ${
                  active
                    ? 'text-[#172B4D] border-[#0D9488]'
                    : 'border-transparent hover:text-[#172B4D] hover:border-[#CBD5E1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switch + Single primary action */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <PWAInstallButton compact />
          <select
            aria-label={t('language')}
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="text-xs font-medium text-[#526071] bg-transparent border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 focus-visible:outline-2 focus-visible:outline-[#0D9488] cursor-pointer"
          >
            <option value="uz">O‘zbek</option>
            <option value="en">English</option>
            <option value="ru">Русский</option>
          </select>

          {user ? (
            <button
              onClick={() => handleGo('/dashboard')}
              className="px-4 py-2 bg-[#172B4D] text-white text-sm font-medium rounded-lg hover:bg-[#1E3A68] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('navDashboard')}
            </button>
          ) : (
            <button
              onClick={() => handleGo('/login')}
              className="px-4 py-2 bg-[#172B4D] text-white text-sm font-medium rounded-lg hover:bg-[#1E3A68] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('login')}
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#172B4D] hover:bg-[#F5F7FA] active:scale-95 transition-all cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden boedu-dropdown-enter border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleGo(item.path)}
                className={`text-left px-3.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  route.startsWith(item.path)
                    ? 'bg-[#F0FDFA] text-[#0F766E]'
                    : 'text-[#1E293B] hover:bg-[#F5F7FA]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleGo('/about')}
              className="text-left px-3.5 min-h-[44px] rounded-lg text-sm font-medium text-[#1E293B] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              {t('navAbout')}
            </button>
          </div>
          <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
            <PWAInstallButton />
            <select
              aria-label={t('language')}
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="text-sm font-medium text-[#1E293B] border border-[#E2E8F0] rounded-lg px-3 min-h-[44px] bg-white"
            >
              <option value="uz">O‘zbekcha</option>
              <option value="en">English</option>
              <option value="ru">Русский</option>
            </select>
            <button
              onClick={() => handleGo(user ? '/dashboard' : '/login')}
              className="flex-1 min-w-[140px] px-4 min-h-[44px] bg-[#172B4D] text-white text-sm font-medium rounded-lg text-center active:scale-[0.98] transition-transform cursor-pointer"
            >
              {user ? t('navDashboard') : t('login')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
