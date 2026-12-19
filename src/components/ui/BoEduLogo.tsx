import React, { useState } from 'react';

export const BOEDU_APP_ICON_URL = '/src/assets/images/boedu_app_icon_1797669798002.jpg';

interface BoEduLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BoEduLogo({ variant = 'light', size = 'md' }: BoEduLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 32;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {!imgFailed ? (
        <img
          src={BOEDU_APP_ICON_URL}
          alt="BoEdu icon"
          width={iconSize}
          height={iconSize}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`rounded-lg object-cover shrink-0 ${
            isDark ? 'ring-1 ring-white/20' : 'ring-1 ring-[#172B4D]/10'
          }`}
          style={{ width: iconSize, height: iconSize }}
        />
      ) : (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            width="64"
            height="64"
            rx="14"
            fill={isDark ? '#FFFFFF' : '#172B4D'}
          />
          <path
            d="M19 16.5C24 16.5 28.4 18.4 31 22V42C28 39.2 23.8 38.2 19 38.6V16.5Z"
            fill={isDark ? '#172B4D' : '#FFFFFF'}
          />
          <path
            d="M45 16.5C40 16.5 35.6 18.4 33 22V42C36 39.2 40.2 38.2 45 38.6V16.5Z"
            fill="#0D9488"
          />
        </svg>
      )}
      <span
        className={`${textSize} font-bold tracking-tight ${
          isDark ? 'text-white' : 'text-[#172B4D]'
        }`}
      >
        BoEdu
      </span>
    </span>
  );
}
