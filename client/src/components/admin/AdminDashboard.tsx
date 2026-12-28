'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { API_URL } from '@/lib/api';
import { Field, HeroEditor, ImageUploadInput, SeoFields, ThemeSwatches, cardCls, inputCls } from './AdminUI';
import BlogManager from './BlogManager';
import FooterAndLegalManager from './FooterAndLegalManager';
import HomeManager from './HomeManager';
import { LeadsTab, PaymentsTab, PopupFormTab, SettingsTab } from './AdminTabsExact';
import { AboutPageTab, ProductsPageTab, ServicesPageTab } from './PageTabsExact';
import TypographyStudio from './TypographyStudio';

type MainTab =
  | 'dashboard'
  | 'home'
  | 'products'
  | 'services'
  | 'about'
  | 'blog'
  | 'popup'
  | 'leads'
  | 'payments'
  | 'footer'
  | 'typography'
  | 'settings';

const HERO_3D_PRESETS = [
  { label: 'Glass Ribbon', url: '/images/hero2-centerpiece-clean.png' },
  { label: 'Glass Blocks', url: '/images/hero2-centerpiece-blocks.png' },
  { label: '3D Glass A Logo', url: '/images/hero2-centerpiece-logo3d.png?v=6' },
];

export default function AdminDashboard({
  user,
  onLogout,
}: {
  user: { email: string; name: string };
  onLogout: () => Promise<void>;
}) {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState<MainTab>('dashboard');
  const [homeSub, setHomeSub] = useState<
    'overview' | 'hero' | 'products' | 'services' | 'about' | 'industries' | 'works' | 'contact'
  >('overview');
  const [footerSub, setFooterSub] = useState<
    'footer' | 'privacy-policy' | 'terms-of-service' | 'refund-policy'
  >('footer');
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [loading, setLoading] = useState(true);

  const [home, setHome] = useState<Record<string, any>>({});
  const [products, setProducts] = useState<Record<string, any>>({});
  const [services, setServices] = useState<Record<string, any>>({});
  const [about, setAbout] = useState<Record<string, any>>({});
  const [blog, setBlog] = useState<Record<string, any>>({});
  const [popup, setPopup] = useState<Record<string, any>>({});
  const [footer, setFooter] = useState<Record<string, any>>({});
  const [legal, setLegal] = useState<Record<string, any>>({});
  const [settings, setSettings] = useState<Record<string, any>>({});
  const [paySettings, setPaySettings] = useState<Record<string, any>>({});
  const [leads, setLeads] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('addymize_admin_theme');
    if (saved === 'light') setDark(false);
  }, []);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem('addymize_admin_theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const notify = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3200);
  };

  const loadAll = async () => {
    setLoading(true);
    try {
      const keys = [
        'home2_content',
        'products_page',
        'services_page',
        'about_page',
        'blog_page',
        'popup_form',
        'site_footer',
        'legal_pages',
        'site_settings',
        'payment_settings',
      ];
      const [contentRes, leadsRes, payRes] = await Promise.all([
        Promise.all(
          keys.map((k) =>
            fetch(`${API_URL}/api/content/${k}`, { credentials: 'include' })
              .then((r) => (r.ok ? r.json() : { data: {} }))
              .then((j) => j.data || {})
          )
        ),
        fetch(`${API_URL}/api/leads`, { credentials: 'include' }).then((r) => (r.ok ? r.json() : { leads: [] })),
        fetch(`${API_URL}/api/payments`, { credentials: 'include' }).then((r) =>
          r.ok ? r.json() : { payments: [] }
        ),
      ]);

      setHome(contentRes[0]);
      setProducts(contentRes[1]);
      setServices(contentRes[2]);
      setAbout(contentRes[3]);
      setBlog(contentRes[4]);
      setPopup(contentRes[5]);
      setFooter(contentRes[6]);
      setLegal(contentRes[7]);
      setSettings(contentRes[8]);
      setPaySettings(contentRes[9]);
      setLeads(leadsRes.leads || []);
      setPayments(payRes.payments || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveKey = async (key: string, data: Record<string, any>, label: string) => {
    const res = await fetch(`${API_URL}/api/content/${key}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ data }),
    });
    if (res.ok) notify(`${label} saved successfully!`);
    else notify(`Failed to save ${label}.`, false);
  };

  const updateLeadStatus = async (id: string, status: string) => {
    await updateLead(id, { status });
  };

  const updateLead = async (id: string, patch: { status?: string; assigned_to?: string }) => {
    const res = await fetch(`${API_URL}/api/leads/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
      notify('Lead updated.');
    }
  };

  const deletePayment = async (id: string) => {
    if (!window.confirm('Delete this payment record?')) return;
    const res = await fetch(`${API_URL}/api/payments/${id}`, { method: 'DELETE', credentials: 'include' });
    if (res.ok) {
      setPayments((prev) => prev.filter((p) => p.id !== id));
      notify('Payment record deleted.');
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm('Delete this lead?')) return;
    const res = await fetch(`${API_URL}/api/leads/${id}`, { method: 'DELETE', credentials: 'include' });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      notify('Lead deleted.');
    }
  };

  const navItems: { key: MainTab; label: string; hasSub?: boolean; icon: React.ReactNode }[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      key: 'home',
      label: 'Home',
      hasSub: true,
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
    },
    {
      key: 'products',
      label: 'Products',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      key: 'services',
      label: 'Services',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      key: 'about',
      label: 'About',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      key: 'blog',
      label: 'Blog',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
      ),
    },
    {
      key: 'popup',
      label: 'Popup Form',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
    },
    {
      key: 'leads',
      label: 'Leads',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      key: 'payments',
      label: 'Payments',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      key: 'footer',
      label: 'Footer',
      hasSub: true,
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 10h16" />
        </svg>
      ),
    },
    {
      key: 'typography',
      label: 'Typography',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7V4h16v3M9 20h6M12 4v16" />
        </svg>
      ),
    },
    {
      key: 'settings',
      label: 'Settings',
      icon: (
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const activeSectionsCount = Object.values(home.sectionsEnabled || home.sections || {}).filter(Boolean).length;
  const homeProductsCount = (home.products?.items || home.products || []).length;
  const homeServicesCount = (home.services?.items || home.services || []).length;
  const heroObj = home.hero || {};
  const industriesObj = home.industries || {};

  const headingMap: Record<MainTab, string> = {
    dashboard: 'Dashboard',
    home:
      homeSub === 'overview'
        ? 'Home — Sections & Stats'
        : homeSub === 'hero'
          ? 'Home — Hero Banner & Images'
          : homeSub === 'products'
            ? 'Home — Products Manager'
            : homeSub === 'services'
              ? 'Home — Services Manager'
              : homeSub === 'about'
                ? 'Home — About Section & Image'
                : homeSub === 'industries'
                  ? 'Home — Industries & Fields'
                  : homeSub === 'contact'
                    ? 'Home — Contact Section'
                    : 'Home — Case Studies',
    products: 'Products Page Manager',
    services: 'Services Page Manager',
    about: 'About Page Manager',
    blog: 'Blog Page Manager',
    popup: 'Popup Form Controls',
    leads: 'Leads & Quotes',
    payments: 'Payments & Razorpay',
    footer:
      footerSub === 'footer'
        ? 'Footer & Legal — Settings'
        : footerSub === 'privacy-policy'
          ? 'Footer & Legal — Privacy Policy'
          : footerSub === 'terms-of-service'
            ? 'Footer & Legal — Terms of Service'
            : 'Footer & Legal — Refund Policy',
    typography: 'Typography & Color Studio',
    settings: 'Site Settings',
  };

  return (
    <div
      className={`h-screen overflow-hidden flex antialiased ${
        dark ? 'bg-slate-950 text-white' : 'bg-[#f1f5f9] text-slate-900'
      }`}
    >
      {/* Primary + Secondary Mini-Sidebar (Exact PHP sidebar.php layout) */}
      <div className="hidden lg:flex items-stretch h-screen shrink-0">
        <aside
          className={`w-56 h-full border-r flex flex-col justify-between shrink-0 ${
            dark ? 'bg-neutral-900 border-white/10' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex flex-col min-h-0">
            {/* Brand Header */}
            <div className="h-16 shrink-0 px-4 flex items-center">
              <button
                type="button"
                onClick={() => setTab('dashboard')}
                className="flex items-center gap-2 cursor-pointer"
              >
                <img src="/images/addymize-logo.svg" alt="Addymize" className="h-7 w-auto object-contain" />
              </button>
            </div>

            <div className="px-3.5 pt-4 pb-1">
              <p className={`px-2.5 text-[10px] font-semibold uppercase tracking-widest ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                Workspace
              </p>
            </div>

            <nav className="px-3 pb-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? dark
                          ? 'bg-yellow-300 text-neutral-950 font-semibold shadow-sm'
                          : 'bg-blue-600 text-white font-semibold shadow-sm'
                        : dark
                          ? 'text-slate-300 hover:text-white hover:bg-white/5'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {item.hasSub && (
                      <svg className="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Actions */}
          <div className={`p-3 border-t space-y-1.5 ${dark ? 'border-white/10' : 'border-slate-200'}`}>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                dark ? 'text-slate-300 hover:text-white hover:bg-white/5' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>View Website</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                dark ? 'text-rose-400 hover:text-rose-300 hover:bg-rose-500/10' : 'text-rose-600 hover:bg-rose-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Secondary Mini-Sidebar for Home Page */}
        {tab === 'home' && (
          <aside
            className={`w-56 self-start h-fit backdrop-blur-md border-r border-b rounded-br-2xl flex flex-col shrink-0 ${
              dark ? 'bg-neutral-900/75 border-white/10' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="h-16 shrink-0 px-4 flex items-center justify-between">
              <span className={`text-sm font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                Home Page
              </span>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
                  dark ? 'text-yellow-300 hover:text-yellow-200' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                <span>Open</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Link>
            </div>
            <nav className="p-3 space-y-1">
              {(
                [
                  {
                    k: 'overview' as const,
                    label: 'Sections & Stats',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'hero' as const,
                    label: 'Hero Banner',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'products' as const,
                    label: 'Products',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    ),
                  },
                  {
                    k: 'services' as const,
                    label: 'Services',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'about' as const,
                    label: 'About Us',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'industries' as const,
                    label: 'Industries',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    ),
                  },
                  {
                    k: 'works' as const,
                    label: 'Case Studies',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'contact' as const,
                    label: 'Contact Section',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                  },
                ]
              ).map(({ k, label, icon }) => {
                const subActive = homeSub === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setHomeSub(k)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      subActive
                        ? dark
                          ? 'bg-yellow-300/15 text-yellow-300 border border-yellow-300/30 font-semibold'
                          : 'bg-blue-50 text-blue-600 border border-blue-200 font-semibold'
                        : dark
                          ? 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                    }`}
                  >
                    {icon}
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Secondary Mini-Sidebar for Footer & Policies (Exact PHP sidebar.php) */}
        {tab === 'footer' && (
          <aside
            className={`w-56 self-start h-fit backdrop-blur-md border-r border-b rounded-br-2xl flex flex-col shrink-0 ${
              dark ? 'bg-neutral-900/75 border-white/10' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="h-16 shrink-0 px-4 flex items-center justify-between">
              <span className={`text-sm font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
                Footer &amp; Legal
              </span>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
                  dark ? 'text-yellow-300 hover:text-yellow-200' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                <span>Open</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Link>
            </div>
            <nav className="p-3 space-y-1">
              {(
                [
                  {
                    k: 'footer' as const,
                    label: 'Footer Settings',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 10h16" />
                      </svg>
                    ),
                  },
                  {
                    k: 'privacy-policy' as const,
                    label: 'Privacy Policy',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'terms-of-service' as const,
                    label: 'Terms of Service',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    ),
                  },
                  {
                    k: 'refund-policy' as const,
                    label: 'Refund Policy',
                    icon: (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                    ),
                  },
                ]
              ).map(({ k, label, icon }) => {
                const subActive = footerSub === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setFooterSub(k)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      subActive
                        ? dark
                          ? 'bg-yellow-300/15 text-yellow-300 border border-yellow-300/30 font-semibold'
                          : 'bg-blue-50 text-blue-600 border border-blue-200 font-semibold'
                        : dark
                          ? 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                    }`}
                  >
                    {icon}
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Bar (Exact PHP admin-dashboard.php) */}
        <header
          className={`h-16 shrink-0 px-4 sm:px-6 lg:px-8 backdrop-blur-md flex items-center justify-between sticky top-0 z-30 border-b ${
            dark ? 'bg-neutral-900/60 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <select
              value={tab}
              onChange={(e) => setTab(e.target.value as MainTab)}
              className={`lg:hidden px-3 py-1.5 rounded-lg border text-xs font-bold ${
                dark ? 'bg-neutral-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {navItems.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </select>
            <h1 className={`text-base sm:text-lg font-bold tracking-tight truncate ${dark ? 'text-white' : 'text-slate-900'}`}>
              {headingMap[tab]}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch Dark / Light Mode"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors cursor-pointer ${
                dark
                  ? 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {dark ? (
                <svg className="w-4 h-4 text-yellow-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
            <span
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs ${
                dark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {user.email}
            </span>
          </div>
        </header>

        {/* Mobile Horizontal Scrollable Mini-Sidebar Capsule (Exact PHP admin-dashboard.php) */}
        {(tab === 'home' || tab === 'footer') && (
          <div
            className={`lg:hidden sticky top-16 z-20 backdrop-blur-md border-b px-2.5 py-2 ${
              dark ? 'bg-slate-950/90 border-white/10' : 'bg-[#f1f5f9]/95 border-slate-200'
            }`}
          >
            <div className="overflow-x-auto">
              <div
                className={`inline-flex items-center gap-1 p-1 rounded-full border ${
                  dark ? 'bg-neutral-900 border-white/10' : 'bg-slate-200/80 border-slate-300'
                }`}
              >
                {tab === 'home'
                  ? (
                      [
                        ['overview', 'Sections & Stats'],
                        ['hero', 'Hero Banner'],
                        ['products', 'Products'],
                        ['services', 'Services'],
                        ['about', 'About Us'],
                        ['industries', 'Industries'],
                        ['works', 'Case Studies'],
                        ['contact', 'Contact'],
                      ] as const
                    ).map(([k, lbl]) => {
                      const act = homeSub === k;
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setHomeSub(k)}
                          className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                            act
                              ? dark
                                ? 'bg-yellow-300 text-neutral-950 shadow-sm'
                                : 'bg-white text-blue-600 shadow-sm'
                              : dark
                                ? 'text-slate-300 hover:text-white'
                                : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {lbl}
                        </button>
                      );
                    })
                  : (
                      [
                        ['footer', 'Footer'],
                        ['privacy-policy', 'Privacy Policy'],
                        ['terms-of-service', 'Terms'],
                        ['refund-policy', 'Refund Policy'],
                      ] as const
                    ).map(([k, lbl]) => {
                      const act = footerSub === k;
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setFooterSub(k)}
                          className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                            act
                              ? dark
                                ? 'bg-yellow-300 text-neutral-950 shadow-sm'
                                : 'bg-white text-blue-600 shadow-sm'
                              : dark
                                ? 'text-slate-300 hover:text-white'
                                : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {lbl}
                        </button>
                      );
                    })}
              </div>
            </div>
          </div>
        )}

        {/* Toast */}
        {toast && (
          <div
            className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl border ${
              toast.ok
                ? dark
                  ? 'bg-emerald-500/15 text-emerald-200 border-emerald-500/30 backdrop-blur-md'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : dark
                  ? 'bg-red-500/15 text-red-200 border-red-500/30 backdrop-blur-md'
                  : 'bg-red-50 text-red-800 border-red-200'
            }`}
          >
            {toast.msg}
          </div>
        )}

        <main className="flex-1 p-3 sm:p-6 lg:p-8 space-y-6 w-full">
          {loading ? (
            <div className="py-20 text-center text-sm text-slate-400">Loading workspace data...</div>
          ) : tab === 'dashboard' ? (
            <div className="space-y-6">
              {/* Welcome Card (Exact PHP) */}
              <div
                className={`rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                  dark ? 'bg-neutral-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                    Welcome to Addymize Admin
                  </h2>
                  <p className={`text-sm mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Manage your Home page sections, products, services, and incoming client leads.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTab('home');
                    setHomeSub('hero');
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                    dark
                      ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <span>Edit Home Page</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* 4 Stat Cards (Exact PHP) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: 'Active Home Sections', val: activeSectionsCount, cta: 'Manage Sections →', action: () => { setTab('home'); setHomeSub('overview'); } },
                  { label: 'Home Product Cards', val: homeProductsCount, cta: 'Edit Products →', action: () => setTab('products') },
                  { label: 'Home Service Cards', val: homeServicesCount, cta: 'Edit Services →', action: () => setTab('services') },
                  { label: 'Total Leads', val: leads.length, cta: 'View Leads →', action: () => setTab('leads') },
                ].map((kpi) => (
                  <button
                    key={kpi.label}
                    type="button"
                    onClick={kpi.action}
                    className={`text-left rounded-2xl border p-5 transition-colors cursor-pointer ${
                      dark
                        ? 'bg-neutral-900 border-white/10 hover:border-yellow-300/40'
                        : 'bg-white border-slate-200 hover:border-blue-400 shadow-sm'
                    }`}
                  >
                    <p className={`text-xs uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {kpi.label}
                    </p>
                    <p className={`text-3xl font-bold mt-2 ${dark ? 'text-white' : 'text-slate-900'}`}>
                      {kpi.val}
                    </p>
                    <p className={`text-xs mt-3 font-medium ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                      {kpi.cta}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : tab === 'home' ? (
            <HomeManager homeSub={homeSub} home={home} setHome={setHome} dark={dark} onSave={(label) => saveKey('home2_content', home, label)} />
          ) : tab === 'products' ? (
            <ProductsPageTab
              data={products}
              setData={setProducts}
              dark={dark}
              onSave={() => saveKey('products_page', products, 'Products Page')}
            />
          ) : tab === 'services' ? (
            <ServicesPageTab
              data={services}
              setData={setServices}
              dark={dark}
              onSave={() => saveKey('services_page', services, 'Services Page')}
            />
          ) : tab === 'about' ? (
            <AboutPageTab
              data={about}
              setData={setAbout}
              dark={dark}
              onSave={() => saveKey('about_page', about, 'About Page')}
            />
          ) : tab === 'blog' ? (
            <BlogManager
              blog={blog}
              onBlogChange={setBlog}
              onSavePage={() => saveKey('blog_page', blog, 'Blog Page')}
              dark={dark}
              notify={notify}
            />
          ) : tab === 'popup' ? (
            <PopupFormTab
              popup={popup}
              setPopup={setPopup}
              dark={dark}
              onSave={() => saveKey('popup_form', popup, 'Popup Form')}
            />
          ) : tab === 'leads' ? (
            <LeadsTab
              leads={leads}
              dark={dark}
              onUpdateLead={updateLead}
              onDeleteLead={deleteLead}
            />
          ) : tab === 'payments' ? (
            <PaymentsTab
              paySettings={paySettings}
              setPaySettings={setPaySettings}
              payments={payments}
              dark={dark}
              onSaveSettings={() => saveKey('payment_settings', paySettings, 'Payment Settings')}
              onDeletePayment={deletePayment}
            />
          ) : tab === 'footer' ? (
            <FooterAndLegalManager
              footer={footer}
              onFooterChange={setFooter}
              legal={legal}
              onLegalChange={setLegal}
              onSaveFooter={() => saveKey('site_footer', footer, 'Footer')}
              onSaveLegal={() => saveKey('legal_pages', legal, 'Legal Policies')}
              dark={dark}
              activeSub={footerSub}
              onSubChange={setFooterSub}
            />
          ) : tab === 'typography' ? (
            <TypographyStudio
              settings={settings}
              setSettings={setSettings}
              dark={dark}
              onSave={() => saveKey('site_settings', settings, 'Typography')}
            />
          ) : (
            <SettingsTab
              settings={settings}
              setSettings={setSettings}
              dark={dark}
              onSave={() => saveKey('site_settings', settings, 'Site Settings')}
            />
          )}
        </main>
      </div>
    </div>
  );
}
