import React, { useEffect, useRef, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useApp } from '../../context/AppContext';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { language } = useApp();
  const wasOffline = useRef(false);
  const [showBackOnline, setShowBackOnline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      wasOffline.current = true;
      setShowBackOnline(false);
    } else if (wasOffline.current) {
      wasOffline.current = false;
      setShowBackOnline(true);
      const t = window.setTimeout(() => setShowBackOnline(false), 3200);
      return () => window.clearTimeout(t);
    }
  }, [isOnline]);

  if (isOnline && !showBackOnline) return null;

  const text = isOnline
    ? language === 'ru'
      ? 'Интернет восстановлен — синхронизация'
      : language === 'en'
      ? 'Back online — syncing progress'
      : 'Internet qaytdi — ma’lumotlar sinxronlanmoqda'
    : language === 'ru'
    ? 'Офлайн-режим: уроки и тесты доступны без интернета'
    : language === 'en'
    ? 'Offline mode: cached lessons & quizzes work seamlessly'
    : 'Oflayn rejim: darslar va testlar internetsiz ishlaydi';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-4 right-4 sm:right-auto z-50 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow-lg border boedu-page-enter ${
        isOnline
          ? 'bg-[#0F766E] text-white border-[#14B8A6]/40'
          : 'bg-[#172B4D] text-white border-white/15'
      }`}
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {isOnline ? (
        <Wifi className="w-4 h-4 shrink-0 text-teal-200" />
      ) : (
        <WifiOff className="w-4 h-4 shrink-0 text-amber-300" />
      )}
      <span>{text}</span>
    </div>
  );
}
