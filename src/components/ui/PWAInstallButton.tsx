import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { useApp } from '../../context/AppContext';

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { language } = useApp();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  const copy = {
    uz: {
      install: compact ? 'Ilova' : 'Ilovani o‘rnatish',
      iosTitle: 'iPhone / iPad ga o‘rnatish',
      iosStep1: 'Safari pastki panelidagi Ulashish (Share) tugmasini bosing.',
      iosStep2: 'Pastga aylantirib “Asosiy ekranga qo‘shish” (Add to Home Screen) bandini tanlang.',
      iosHint: 'O‘rnatilgach, BoEdu internetsiz (oflayn) ham tez va qulay ishlaydi.',
      close: 'Yopish',
    },
    en: {
      install: compact ? 'Install' : 'Install App',
      iosTitle: 'Install on iPhone / iPad',
      iosStep1: 'Tap the Share button in the Safari toolbar.',
      iosStep2: 'Scroll down and tap “Add to Home Screen”.',
      iosHint: 'Once installed, BoEdu opens fast and works offline.',
      close: 'Close',
    },
    ru: {
      install: compact ? 'Установить' : 'Установить приложение',
      iosTitle: 'Установка на iPhone / iPad',
      iosStep1: 'Нажмите кнопку «Поделиться» (Share) на панели Safari.',
      iosStep2: 'Выберите «На экран «Домой»» (Add to Home Screen).',
      iosHint: 'После установки BoEdu работает быстро и даже без интернета.',
      close: 'Закрыть',
    },
  }[language];

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-[#0F766E]/30 bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{copy.install}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-[#CBD5E1] bg-white text-[#172B4D] hover:bg-[#F5F7FA] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <Share className="w-3.5 h-3.5 shrink-0" />
          <span>{copy.install}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 boedu-backdrop-enter">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-[#E2E8F0] boedu-page-enter">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-base font-bold text-[#172B4D]">{copy.iosTitle}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={copy.close}
                  className="p-1 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-sm text-[#334155] list-decimal pl-5 mb-4">
                <li>{copy.iosStep1}</li>
                <li>{copy.iosStep2}</li>
              </ol>
              <p className="text-xs text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-3 mb-4">
                {copy.iosHint}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[42px] rounded-xl bg-[#172B4D] text-white text-sm font-semibold hover:bg-[#1E3A68] cursor-pointer"
              >
                {copy.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
