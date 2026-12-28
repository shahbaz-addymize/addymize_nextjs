import type { CSSProperties } from 'react';

export interface TextStyleConfig {
  font?: string;
  size?: string;
  weight?: string;
  color?: string;
}

export interface TypographyElementDef {
  num: number;
  key: string;
  group: string;
  label: string;
  selector: string;
  sample: string;
  darkPreview?: boolean;
}

export const FONT_OPTIONS = [
  'Inter',
  'Poppins',
  'Plus Jakarta Sans',
  'Montserrat',
  'DM Sans',
  'Outfit',
  'Manrope',
  'Roboto',
  'Lato',
  'Playfair Display',
];

export const F_PRESETS: { code: string; value: string }[] = FONT_OPTIONS.map((font, i) => ({
  code: `F${i + 1}`,
  value: font,
}));

export const S_PRESETS: { code: string; value: string }[] = [
  '12px',
  '14px',
  '16px',
  '18px',
  '20px',
  '24px',
  '28px',
  '32px',
  '36px',
  '42px',
  '48px',
  '56px',
  '64px',
].map((sz, i) => ({ code: `S${i + 1}`, value: sz }));

export const C_PRESETS: { code: string; value: string; name: string }[] = [
  { code: 'C1', value: '#0f172a', name: 'Dark Slate' },
  { code: 'C2', value: '#334155', name: 'Body Slate' },
  { code: 'C3', value: '#ffffff', name: 'White' },
  { code: 'C4', value: '#2563eb', name: 'Royal Blue' },
  { code: 'C5', value: '#0284c7', name: 'Sky Blue' },
  { code: 'C6', value: '#e2ff3d', name: 'Neon Lime' },
  { code: 'C7', value: '#f59e0b', name: 'Amber' },
  { code: 'C8', value: '#e11d48', name: 'Rose' },
  { code: 'C9', value: '#10b981', name: 'Emerald' },
  { code: 'C10', value: '#7c3aed', name: 'Violet' },
];

export const SIZE_OPTIONS = [
  '10px',
  '11px',
  '12px',
  '13px',
  '14px',
  '15px',
  '16px',
  '18px',
  '20px',
  '22px',
  '24px',
  '28px',
  '32px',
  '36px',
  '42px',
  '48px',
  '56px',
  '64px',
];

export const WEIGHT_OPTIONS = [
  { value: '400', label: '400 Regular' },
  { value: '500', label: '500 Medium' },
  { value: '600', label: '600 SemiBold' },
  { value: '700', label: '700 Bold' },
  { value: '800', label: '800 ExtraBold' },
];

export const TYPOGRAPHY_ELEMENTS: TypographyElementDef[] = [
  // Navbar
  { num: 1, key: 'navLinks', group: 'Navbar', label: 'Menu Links (Home, Products, Services...)', selector: '.site-typography-root header nav a', sample: 'Home   Products   Services   About   Blog', darkPreview: true },
  { num: 2, key: 'navCta', group: 'Navbar', label: 'Navbar Contact Button Text', selector: '.site-typography-root header [data-open-popup] span:first-child', sample: 'Contact' },

  // Home Hero
  { num: 3, key: 'homeHeroH1', group: 'Home Hero', label: 'Home Hero Main Heading (H1)', selector: '.site-typography-root main > section:first-child h1', sample: 'Innovative web solutions for a digital future', darkPreview: true },
  { num: 4, key: 'homeHeroSub', group: 'Home Hero', label: 'Home Hero Subheading', selector: '.site-typography-root main > section:first-child p', sample: 'High-speed UI/UX design, modular engineering, and scalable digital growth.', darkPreview: true },
  { num: 5, key: 'homeHeroBtn1', group: 'Home Hero', label: 'Home Hero Primary Button', selector: '.site-typography-root main > section:first-child a[data-open-popup]', sample: 'ORDER NOW ↗' },
  { num: 6, key: 'homeHeroBtn2', group: 'Home Hero', label: 'Home Hero Secondary Button', selector: '.site-typography-root main > section:first-child a[href^="#"]:not([data-open-popup])', sample: 'ABOUT TECHNOLOGY', darkPreview: true },
  { num: 7, key: 'heroFeatTitle', group: 'Home Hero', label: 'Hero Accordion Card Titles', selector: '.site-typography-root main > section:first-child article h3', sample: 'TrackoLab CRM & Sales Management', darkPreview: true },
  { num: 8, key: 'heroFeatText', group: 'Home Hero', label: 'Hero Accordion Card Text', selector: '.site-typography-root main > section:first-child article p', sample: 'Manage leads, track sales, automate follow-ups.', darkPreview: true },

  // Sections & Headings
  { num: 9, key: 'sectionH2', group: 'Sections', label: 'All Section Headings (H2)', selector: '.site-typography-root main section h2', sample: 'Our Digital Products' },
  { num: 10, key: 'sectionH3', group: 'Sections', label: 'All Sub-Section Headings (H3)', selector: '.site-typography-root main section h3', sample: 'Custom Web Development' },
  { num: 11, key: 'sectionP', group: 'Sections', label: 'All Body Paragraphs & List Items', selector: '.site-typography-root main p, .site-typography-root main li', sample: 'We partner with startups and growing businesses to design and scale digital products.' },
  { num: 12, key: 'siteLinks', group: 'Sections', label: 'Plain Text Links', selector: '.site-typography-root main a:not([class*="bg-"])', sample: 'Learn More →' },

  // Cards & Industries
  { num: 13, key: 'cardTag', group: 'Cards', label: 'Product / Service Card Tag Label', selector: '.site-typography-root #services a[data-open-popup] span:first-child', sample: 'CRM SUITE', darkPreview: true },
  { num: 14, key: 'cardTitle', group: 'Cards', label: 'Product / Service Card Title', selector: '.site-typography-root #services a[data-open-popup] h3', sample: 'Addymize CRM Pro', darkPreview: true },
  { num: 15, key: 'cardDesc', group: 'Cards', label: 'Product / Service Card Description', selector: '.site-typography-root #services a[data-open-popup] p', sample: 'Manage leads, automate follow-ups, and track sales pipelines.', darkPreview: true },
  { num: 16, key: 'indTitle', group: 'Cards', label: 'Industries Card Title', selector: '.site-typography-root #industries h3', sample: 'Real Estate' },
  { num: 17, key: 'indDesc', group: 'Cards', label: 'Industries Card Description', selector: '.site-typography-root #industries p', sample: 'Property listing portals, lead CRMs, and builder websites.' },

  // Footer
  { num: 18, key: 'footerHeading', group: 'Footer', label: 'Footer Column Headings', selector: '.site-typography-root footer h3, .site-typography-root footer h4', sample: 'Products   Services   Company', darkPreview: true },
  { num: 19, key: 'footerText', group: 'Footer', label: 'Footer Links & Copyright Text', selector: '.site-typography-root footer a, .site-typography-root footer p', sample: '© 2026 Addymize Web Solutions. All rights reserved.', darkPreview: true },
];

export function toInlineTextStyle(cfg?: TextStyleConfig | null): CSSProperties {
  if (!cfg || typeof cfg !== 'object') return {};
  const style: CSSProperties = {};
  if (cfg.font && cfg.font !== 'default') {
    style.fontFamily = `"${cfg.font}", var(--font-inter), sans-serif`;
  }
  if (cfg.size && cfg.size !== 'default') {
    style.fontSize = cfg.size;
  }
  if (cfg.weight) {
    style.fontWeight = Number(cfg.weight) || cfg.weight;
  }
  if (cfg.color && cfg.color.trim()) {
    style.color = cfg.color.trim();
  }
  return style;
}

export function buildGoogleFontsUrl(configs: (TextStyleConfig | undefined | null)[]): string {
  const unique = Array.from(
    new Set(
      configs
        .map((c) => (c?.font || '').trim())
        .filter((f) => f && f.toLowerCase() !== 'default' && f.toLowerCase() !== 'inter')
    )
  );
  if (!unique.length) return '';
  const families = unique
    .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;500;600;700;800`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export interface SectionBgDef {
  code: string;
  key: string;
  label: string;
  selector: string;
}

export const SECTION_BG_ELEMENTS: SectionBgDef[] = [
  { code: 'B1', key: 'bodyBg', label: 'Whole Page Background', selector: '.site-typography-root' },
  { code: 'B2', key: 'navbarBg', label: 'Navbar (When Scrolled)', selector: '.site-typography-root #main-navbar.bg-white\\/95' },
  { code: 'B3', key: 'aboutBg', label: 'About Us Section (#about)', selector: '.site-typography-root #about' },
  { code: 'B4', key: 'productsServicesBg', label: 'Products & Services Section (#services)', selector: '.site-typography-root #services' },
  { code: 'B5', key: 'industriesBg', label: 'Industries Section (#industries)', selector: '.site-typography-root #industries' },
  { code: 'B6', key: 'worksBg', label: 'Case Studies Section (#case-studies)', selector: '.site-typography-root #case-studies, .site-typography-root #works' },
  { code: 'B7', key: 'contactBg', label: 'Contact / Quote Section (#get-a-quote)', selector: '.site-typography-root #get-a-quote' },
  { code: 'B8', key: 'footerBg', label: 'Footer Background', selector: '.site-typography-root footer' },
];

export function buildSectionBgCss(bgMap?: Record<string, string> | null): string {
  if (!bgMap || typeof bgMap !== 'object') return '';
  const rules: string[] = [];
  for (const sec of SECTION_BG_ELEMENTS) {
    const color = (bgMap[sec.key] || '').trim();
    if (!color) continue;
    rules.push(`${sec.selector} { background-color: ${color} !important; background-image: none !important; }`);
  }
  return rules.join('\n');
}

export function buildTypographyCss(map?: Record<string, TextStyleConfig> | null): {
  css: string;
  fontUrl: string;
} {
  if (!map || typeof map !== 'object') return { css: '', fontUrl: '' };
  const rules: string[] = [];
  const cfgs: TextStyleConfig[] = [];

  for (const el of TYPOGRAPHY_ELEMENTS) {
    const cfg = map[el.key];
    if (!cfg || typeof cfg !== 'object') continue;
    cfgs.push(cfg);
    const decls: string[] = [];
    if (cfg.font && cfg.font !== 'default') {
      decls.push(`font-family: "${cfg.font}", var(--font-inter), sans-serif !important;`);
    }
    if (cfg.size && cfg.size !== 'default') {
      decls.push(`font-size: ${cfg.size} !important;`);
    }
    if (cfg.weight) {
      decls.push(`font-weight: ${cfg.weight} !important;`);
    }
    if (cfg.color && cfg.color.trim()) {
      decls.push(`color: ${cfg.color.trim()} !important;`);
    }
    if (decls.length > 0) {
      rules.push(`${el.selector} { ${decls.join(' ')} }`);
    }
  }

  return {
    css: rules.join('\n'),
    fontUrl: buildGoogleFontsUrl(cfgs),
  };
}
