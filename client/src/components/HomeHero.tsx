'use client';

import { useEffect, useRef, useState } from 'react';
import { getBannerTheme } from '@/lib/themes';
import { resolveAssetUrl } from '@/lib/api';
import { buildGoogleFontsUrl, toInlineTextStyle } from '@/lib/textStyle';

export default function HomeHero({ hero }: { hero?: Record<string, any> }) {
  const h = hero || {};
  const features: any[] = h.features || [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardsRef.current;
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
    if (features.length <= 1 || paused || !inView) return;
    const timer = setInterval(() => {
      if (cardsRef.current?.matches(':hover')) return;
      setActiveIdx((prev) => (prev + 1) % features.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [features.length, paused, inView, activeIdx]);

  const theme = getBannerTheme(h.bgTheme);
  const bgImage = resolveAssetUrl(h.bgImage);
  const isLight = !bgImage && theme.light;
  const fontUrl = buildGoogleFontsUrl([h.headingStyle, h.subheadingStyle]);
  const headingStyle = toInlineTextStyle(h.headingStyle);
  const subheadingStyle = toInlineTextStyle(h.subheadingStyle);

  const hideCenterImg = h.centerImage === 'none';
  let centerImg = hideCenterImg ? '' : resolveAssetUrl(h.centerImage || '/images/hero2-centerpiece-clean.png');
  const isBlocksPreset = !hideCenterImg && centerImg.includes('hero2-centerpiece-blocks');
  const isLogoPreset = !hideCenterImg && centerImg.includes('hero2-centerpiece-logo3d');
  const webpUrl = !hideCenterImg && centerImg.endsWith('.png') ? centerImg.replace(/\.png(\?.*)?$/, '.webp$1') : null;
  const centerSizeClass = isBlocksPreset
    ? 'max-w-[340px] sm:max-w-[440px] lg:max-w-[540px]'
    : isLogoPreset
    ? 'max-w-[290px] sm:max-w-[350px] lg:max-w-[400px]'
    : 'max-w-[276px] sm:max-w-[324px] lg:max-w-[360px]';

  return (
    <section
      data-light-hero={isLight ? 'true' : undefined}
      style={!bgImage && theme.inlineBg ? { backgroundImage: theme.inlineBg } : undefined}
      className={`relative overflow-hidden ${bgImage ? 'bg-slate-950' : theme.className}`}
    >
      {fontUrl && <link rel="stylesheet" href={fontUrl} />}
      {bgImage ? (
        <>
          <img src={bgImage} alt="" className="pointer-events-none absolute inset-0 w-full h-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-slate-950/50" />
        </>
      ) : (
        !isLight && (
          <>
            <div className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full bg-white/25 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-white/15 blur-3xl" />
          </>
        )
      )}

      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-20 sm:pt-24 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[520px]">
          {/* Left Column */}
          <div
            className={`contents lg:flex lg:flex-col lg:justify-center z-10 lg:space-y-5 ${
              hideCenterImg ? 'lg:col-span-7' : 'lg:col-span-4'
            }`}
          >
            <div className="order-1 lg:order-none space-y-4">
              <h1
                style={headingStyle}
                className={`text-3xl sm:text-4xl xl:text-[44px] font-semibold leading-[1.12] tracking-tight ${
                  isLight ? 'text-slate-900' : 'text-white drop-shadow-sm'
                }`}
              >
                {h.heading || 'Innovative web solutions for a digital future'}
              </h1>
              <p
                style={subheadingStyle}
                className={`text-sm sm:text-base leading-relaxed max-w-sm ${isLight ? 'text-slate-600' : 'text-white/90'}`}
              >
                {h.subheading || 'High-speed UI/UX design, modular engineering, and scalable digital growth.'}
              </p>
            </div>

            <div className="order-3 lg:order-none flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 z-10">
              <a
                href={h.primaryCta?.href || '#get-a-quote'}
                data-open-popup="Addymize CRM"
                style={{
                  ...(h.primaryCta?.bgColor ? { backgroundColor: h.primaryCta.bgColor, borderColor: h.primaryCta.bgColor } : {}),
                  ...(h.primaryCta?.textColor ? { color: h.primaryCta.textColor } : {}),
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm transition-colors ${
                  isLight ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{h.primaryCta?.label || 'Order Now'}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={h.secondaryCta?.href || '#services'}
                style={{
                  ...(h.secondaryCta?.bgColor ? { backgroundColor: h.secondaryCta.bgColor, borderColor: h.secondaryCta.bgColor } : {}),
                  ...(h.secondaryCta?.textColor ? { color: h.secondaryCta.textColor } : {}),
                }}
                className={`inline-flex items-center px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                  isLight
                    ? 'bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200'
                    : 'bg-white/20 backdrop-blur-md border border-white/35 text-white hover:bg-white/30'
                }`}
              >
                {h.secondaryCta?.label || 'Explore More'}
              </a>
            </div>
          </div>

          {/* Center 3D Visual */}
          {!hideCenterImg && (
            <div className="order-2 lg:order-none lg:col-span-5 flex items-center justify-center z-10 my-4 lg:my-0 lg:-translate-x-10">
              <div className={`relative w-full ${centerSizeClass} flex items-center justify-center`}>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute rounded-full ${
                    isBlocksPreset ? '-bottom-1 left-[8%] w-[122%] h-12' : '-bottom-5 left-[20%] w-[98%] h-9'
                  }`}
                  style={{
                    background: isBlocksPreset
                      ? 'linear-gradient(90deg, rgba(15,23,42,0.40) 0%, rgba(15,23,42,0.30) 32%, rgba(15,23,42,0.18) 60%, rgba(15,23,42,0.08) 82%, rgba(15,23,42,0) 100%)'
                      : 'linear-gradient(90deg, rgba(15,23,42,0.34) 0%, rgba(15,23,42,0.22) 45%, rgba(15,23,42,0.08) 78%, rgba(15,23,42,0) 100%)',
                    filter: 'blur(11px)',
                    transform: isBlocksPreset ? 'skewX(-52deg)' : 'skewX(-42deg)',
                  }}
                />
                <picture className="relative z-10 w-full block">
                  {webpUrl && <source srcSet={webpUrl} type="image/webp" />}
                  <img
                    src={centerImg}
                    alt="3D Glassmorphic Digital Innovation"
                    className="relative z-10 w-full h-auto block pointer-events-none select-none animate-float-hero drop-shadow-[16px_14px_22px_rgba(15,23,42,0.16)]"
                  />
                </picture>
              </div>
            </div>
          )}

          {/* Right Vertical Accordion Cards */}
          <div
            ref={cardsRef}
            onPointerEnter={() => setPaused(true)}
            onPointerMove={() => {
              if (!paused) setPaused(true);
            }}
            onPointerLeave={() => setPaused(false)}
            className={`order-4 lg:order-none z-10 flex flex-row lg:flex-col gap-2 lg:gap-2.5 h-[360px] lg:h-[460px] ${
              hideCenterImg ? 'lg:col-span-5' : 'lg:col-span-3'
            }`}
          >
            {features.map((feat, idx) => {
              const isAct = idx === activeIdx;
              return (
                <article
                  key={idx}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveIdx(idx)}
                  className={`group relative overflow-hidden rounded-xl border border-white/25 shadow-md cursor-pointer select-none h-full lg:w-full transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isAct ? 'flex-[1_1_0px]' : 'flex-[0_0_58px] lg:flex-[0_0_72px]'
                  }`}
                >
                  <img
                    src={resolveAssetUrl(feat.thumb)}
                    alt={feat.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-slate-950/90 via-sky-950/65 to-slate-900/40 transition-opacity duration-500 ${
                      isAct ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-sky-950/90 via-slate-900/85 to-sky-900/90 transition-opacity duration-500 ${
                      isAct ? 'opacity-0 pointer-events-none' : 'opacity-95'
                    }`}
                  />

                  {/* Mobile Pivoting Title */}
                  <div className="lg:hidden flex items-center gap-3 absolute top-5 right-[24px] z-20 pointer-events-none text-white">
                    <span
                      className={`inline-block max-w-[230px] truncate text-sm font-medium tracking-[0.14em] whitespace-nowrap text-white/95 origin-[calc(100%+17px)_50%] transition-[rotate,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isAct ? 'rotate-0 opacity-0' : '-rotate-90 opacity-100 delay-150'
                      }`}
                    >
                      {feat.title}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full border border-white/80 shrink-0" />
                  </div>

                  {/* Expanded Content */}
                  <div
                    className={`absolute inset-0 min-w-0 lg:min-h-[280px] z-10 h-full flex flex-col justify-between p-4 lg:p-5 text-white transition-[opacity,translate,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isAct ? 'opacity-100 translate-y-0 pointer-events-auto delay-200' : 'opacity-0 translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="flex items-center justify-end">
                      <span className="hidden lg:inline-block w-2.5 h-2.5 rounded-full border border-white/80" />
                    </div>
                    <div className="my-3">
                      <h3
                        style={toInlineTextStyle(feat.titleStyle)}
                        className="text-lg sm:text-xl font-semibold leading-snug tracking-tight text-white mb-2"
                      >
                        {feat.title}
                      </h3>
                      <p
                        style={toInlineTextStyle(feat.detailStyle)}
                        className="text-xs sm:text-sm text-white/85 leading-relaxed"
                      >
                        {feat.detail}
                      </p>
                    </div>
                    <div className="pt-2">
                      <div className="w-full h-[1px] bg-white/30 relative mb-3.5">
                        <span
                          className="absolute top-0 h-[2px] bg-amber-400 rounded-full transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            width: `${100 / Math.max(features.length, 1)}%`,
                            left: `${(idx * 100) / Math.max(features.length, 1)}%`,
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/85 truncate">
                          {feat.title}
                        </span>
                        <a
                          href={feat.href || '#services'}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={feat.ctaText?.trim() || `Open ${feat.title}`}
                          className={`shrink-0 flex items-center justify-center rounded-full border border-white/80 bg-white/10 hover:bg-[#e2ff3d] hover:border-[#e2ff3d] hover:text-black text-white transition-colors cursor-pointer ${
                            feat.ctaText?.trim()
                              ? 'px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider gap-1.5 whitespace-nowrap'
                              : 'w-9 h-9 text-lg leading-none'
                          }`}
                        >
                          {feat.ctaText?.trim() ? (
                            <>
                              <span>{feat.ctaText.trim()}</span>
                              <span aria-hidden="true">→</span>
                            </>
                          ) : (
                            '−'
                          )}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Collapsed Strip */}
                  <div
                    className={`absolute inset-0 z-10 h-full flex flex-col lg:flex-row items-center justify-end lg:justify-between gap-3 py-4 px-2 lg:px-4 lg:py-3 text-white transition-opacity duration-300 ${
                      isAct ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto delay-150'
                    }`}
                  >
                    <div className="hidden lg:flex items-center gap-3 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full border border-white/80 shrink-0" />
                      <span className="block text-sm font-medium tracking-wide text-white/95 truncate">{feat.title}</span>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-white/60 flex items-center justify-center text-white shrink-0">
                      +
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
