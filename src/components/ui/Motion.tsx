import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: 'up' | 'fade' | 'scale';
}

export function Reveal({ children, className = '', delayMs = 0, direction = 'up' }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    direction === 'scale'
      ? 'opacity-0 scale-[0.97]'
      : direction === 'fade'
      ? 'opacity-0'
      : 'opacity-0 translate-y-5';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: delayMs ? `${delayMs}ms` : undefined }}
      className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? 'opacity-100 translate-y-0 scale-100' : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function PageTransition({ routeKey, children }: { routeKey: string; children: React.ReactNode }) {
  return (
    <div key={routeKey} className="boedu-page-enter min-w-0">
      {children}
    </div>
  );
}
