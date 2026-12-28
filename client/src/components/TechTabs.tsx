'use client';

import { useEffect, useRef, useState } from 'react';

interface TechItem {
  name: string;
  icon: string;
}

interface TechCategory {
  label: string;
  items: TechItem[];
}

export default function TechTabs({ technologies }: { technologies?: Record<string, TechCategory> }) {
  const entries = Object.entries(technologies || {});
  const [activeIdx, setActiveIdx] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [slider, setSlider] = useState({ left: 6, top: 6, width: 0, height: 0 });

  useEffect(() => {
    const sync = () => {
      const btn = btnRefs.current[activeIdx];
      if (!btn) return;
      setSlider({
        left: btn.offsetLeft,
        top: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
      });
    };
    sync();
    window.addEventListener('resize', sync);
    document.fonts?.ready.then(sync);
    return () => window.removeEventListener('resize', sync);
  }, [activeIdx, entries.length]);

  if (entries.length === 0) return null;
  const active = entries[activeIdx]?.[1] || entries[0][1];

  return (
    <div className="w-full overflow-hidden rounded-3xl bg-slate-950 text-white p-5 sm:p-12 shadow-xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-6">
          Our <span className="text-amber-400">Technology</span>
        </h2>

        {/* Unified Gray Sliding Pill Bar */}
        <div className="w-full overflow-hidden flex justify-center">
          <div
            ref={barRef}
            className="relative inline-flex flex-nowrap items-center gap-1 max-w-full overflow-x-auto bg-neutral-800/90 border border-white/10 rounded-full p-1.5 shadow-md"
          >
            <span
              aria-hidden="true"
              className="absolute rounded-full bg-white/15 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none z-0"
              style={{
                left: `${slider.left}px`,
                top: `${slider.top}px`,
                width: `${slider.width}px`,
                height: `${slider.height}px`,
              }}
            />

            {entries.map(([key, cat], idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    const btn = btnRefs.current[idx];
                    const bar = barRef.current;
                    if (btn && bar && bar.scrollWidth > bar.clientWidth) {
                      const targetLeft = btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2;
                      bar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
                    }
                  }}
                  className={`relative z-10 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-300 cursor-pointer ${
                    isActive ? 'text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {cat.label || key}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tech Icon Panel */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 items-center justify-items-center pt-4">
        {(active.items || []).map((item, idx) => (
          <div
            key={`${entries[activeIdx]?.[0]}-${idx}`}
            className="group flex flex-col items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors w-full"
          >
            {item.icon && (
              <img
                src={item.icon}
                alt={item.name}
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain group-hover:scale-110 transform-gpu transition-[scale,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                loading="lazy"
              />
            )}
            <span className="text-xs sm:text-sm font-semibold text-slate-300 group-hover:text-white text-center">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
