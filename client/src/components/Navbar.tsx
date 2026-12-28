'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export type NavbarVariant = 'pill' | 'glass' | 'minimal' | 'floating';

const NAV_ITEMS = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'products', label: 'Products', href: '/products' },
  { key: 'services', label: 'Services', href: '/services' },
  { key: 'about', label: 'About', href: '/about' },
  { key: 'blog', label: 'Blog', href: '/blog' },
];

function getActiveKey(pathname: string): string {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/products')) return 'products';
  if (pathname.startsWith('/services')) return 'services';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/blog')) return 'blog';
  return '';
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export default function Navbar({
  logoUrl,
  variant = 'pill',
  ctaText,
}: {
  logoUrl?: string;
  variant?: NavbarVariant;
  ctaText?: string;
}) {
  const navCtaLabel = String(ctaText || '').trim() || 'Contact';
  const pathname = usePathname() || '/';
  const activeKey = getActiveKey(pathname);
  const logoSrc = logoUrl || '/images/addymize-logo.svg';

  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [desktopPill, setDesktopPill] = useState({ left: 0, width: 0, height: 0, show: false });
  const [mobilePill, setMobilePill] = useState({ left: 0, width: 0, height: 0, show: false });
  const [hideArrow, setHideArrow] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightHero, setLightHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const checkHero = () => {
      setLightHero(Boolean(document.querySelector('[data-light-hero="true"]')));
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      checkHero();
    };
    onScroll();
    const t = setTimeout(checkHero, 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  const useDarkText = scrolled || lightHero;

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const syncPills = () => {
    const dTarget = desktopRef.current?.querySelector<HTMLAnchorElement>(`[data-nav-key="${activeKey}"]`);
    if (dTarget) {
      setDesktopPill({ left: dTarget.offsetLeft, width: dTarget.offsetWidth, height: dTarget.offsetHeight, show: true });
    } else {
      setDesktopPill((p) => ({ ...p, show: false }));
    }

    const mTarget = mobileScrollRef.current?.querySelector<HTMLAnchorElement>(`[data-nav-key="${activeKey}"]`);
    if (mTarget) {
      setMobilePill({ left: mTarget.offsetLeft, width: mTarget.offsetWidth, height: mTarget.offsetHeight, show: true });
    } else {
      setMobilePill((p) => ({ ...p, show: false }));
    }
  };

  useEffect(() => {
    if (variant !== 'pill') return;
    syncPills();
    const timer = setTimeout(syncPills, 120);
    window.addEventListener('resize', syncPills);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(syncPills);
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', syncPills);
    };
  }, [activeKey, variant]);

  const onMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const sl = el.scrollLeft;
    setHideArrow((prev) => (prev ? sl > 2 : sl > 18));
    syncPills();
  };

  const scrollToRight = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollWidth - el.clientWidth, behavior: 'smooth' });
  };

  /* -----------------------------------------------------------------------
   * DESIGN 2: Clean Full-Width Glass Header (Desktop + Mobile Drawer)
   * ----------------------------------------------------------------------- */
  if (variant === 'glass') {
    return (
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${
          scrolled || drawerOpen
            ? 'bg-white/95 backdrop-blur-lg shadow-sm border-b border-slate-200/80'
            : 'bg-slate-950/20 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link href="/" className="flex items-center shrink-0">
              <img src={logoSrc} alt="Addymize Web Solutions" className="h-[26px] sm:h-8 w-auto object-contain" />
            </Link>

            <nav className="hidden md:flex items-center gap-7">
              {NAV_ITEMS.map((item) => {
                const isAct = activeKey === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`relative py-1 text-sm font-semibold transition-colors ${
                      useDarkText
                        ? isAct
                          ? 'text-blue-600'
                          : 'text-slate-700 hover:text-blue-600'
                        : isAct
                          ? 'text-white'
                          : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isAct && (
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full ${
                          useDarkText ? 'bg-blue-600' : 'bg-[#e2ff3d]'
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href="#get-a-quote"
                data-open-popup="Addymize CRM"
                className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>{navCtaLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Toggle menu"
                className={`md:hidden p-2 rounded-xl border transition-colors cursor-pointer ${
                  useDarkText || drawerOpen
                    ? 'bg-slate-100 border-slate-200 text-slate-900'
                    : 'bg-white/15 border-white/25 text-white'
                }`}
              >
                <MenuIcon open={drawerOpen} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {drawerOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const isAct = activeKey === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isAct ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="#get-a-quote"
              data-open-popup="Addymize CRM"
              onClick={() => setDrawerOpen(false)}
              className="block text-center mt-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold uppercase tracking-wider"
            >
              {navCtaLabel} →
            </a>
          </div>
        )}
      </header>
    );
  }

  /* -----------------------------------------------------------------------
   * DESIGN 3: Minimal Right-Aligned Bar (Desktop + Mobile Drawer)
   * ----------------------------------------------------------------------- */
  if (variant === 'minimal') {
    return (
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${
          scrolled || drawerOpen
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link href="/" className="flex items-center shrink-0">
              <img src={logoSrc} alt="Addymize Web Solutions" className="h-[26px] sm:h-8 w-auto object-contain" />
            </Link>

            <div className="flex items-center gap-2.5 md:gap-6">
              <nav className="hidden md:flex items-center gap-1">
                {NAV_ITEMS.map((item) => {
                  const isAct = activeKey === item.key;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                        useDarkText
                          ? isAct
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                          : isAct
                            ? 'bg-white/25 text-white'
                            : 'text-white/90 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <style>{`
                @keyframes nav-phone-ring {
                  0%, 58%, 100% { transform: rotate(0deg); }
                  64% { transform: rotate(-14deg); }
                  70% { transform: rotate(12deg); }
                  76% { transform: rotate(-10deg); }
                  82% { transform: rotate(8deg); }
                  88% { transform: rotate(-4deg); }
                  94% { transform: rotate(2deg); }
                }
                .nav-phone-anim {
                  transform-origin: center;
                  animation: nav-phone-ring 2.8s ease-in-out infinite;
                }
                .group:hover .nav-phone-anim {
                  animation-duration: 1.1s;
                }
              `}</style>
              <a
                href="#get-a-quote"
                data-open-popup="Addymize CRM"
                aria-label="Contact"
                className={`group relative inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:h-auto sm:px-5 sm:py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-[background-color,box-shadow,scale,transform] duration-200 active:scale-95 shrink-0 ${
                  scrolled || drawerOpen
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-[0_8px_18px_-6px_rgba(37,99,235,0.65)] hover:from-blue-700 hover:to-indigo-700'
                    : 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-[0_8px_22px_-6px_rgba(14,165,233,0.75)] ring-1 ring-white/45 hover:from-blue-500 hover:to-cyan-400'
                }`}
              >
                <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e2ff3d] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#e2ff3d] ring-2 ring-white" />
                </span>
                <svg
                  className="nav-phone-anim w-4 h-4 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
                <span className="hidden sm:inline">{navCtaLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Toggle menu"
                className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                  useDarkText || drawerOpen
                    ? 'bg-slate-100 border-slate-200 text-slate-900'
                    : 'bg-white/20 border-white/35 text-white shadow-sm'
                }`}
              >
                <MenuIcon open={drawerOpen} />
              </button>
            </div>
          </div>
        </div>

        {drawerOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1.5 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const isAct = activeKey === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                    isAct ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="#get-a-quote"
              data-open-popup="Addymize CRM"
              onClick={() => setDrawerOpen(false)}
              className="block text-center mt-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-xs font-bold uppercase tracking-wider"
            >
              Get Quote
            </a>
          </div>
        )}
      </header>
    );
  }

  /* -----------------------------------------------------------------------
   * DESIGN 4: Floating Detached Glass Capsule (Desktop + Mobile Card Menu)
   * ----------------------------------------------------------------------- */
  if (variant === 'floating') {
    return (
      <header id="main-navbar" className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none">
        <div
          className={`pointer-events-auto w-full max-w-[1520px] mx-auto border backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 ${
            drawerOpen ? 'rounded-2xl' : 'rounded-full'
          } ${
            scrolled || drawerOpen
              ? 'bg-white/95 border-slate-200/90 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)]'
              : 'bg-slate-950/75 border-white/15 shadow-[0_16px_40px_-10px_rgba(2,6,23,0.45)]'
          }`}
        >
          <div className="flex items-center justify-between h-14 sm:h-16 px-4 sm:px-6 gap-3">
            <Link href="/" className="flex items-center shrink-0">
              <img src={logoSrc} alt="Addymize Web Solutions" className="h-[24px] sm:h-8 w-auto object-contain" />
            </Link>

            <nav className="hidden md:flex items-center gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isAct = activeKey === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      scrolled
                        ? isAct
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        : isAct
                          ? 'bg-white/20 text-white'
                          : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#get-a-quote"
                data-open-popup="Addymize CRM"
                className="group inline-flex items-center gap-2 pl-3.5 sm:pl-4 pr-1.5 py-1.5 rounded-full bg-[#e2ff3d] hover:bg-[#d8f52e] text-black text-[11px] sm:text-xs font-bold transition-colors"
              >
                <span>{navCtaLabel}</span>
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-0.5 transition-[translate,transform] duration-300">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </span>
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Toggle menu"
                className={`md:hidden p-2 rounded-full transition-colors cursor-pointer ${
                  scrolled || drawerOpen ? 'bg-slate-100 text-slate-900' : 'bg-white/15 text-white'
                }`}
              >
                <MenuIcon open={drawerOpen} />
              </button>
            </div>
          </div>

          {drawerOpen && (
            <div className="md:hidden px-3 pb-3 pt-2 border-t border-slate-200 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isAct = activeKey === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isAct
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </header>
    );
  }

  /* -----------------------------------------------------------------------
   * DESIGN 1 (Default): Original Floating Dark Pill (Desktop + Mobile Pill)
   * ----------------------------------------------------------------------- */
  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/70'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          <Link href="/" className="flex items-center shrink-0">
            <img src={logoSrc} alt="Addymize Web Solutions" className="h-[25px] sm:h-8 w-auto object-contain" />
          </Link>

          {/* Desktop Center Pill */}
          <nav
            ref={desktopRef}
            className="relative hidden md:flex items-center gap-1 bg-neutral-800/90 border border-white/5 rounded-full px-2 py-1.5"
          >
            <span
              aria-hidden="true"
              className="absolute rounded-full bg-white/15 pointer-events-none z-0 transition-[left,width] duration-300"
              style={{
                left: desktopPill.left,
                width: desktopPill.width,
                height: desktopPill.height,
                opacity: desktopPill.show ? 1 : 0,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isAct = activeKey === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  data-nav-key={item.key}
                  className={`relative z-10 px-4 py-1.5 rounded-full text-xs font-medium tracking-normal transition-colors ${
                    isAct ? 'text-white' : 'text-neutral-200 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Contact CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#get-a-quote"
              data-open-popup="Addymize CRM"
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#e2ff3d] text-black text-xs font-semibold tracking-wide hover:bg-[#d8f52e] transition-colors"
            >
              <span>{navCtaLabel}</span>
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-0.5 transition-[translate,transform] duration-300">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </div>

          {/* Mobile Single-Line Unified Pill */}
          <nav className="relative md:hidden flex items-center gap-0.5 bg-neutral-800/90 border border-white/5 rounded-full p-1 flex-1 min-w-0 max-w-full overflow-hidden">
            <div
              ref={mobileScrollRef}
              onScroll={onMobileScroll}
              className="relative flex items-center gap-0 overflow-x-auto min-w-0 flex-1"
            >
              <span
                aria-hidden="true"
                className="absolute rounded-full bg-white/15 pointer-events-none z-0 transition-[left,width] duration-300"
                style={{
                  left: mobilePill.left,
                  width: mobilePill.width,
                  height: mobilePill.height,
                  opacity: mobilePill.show ? 1 : 0,
                }}
              />
              <Link
                href="/"
                data-nav-key="home"
                aria-label="Home"
                className="relative z-10 w-6 h-6 flex items-center justify-center rounded-full text-neutral-200 hover:text-white shrink-0"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </Link>
              {NAV_ITEMS.slice(1, 3).map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  data-nav-key={item.key}
                  className="relative z-10 px-1.5 py-1 rounded-full text-[11px] font-medium text-neutral-200 hover:text-white whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              ))}
              {!hideArrow && (
                <button
                  type="button"
                  onClick={scrollToRight}
                  aria-label="Scroll to About"
                  className="relative z-10 w-3.5 h-6 flex items-center justify-center text-white/80 hover:text-white shrink-0"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
              {NAV_ITEMS.slice(3).map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  data-nav-key={item.key}
                  className="relative z-10 px-1.5 py-1 rounded-full text-[11px] font-medium text-neutral-200 hover:text-white whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <a
              href="#get-a-quote"
              data-open-popup="Addymize CRM"
              className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-[#e2ff3d] text-black text-[11px] font-semibold tracking-wide shrink-0"
            >
              <span>{navCtaLabel}</span>
              <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
