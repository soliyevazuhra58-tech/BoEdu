import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { PageTransition } from './components/ui/Motion';
import { OfflineIndicator } from './components/ui/OfflineIndicator';
import { PublicHeader } from './components/layout/PublicHeader';
import { PublicFooter } from './components/layout/PublicFooter';
import { DashboardShell, type KabinetActiveKey } from './components/layout/DashboardShell';
import { HomePage } from './pages/HomePage';
import { ExploreCoursesPage } from './pages/ExploreCoursesPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { AboutPage } from './pages/AboutPage';
import { AuthPage, OnboardingPage } from './pages/AuthPages';
import { VerifyCertificatePage } from './pages/VerifyCertificatePage';
import { ClassroomPage } from './pages/ClassroomPage';
import { TestBankPage } from './pages/TestBankPage';
import { ExamsPage } from './pages/ExamsPage';
import { DashboardPage, type DashboardSection } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { LessonsPage } from './pages/LessonsPage';

function RouterView() {
  const { route, authReady, user } = useApp();

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center">
        <div className="text-sm font-medium text-[#526071]">BoEdu...</div>
      </div>
    );
  }

  const [rawPath, queryString] = route.split('?');
  const path = rawPath || '/';
  const params = new URLSearchParams(queryString || '');

  // Full-screen Classroom route
  if (path.startsWith('/classroom/')) {
    const parts = path.split('/').filter(Boolean);
    const courseId = parts[1] || '';
    const lessonId = parts[2] || '';
    return (
      <PageTransition routeKey={path}>
        <ClassroomPage courseId={courseId} lessonId={lessonId} />
      </PageTransition>
    );
  }

  // Student Dashboard Sidebar Shell routes
  if (
    path === '/dashboard' ||
    path.startsWith('/dashboard/') ||
    path === '/certificates' ||
    path === '/community'
  ) {
    const sub = path.replace(/^\/dashboard\/?/, '');
    if (path === '/dashboard/test-bank') {
      return (
        <DashboardShell activeKey="test-bank" flushContent>
          <PageTransition routeKey={route}>
            <TestBankPage
              initialSubject={params.get('subject') || ''}
              initialMode={params.get('mode') || ''}
            />
          </PageTransition>
        </DashboardShell>
      );
    }
    if (path === '/dashboard/exams') {
      return (
        <DashboardShell activeKey="exams" flushContent>
          <PageTransition routeKey={route}>
            <ExamsPage />
          </PageTransition>
        </DashboardShell>
      );
    }
    if (path === '/dashboard/explore') {
      return (
        <DashboardShell activeKey="explore" flushContent>
          <PageTransition routeKey={route}>
            <ExploreCoursesPage
              initialCategory={params.get('cat') || ''}
              initialQuery={params.get('q') || ''}
            />
          </PageTransition>
        </DashboardShell>
      );
    }
    if (path === '/dashboard/lessons') {
      return (
        <DashboardShell activeKey="lessons" flushContent>
          <PageTransition routeKey={route}>
            <LessonsPage initialCourseId={params.get('course') || ''} />
          </PageTransition>
        </DashboardShell>
      );
    }

    let sec: DashboardSection = 'overview';
    if (path === '/certificates' || sub === 'certificates') sec = 'certificates';
    else if (path === '/community' || sub === 'community') sec = 'community';
    else {
      const allowed: DashboardSection[] = [
        'overview',
        'my-learning',
        'my-tests',
        'assignments',
        'certificates',
        'achievements',
        'bookmarks',
        'notes',
        'calendar',
        'community',
        'settings',
      ];
      if (allowed.includes(sub as DashboardSection)) sec = sub as DashboardSection;
    }
    return <DashboardPage section={sec} />;
  }

  // Signed-in users keep the Kabinet sidebar + quick tabs inside Lessons, Test Bank, Exams, Explore, and Admin
  if (
    user &&
    (path === '/lessons' ||
      path === '/test-bank' ||
      path === '/exams' ||
      path === '/explore' ||
      path === '/admin')
  ) {
    let key: KabinetActiveKey = 'test-bank';
    let inner: React.ReactNode = null;
    if (path === '/lessons') {
      key = 'lessons';
      inner = <LessonsPage initialCourseId={params.get('course') || ''} />;
    } else if (path === '/test-bank') {
      key = 'test-bank';
      inner = (
        <TestBankPage
          initialSubject={params.get('subject') || ''}
          initialMode={params.get('mode') || ''}
        />
      );
    } else if (path === '/exams') {
      key = 'exams';
      inner = <ExamsPage />;
    } else if (path === '/explore') {
      key = 'explore';
      inner = (
        <ExploreCoursesPage
          initialCategory={params.get('cat') || ''}
          initialQuery={params.get('q') || ''}
        />
      );
    } else if (path === '/admin') {
      key = 'admin';
      inner = <AdminPage />;
    }
    return (
      <DashboardShell activeKey={key} flushContent>
        <PageTransition routeKey={route}>{inner}</PageTransition>
      </DashboardShell>
    );
  }

  // Standard Public + Tool Layout
  let content: React.ReactNode = <HomePage />;
  if (path === '/') {
    content = <HomePage />;
  } else if (path === '/explore') {
    content = (
      <ExploreCoursesPage
        initialCategory={params.get('cat') || ''}
        initialQuery={params.get('q') || ''}
      />
    );
  } else if (path === '/lessons') {
    content = <LessonsPage initialCourseId={params.get('course') || ''} />;
  } else if (path === '/categories') {
    content = <CategoriesPage />;
  } else if (path.startsWith('/courses/')) {
    const slug = path.replace('/courses/', '').split('/')[0];
    content = <CourseDetailPage slug={slug} />;
  } else if (path === '/about') {
    content = <AboutPage />;
  } else if (path === '/login') {
    content = <AuthPage mode="login" />;
  } else if (path === '/register') {
    content = <AuthPage mode="register" />;
  } else if (path === '/forgot-password') {
    content = <AuthPage mode="forgot" />;
  } else if (path === '/onboarding') {
    content = <OnboardingPage />;
  } else if (path === '/verify-certificate' || path.startsWith('/verify-certificate/')) {
    const certId = path.replace(/^\/verify-certificate\/?/, '').split('/')[0] || '';
    content = <VerifyCertificatePage initialId={certId} />;
  } else if (path === '/test-bank') {
    content = (
      <TestBankPage
        initialSubject={params.get('subject') || ''}
        initialMode={params.get('mode') || ''}
      />
    );
  } else if (path === '/exams') {
    content = <ExamsPage />;
  } else if (path === '/admin') {
    content = <AdminPage />;
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white overflow-x-clip">
      <PublicHeader />
      <main className="flex-1 min-w-0">
        <PageTransition routeKey={route}>{content}</PageTransition>
      </main>
      <PublicFooter />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <RouterView />
        <OfflineIndicator />
      </AppProvider>
    </ErrorBoundary>
  );
}
