'use client';

import { useEffect, useRef, useState } from 'react';
import { resolveAssetUrl } from '@/lib/api';
import { toInlineTextStyle, type TextStyleConfig } from '@/lib/textStyle';

export interface HomeCardData {
  tag?: string;
  tagStyle?: TextStyleConfig;
  title?: string;
  titleStyle?: TextStyleConfig;
  description?: string;
  descriptionStyle?: TextStyleConfig;
  ctaText?: string;
  href?: string;
  cardBg?: string;
  orbTop?: string;
  orbBottom?: string;
  bgImage?: string;
}

export default function ServiceCard({
  service,
  btnBg,
  btnText,
}: {
  service: HomeCardData;
  btnBg?: string;
  btnText?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const update = () => {
      if (window.innerWidth >= 1024) {
        setInView(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5;
      const dist = Math.abs(center - window.innerHeight * 0.5);
      setInView(dist <= window.innerHeight * 0.28);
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
  }, []);

  const cardBg = service.cardBg || 'from-slate-900 via-sky-900 to-cyan-600';
  const orbTop = service.orbTop || 'from-white/20 to-transparent';
  const orbBottom = service.orbBottom || 'from-sky-400/35 via-white/10 to-transparent';
  const bgImage = resolveAssetUrl(service.bgImage);
  const opensPopup = !service.href || service.href === '#get-a-quote';

  return (
    <a
      ref={ref}
      href={service.href || '#get-a-quote'}
      {...(opensPopup ? { 'data-open-popup': service.title || 'true' } : {})}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cardBg} p-6 sm:p-7 min-h-[320px] flex flex-col justify-between border border-white/15 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transform-gpu transition-[translate,scale,transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[translate,transform] text-white ${
        inView ? 'is-inview shadow-2xl -translate-y-1.5' : ''
      }`}
    >
      {bgImage ? (
        <>
          <img
            src={bgImage}
            alt={service.title || ''}
            loading="lazy"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transform-gpu transition-[scale,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          {/* Subtle top-only scrim so Tag + Title stay crisp without dimming the whole image */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-slate-950/60 via-slate-950/20 to-transparent" />
        </>
      ) : (
        <>
          {/* Decorative Overlapping Glowing Orb Circles */}
          <div
            className={`pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gradient-to-b ${orbTop} border border-white/15 transform-gpu will-change-[scale,opacity] transition-[scale,transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:opacity-30 ${
              inView ? 'scale-110 opacity-30' : ''
            }`}
          />
          <div
            className={`pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-gradient-to-t ${orbBottom} border border-white/15 transform-gpu will-change-[scale,opacity] transition-[scale,transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:opacity-30 ${
              inView ? 'scale-110 opacity-30' : ''
            }`}
          />
        </>
      )}

      {/* Hover / In-View Deep Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/80 to-slate-950/90 will-change-[opacity] transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          inView ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Top Content */}
      <div className="relative z-10">
        {service.tag && (
          <span
            style={toInlineTextStyle(service.tagStyle)}
            className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 mb-2"
          >
            {service.tag}
          </span>
        )}
        <h3
          style={toInlineTextStyle(service.titleStyle)}
          className="text-xl sm:text-2xl font-bold text-white leading-snug mb-3"
        >
          {service.title}
        </h3>
        <p
          style={toInlineTextStyle(service.descriptionStyle)}
          className={`text-xs sm:text-sm text-white/85 leading-relaxed transform-gpu will-change-[translate,opacity] transition-[opacity,translate,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] delay-75 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0'
          }`}
        >
          {service.description}
        </p>
      </div>

      {/* Bottom Reveal Neon-Lime Pill Button */}
      <div
        className={`relative z-10 pt-5 transform-gpu will-change-[translate,opacity] transition-[opacity,translate,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] delay-100 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'
        }`}
      >
        <span
          style={{
            ...(btnBg ? { backgroundColor: btnBg } : {}),
            ...(btnText ? { color: btnText } : {}),
          }}
          className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#e2ff3d] text-black text-xs font-bold tracking-wide shadow-md"
        >
          <span>{service.ctaText || 'Contact Us'}</span>
          <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-[11px]">
            →
          </span>
        </span>
      </div>
    </a>
  );
}
