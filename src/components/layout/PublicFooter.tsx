import React from 'react';
import { useApp } from '../../context/AppContext';
import { BoEduLogo } from '../ui/BoEduLogo';

export function PublicFooter({ inDashboard = false }: { inDashboard?: boolean }) {
  const { t, navigate, user, logout } = useApp();

  return (
    <footer
      className={`bg-[#172B4D] text-slate-300 border-t border-[#1E3A68] no-print ${
        inDashboard ? 'pb-20 lg:pb-0' : ''
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          inDashboard ? 'py-10' : 'py-14'
        }`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <button onClick={() => navigate('/')} className="cursor-pointer mb-4 block">
              <BoEduLogo variant="dark" size="md" />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed mb-3">
              {t('footerDesc')}
            </p>
            <p className="text-xs text-slate-400">
              Learn. Practice. Achieve. · Toshkent, O‘zbekiston
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3.5">{t('footerLinks')}</h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  onClick={() => navigate('/explore')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navExplore')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/lessons')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('lessonsNav')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/categories')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navCategories')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/test-bank')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navTestBank')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/exams')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navExams')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3.5">{t('footerResources')}</h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  onClick={() => navigate('/verify-certificate')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navVerify')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navDashboard')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/certificates')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('certificates')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/community')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('community')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3.5">{t('footerLegal')}</h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navAbout')}
                </button>
              </li>
              {user ? (
                <>
                  <li>
                    <button
                      onClick={() => navigate('/dashboard/my-learning')}
                      className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t('myLearning')}
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigate('/dashboard/my-tests')}
                      className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t('myTests')}
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigate('/dashboard/settings')}
                      className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t('settings')}
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={logout}
                      className="py-1 text-red-300 hover:text-red-200 transition-colors cursor-pointer text-left"
                    >
                      {t('logout')}
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <button
                      onClick={() => navigate('/login')}
                      className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t('login')}
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigate('/register')}
                      className="py-1 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {t('register')}
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} BoEdu. {t('allRights')}</p>
          <p>O‘zbekiston · O‘zbek · English · Русский</p>
        </div>
      </div>
    </footer>
  );
}
