import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Calendar as CalendarIcon,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Compass,
  FileText,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  StickyNote,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BoEduLogo } from '../ui/BoEduLogo';
import { PWAInstallButton } from '../ui/PWAInstallButton';
import { PublicFooter } from './PublicFooter';
import type { Language } from '../../types/boedu';

export type KabinetActiveKey =
  | 'overview'
  | 'my-learning'
  | 'lessons'
  | 'my-tests'
  | 'explore'
  | 'test-bank'
  | 'exams'
  | 'assignments'
  | 'certificates'
  | 'achievements'
  | 'bookmarks'
  | 'notes'
  | 'calendar'
  | 'community'
  | 'settings'
  | 'admin';

export function DashboardShell({
  activeKey,
  children,
  flushContent = false,
}: {
  activeKey: KabinetActiveKey;
  children: React.ReactNode;
  flushContent?: boolean;
}) {
  const { user, profile, isAdmin, language, setLanguage, t, navigate, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: Array<{
    id: KabinetActiveKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    route: string;
  }> = [
    { id: 'overview', label: t('overview'), icon: LayoutDashboard, route: '/dashboard' },
    { id: 'my-learning', label: t('myLearning'), icon: BookOpen, route: '/dashboard/my-learning' },
    { id: 'lessons', label: t('lessonsNav'), icon: Layers, route: '/lessons' },
    { id: 'my-tests', label: t('myTests'), icon: ClipboardCheck, route: '/dashboard/my-tests' },
    { id: 'test-bank', label: t('testBank'), icon: ClipboardList, route: '/test-bank' },
    { id: 'exams', label: t('exams'), icon: CheckCircle2, route: '/exams' },
    { id: 'explore', label: t('exploreCourses'), icon: Compass, route: '/explore' },
    { id: 'assignments', label: t('assignments'), icon: FileText, route: '/dashboard/assignments' },
    { id: 'certificates', label: t('certificates'), icon: Award, route: '/certificates' },
    { id: 'achievements', label: t('achievements'), icon: Trophy, route: '/dashboard/achievements' },
    { id: 'bookmarks', label: t('bookmarks'), icon: Bookmark, route: '/dashboard/bookmarks' },
    { id: 'notes', label: t('notes'), icon: StickyNote, route: '/dashboard/notes' },
    { id: 'calendar', label: t('calendar'), icon: CalendarIcon, route: '/dashboard/calendar' },
    { id: 'community', label: t('community'), icon: MessageSquare, route: '/community' },
    { id: 'settings', label: t('settings'), icon: Settings, route: '/dashboard/settings' },
  ];

  // Primary horizontal quick tabs visible right at the top of every Kabinet view
  const quickTabs: Array<{
    id: KabinetActiveKey;
    label: string;
    route: string;
  }> = [
    { id: 'overview', label: t('overview'), route: '/dashboard' },
    { id: 'my-learning', label: t('myLearning'), route: '/dashboard/my-learning' },
    { id: 'lessons', label: t('lessonsNav'), route: '/lessons' },
    { id: 'my-tests', label: t('myTests'), route: '/dashboard/my-tests' },
    { id: 'test-bank', label: t('testBank'), route: '/test-bank' },
    { id: 'exams', label: t('exams'), route: '/exams' },
    { id: 'explore', label: t('exploreCourses'), route: '/explore' },
    { id: 'certificates', label: t('certificates'), route: '/certificates' },
  ];

  const levelNum = Math.max(1, Math.floor((profile?.xp || 0) / 200) + 1);

  return (
    <div className="min-h-[100dvh] bg-[#F5F7FA] flex overflow-x-clip">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-[#E2E8F0] shrink-0 sticky top-0 h-[100dvh] z-30">
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#E2E8F0]">
          <button onClick={() => navigate('/')} className="cursor-pointer" aria-label="BoEdu Home">
            <BoEduLogo variant="light" size="sm" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5" aria-label="Kabinet navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeKey === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.route)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#172B4D] text-white'
                    : 'text-[#526071] hover:bg-[#F5F7FA] hover:text-[#172B4D]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
          {isAdmin && (
            <button
              onClick={() => navigate('/admin')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer mt-2 border-t border-[#E2E8F0] pt-3 ${
                activeKey === 'admin'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#0F766E] hover:bg-[#F0FDFA]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t('adminPanel')}</span>
            </button>
          )}
        </nav>

        <div className="p-3 border-t border-[#E2E8F0]">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[#526071] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Slide-in Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="boedu-drawer-left w-[82vw] max-w-[17rem] bg-white h-full border-r border-[#E2E8F0] flex flex-col shadow-xl">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E2E8F0]">
              <button
                onClick={() => {
                  setSidebarOpen(false);
                  navigate('/');
                }}
                className="cursor-pointer"
              >
                <BoEduLogo variant="light" size="sm" />
              </button>
              <button
                onClick={() => setSidebarOpen(false)}
                aria-label="Close menu"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg hover:bg-[#F5F7FA] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeKey === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSidebarOpen(false);
                      navigate(item.route);
                    }}
                    className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active ? 'bg-[#172B4D] text-white' : 'text-[#526071] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
              {isAdmin && (
                <button
                  onClick={() => {
                    setSidebarOpen(false);
                    navigate('/admin');
                  }}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                    activeKey === 'admin'
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#0F766E] hover:bg-[#F0FDFA]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t('adminPanel')}</span>
                </button>
              )}
            </nav>
            <div className="p-3 border-t border-[#E2E8F0] space-y-2">
              <div className="flex justify-start">
                <PWAInstallButton />
              </div>
              <select
                aria-label={t('language')}
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-full min-h-[40px] px-3 text-sm font-medium text-[#1E293B] bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg"
              >
                <option value="uz">O‘zbekcha</option>
                <option value="en">English</option>
                <option value="ru">Русский</option>
              </select>
              <button
                onClick={logout}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t('logout')}</span>
              </button>
            </div>
          </div>
          <div className="boedu-backdrop-enter flex-1 bg-black/40" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="h-14 lg:h-16 bg-white/95 backdrop-blur border-b border-[#E2E8F0] px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-40">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg hover:bg-[#F5F7FA] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5 text-[#172B4D]" />
            </button>
            <p className="text-sm font-semibold text-[#172B4D] truncate">
              {user
                ? `${t('welcomeBack')}, ${profile?.fullName || user.displayName || 'O‘quvchi'}`
                : t('navDashboard')}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 text-xs text-[#526071] tabular-nums shrink-0">
            <div className="hidden sm:block">
              <PWAInstallButton compact />
            </div>
            <select
              aria-label={t('language')}
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="hidden sm:block text-xs font-medium text-[#526071] bg-transparent border border-[#E2E8F0] rounded-lg px-2 py-1 focus-visible:outline-2 focus-visible:outline-[#0D9488] cursor-pointer"
            >
              <option value="uz">UZ</option>
              <option value="en">EN</option>
              <option value="ru">RU</option>
            </select>
            <span className="font-mono font-semibold text-[#0F766E]">LVL {levelNum}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-[#172B4D]">{profile?.xp || 0} XP</span>
          </div>
        </header>

        {/* Horizontal Quick Tabs Bar inside Kabinet */}
        <div className="bg-white border-b border-[#E2E8F0] px-3 sm:px-6 lg:px-8 no-print">
          <nav
            aria-label="Kabinet quick tabs"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar -mb-px max-w-6xl mx-auto"
          >
            {quickTabs.map((tab) => {
              const active = activeKey === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.route)}
                  className={`px-3 sm:px-3.5 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0D9488] text-[#172B4D] font-semibold'
                      : 'border-transparent text-[#526071] hover:text-[#172B4D] hover:border-[#CBD5E1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Page Content */}
        <div className={`flex-1 min-w-0 ${flushContent ? '' : 'w-full'}`}>
          {children}
        </div>

        {/* Footer with full links & tabs inside Kabinet */}
        <PublicFooter inDashboard />

        {/* Mobile Bottom Thumb Navigation */}
        <nav
          aria-label="Mobile dashboard navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-[#E2E8F0] px-1 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom,0px))] no-print"
        >
          <div className="grid grid-cols-5 items-center">
            {[
              { id: 'overview' as KabinetActiveKey, label: t('overview'), icon: LayoutDashboard, route: '/dashboard' },
              { id: 'lessons' as KabinetActiveKey, label: t('lessonsNav'), icon: Layers, route: '/lessons' },
              { id: 'my-tests' as KabinetActiveKey, label: t('myTests'), icon: ClipboardCheck, route: '/dashboard/my-tests' },
              { id: 'test-bank' as KabinetActiveKey, label: t('testBank'), icon: ClipboardList, route: '/test-bank' },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeKey === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.route)}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] px-1 rounded-lg transition-colors cursor-pointer ${
                    active ? 'text-[#0F766E]' : 'text-[#64748B]'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span className="text-[10px] font-medium leading-tight truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })}
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] px-1 rounded-lg text-[#64748B] transition-colors cursor-pointer"
            >
              <Menu className="w-[18px] h-[18px] shrink-0" />
              <span className="text-[10px] font-medium leading-tight truncate max-w-full">
                {language === 'ru' ? 'Меню' : language === 'en' ? 'Menu' : 'Menyu'}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
