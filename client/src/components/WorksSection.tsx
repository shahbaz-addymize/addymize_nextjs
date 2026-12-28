'use client';

import { useEffect, useRef, useState } from 'react';
import { resolveAssetUrl } from '@/lib/api';

function TabIcon({ id }: { id?: string }) {
  switch (id) {
    case 'design':
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      );
    case 'development':
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case 'marketing':
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      );
    case 'crm':
    default:
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      );
  }
}

export default function WorksSection({ works }: { works?: Record<string, any> }) {
  const categories: any[] = works?.categories || [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [focusedMap, setFocusedMap] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [slider, setSlider] = useState({ left: 6, top: 6, width: 0, height: 0 });

  // Mobile scroll-into-center hover effect for Case Study buttons (same as ServiceCard)
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (window.innerWidth >= 1024) {
        setFocusedMap({});
        return;
      }
      const vhCenter = window.innerHeight * 0.5;
      const threshold = window.innerHeight * 0.28;
      const next: Record<string, boolean> = {};
      Object.entries(cardRefs.current).forEach(([key, el]) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        next[key] = Math.abs(cardCenter - vhCenter) <= threshold;
      });
      setFocusedMap(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeIdx]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (categories.length <= 1 || paused || !inView) return;
    const timer = setInterval(() => {
      if (sectionRef.current?.matches(':hover')) return;
      setActiveIdx((prev) => (prev + 1) % categories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [categories.length, paused, inView, activeIdx]);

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
  }, [activeIdx, categories.length]);

  if (!categories.length) return null;
  const activeCat = categories[activeIdx] || categories[0];
  const projects: any[] = activeCat?.projects || [];

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      onPointerEnter={() => setPaused(true)}
      onPointerMove={() => {
        if (!paused) setPaused(true);
      }}
      onPointerLeave={() => setPaused(false)}
      style={works?.bgColor ? { backgroundColor: works.bgColor, backgroundImage: 'none' } : undefined}
      className="w-full bg-white text-slate-900 py-7 sm:py-9 border-t border-slate-100"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            {works?.heading || 'Case Studies, a selection of successful projects'}
          </h2>
        </div>

        {/* Category Filter Pill Bar with Sliding Gray Pill */}
        <div className="flex justify-center mb-10">
          <div className="relative inline-flex flex-nowrap items-center gap-1 max-w-full overflow-x-auto bg-neutral-800/90 border border-white/5 rounded-full p-1.5 shadow-md">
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

            {categories.map((cat, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={cat.id || idx}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    btnRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                  }}
                  className={`relative z-10 inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-300 cursor-pointer ${isActive ? 'text-white' : 'text-neutral-300 hover:text-white'
                    }`}
                >
                  <TabIcon id={cat.id} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Col Showcase Grid + Right "View all" Peek Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {projects.map((project, idx) => {
            const btnLabel = Object.prototype.hasOwnProperty.call(project, 'ctaText')
              ? String(project.ctaText || '').trim()
              : 'Book a Free Demo';
            const cardKey = `proj-${idx}`;
            const isFocused = Boolean(focusedMap[cardKey]);
            return (
              <a
                key={idx}
                ref={(el) => {
                  cardRefs.current[cardKey] = el;
                }}
                href={project.href || '#case-studies'}
                className="md:col-span-5 group block"
              >
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm group-hover:shadow-xl transition-shadow aspect-[16/10]">
                  <img
                    src={resolveAssetUrl(project.image)}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {btnLabel && (
                    <span
                      style={{
                        ...(works?.btnBg ? { backgroundColor: works.btnBg } : {}),
                        ...(works?.btnText ? { color: works.btnText } : {}),
                      }}
                      className={`absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 z-10 inline-flex items-center px-5 py-2 rounded-full bg-[#ff7315] hover:bg-[#eb6107] text-slate-950 text-xs sm:text-sm font-bold shadow-[0_8px_20px_-4px_rgba(255,115,21,0.65)] group-hover:scale-105 transition-[scale,transform,background-color,box-shadow] duration-300 ${
                        isFocused ? 'scale-110 shadow-[0_12px_26px_-4px_rgba(255,115,21,0.85)]' : ''
                      }`}
                    >
                      {btnLabel}
                    </span>
                  )}
                </div>
                <h3
                  className={`mt-4 text-center text-base sm:text-lg font-bold transition-colors ${
                    isFocused ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600'
                  }`}
                >
                  {project.title}
                </h3>
              </a>
            );
          })}

          <div className="md:col-span-2">
            <a
              ref={(el) => {
                cardRefs.current.peek = el;
              }}
              href={activeCat?.peekHref || '#get-a-quote'}
              className="group relative block rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-sm aspect-[16/10] md:aspect-auto md:h-[260px] lg:h-[290px]"
            >
              {activeCat?.peekImage && (
                <img
                  src={resolveAssetUrl(activeCat.peekImage)}
                  alt={`View all ${activeCat.label}`}
                  className="w-full h-full object-cover opacity-55"
                  loading="lazy"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent flex items-end justify-center p-5">
                <span
                  style={{
                    ...(works?.peekBtnBg ? { backgroundColor: works.peekBtnBg } : {}),
                    ...(works?.peekBtnText ? { color: works.peekBtnText } : {}),
                  }}
                  className={`inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-lg group-hover:bg-blue-700 group-hover:scale-105 transition-[scale,transform,background-color,box-shadow] duration-300 ${
                    focusedMap.peek ? 'scale-110 bg-blue-700 shadow-blue-500/40 shadow-xl' : ''
                  }`}
                >
                  {activeCat?.peekLabel || 'View all'}
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
