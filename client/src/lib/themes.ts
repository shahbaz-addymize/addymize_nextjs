export interface BannerThemeMeta {
  label: string;
  className: string;
  light: boolean;
  swatch: string;
  inlineBg?: string;
}

export const BANNER_THEMES: Record<string, BannerThemeMeta> = {
  sky: {
    label: 'Sky Blue Gradient (Default)',
    className: 'bg-gradient-to-br from-[#6eb2f7] via-[#94c9fc] to-[#d4ebff]',
    light: false,
    swatch: 'linear-gradient(135deg, #6eb2f7, #d4ebff)',
  },
  white: {
    label: 'Pure White (Clean Light)',
    className: 'bg-gradient-to-br from-white via-slate-50 to-slate-100 border-b border-slate-200/80',
    light: true,
    swatch: 'linear-gradient(135deg, #ffffff, #e2e8f0)',
  },
  black: {
    label: 'Pure Black (Obsidian)',
    className: 'bg-gradient-to-br from-black via-neutral-950 to-neutral-900',
    light: false,
    swatch: 'linear-gradient(135deg, #000000, #262626)',
  },
  orange: {
    label: 'Vibrant Orange Gradient',
    className: 'bg-gradient-to-br from-orange-600 via-orange-500 to-amber-400',
    light: false,
    swatch: 'linear-gradient(135deg, #ea580c, #fbbf24)',
  },
  royal: {
    label: 'Royal Blue Gradient',
    className: 'bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500',
    light: false,
    swatch: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)',
  },
  dark: {
    label: 'Midnight Dark Slate',
    className: 'bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950',
    light: false,
    swatch: 'linear-gradient(135deg, #020617, #172554)',
  },
  emerald: {
    label: 'Teal Emerald Gradient',
    className: 'bg-gradient-to-br from-emerald-700 via-teal-600 to-sky-500',
    light: false,
    swatch: 'linear-gradient(135deg, #047857, #0ea5e9)',
  },
  purple: {
    label: 'Royal Purple & Violet',
    className: 'bg-gradient-to-br from-purple-700 via-violet-600 to-fuchsia-500',
    light: false,
    swatch: 'linear-gradient(135deg, #7e22ce, #d946ef)',
  },
  rose: {
    label: 'Sunset Coral & Rose',
    className: 'bg-gradient-to-br from-rose-600 via-pink-500 to-orange-400',
    light: false,
    swatch: 'linear-gradient(135deg, #e11d48, #fb923c)',
  },
  gold: {
    label: 'Warm Amber & Gold',
    className: 'bg-gradient-to-br from-amber-600 via-yellow-500 to-orange-400',
    light: false,
    swatch: 'linear-gradient(135deg, #d97706, #facc15)',
  },
  indigo: {
    label: 'Deep Indigo & Cyan',
    className: 'bg-gradient-to-br from-indigo-800 via-blue-700 to-cyan-500',
    light: false,
    swatch: 'linear-gradient(135deg, #3730a3, #06b6d4)',
  },
  rainbow: {
    label: 'Multicolor Aurora Gradient',
    className: 'bg-gradient-to-br from-fuchsia-600 via-indigo-500 to-emerald-400',
    light: false,
    swatch: 'linear-gradient(135deg, #c026d3, #6366f1, #34d399)',
  },
};

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 185;
}

export function getBannerTheme(key?: string): BannerThemeMeta {
  if (key && key.startsWith('custom:')) {
    const colors = key
      .slice('custom:'.length)
      .split(',')
      .map((c) => c.trim())
      .filter((c) => /^#[0-9a-fA-F]{6}$/.test(c));
    if (colors.length >= 2) {
      const grad = `linear-gradient(135deg, ${colors.join(', ')})`;
      const lightCount = colors.filter(isLightHex).length;
      return {
        label: 'Custom Gradient',
        className: '',
        light: lightCount === colors.length,
        swatch: grad,
        inlineBg: grad,
      };
    }
  }
  return BANNER_THEMES[key || 'sky'] || BANNER_THEMES.sky;
}
