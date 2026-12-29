'use client';

import { useEffect, useRef, useState } from 'react';
import { resolveAssetUrl } from '@/lib/api';
import { toInlineTextStyle } from '@/lib/textStyle';

export default function IndustriesSection({ data }: { data?: Record<string, any> }) {
  const d = data || {};
  const industries: any[] = d.industries || [];
  const bgOverlay = d.bgOverlay || 'soft';
  const gridRef = useRef<HTMLDivElement>(null);
  const [visibleMap, setVisibleMap] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !industries.length) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-industry-card]'));
    if (!('IntersectionObserver' in window)) {
      const all: Record<number, boolean> = {};
      industries.forEach((_, i) => (all[i] = true));
      setVisibleMap(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleMap((prev) => {
          const next = { ...prev };
          entries.forEach((entry) => {
            const idx = Number(entry.target.getAttribute('data-idx'));
            if (!Number.isNaN(idx)) {
              next[idx] = entry.isIntersecting;
            }
          });
          return next;
        });
      },
      {
        rootMargin: '-5% 0px -5% 0px',
        threshold: 0.05,
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [industries.length]);

  if (!industries.length) return null;

  return (
    <section
      id="industries"
      style={d.bgColor ? { backgroundColor: d.bgColor, backgroundImage: 'none' } : undefined}
      className="w-full overflow-hidden bg-white py-7 sm:py-9 border-t border-slate-100"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            <span style={toInlineTextStyle(d.headingPrefixStyle)}>
              {d.headingPrefix || 'Fields We Have'}
            </span>{' '}
            <span style={toInlineTextStyle(d.headingHighlightStyle)} className="text-blue-600">
              {d.headingHighlight || 'Worked In'}
            </span>
          </h2>
          {d.subheading && <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">{d.subheading}</p>}
        </div>

        <div ref={gridRef} id="industries-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((item, idx) => {
            const bgImage = resolveAssetUrl(item.bgImage);
            const isClearOrDark = Boolean(bgImage && (bgOverlay === 'none' || bgOverlay === 'dark'));
            const cardTheme = item.cardTheme || 'bg-white border-slate-200/80 hover:border-blue-500';
            const col = idx % 4;
            const fromLeft = col < 2;
            const hiddenOffset = fromLeft ? '-translate-x-16' : 'translate-x-16';
            const delayMs = col === 0 || col === 3 ? 0 : 140;
            const isVisible = Boolean(visibleMap[idx]);

            return (
              <a
                key={idx}
                href="#get-a-quote"
                data-industry-card
                data-idx={idx}
                data-open-popup={item.title}
                style={{ transitionDelay: `${delayMs}ms` }}
                className={`group relative overflow-hidden rounded-2xl border p-5 sm:p-6 w-full min-w-0 min-h-[195px] sm:min-h-[210px] flex flex-col justify-center text-center transform-gpu will-change-[translate,scale,opacity] transition-[translate,scale,transform,opacity,border-color,box-shadow] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-md ${cardTheme} ${
                  isVisible ? 'opacity-100 scale-100 translate-x-0' : `opacity-0 scale-95 ${hiddenOffset}`
                }`}
              >
                {bgImage && bgOverlay === 'none' && (
                  <img
                    src={bgImage}
                    alt={item.title}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-100 group-hover:scale-105 transform-gpu transition-[scale,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                )}
                {bgImage && bgOverlay === 'dark' && (
                  <>
                    <img
                      src={bgImage}
                      alt={item.title}
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-100 group-hover:scale-105 transform-gpu transition-[scale,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-slate-950/50" />
                  </>
                )}
                {bgImage && bgOverlay === 'soft' && (
                  <>
                    <img
                      src={bgImage}
                      alt={item.title}
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-15 group-hover:opacity-25 group-hover:scale-105 transform-gpu transition-[opacity,scale,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-white/45" />
                  </>
                )}
                <div className="relative z-10">
                  <h3
                    style={toInlineTextStyle(item.titleStyle)}
                    className={`text-xl sm:text-2xl font-extrabold mb-2 ${
                      isClearOrDark ? 'text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={toInlineTextStyle(item.textStyle)}
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isClearOrDark ? 'text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]' : 'text-slate-600'
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
