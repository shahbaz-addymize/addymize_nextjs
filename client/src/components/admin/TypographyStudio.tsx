'use client';

import { useMemo, useState } from 'react';
import {
  C_PRESETS,
  FONT_OPTIONS,
  F_PRESETS,
  SECTION_BG_ELEMENTS,
  SIZE_OPTIONS,
  S_PRESETS,
  TYPOGRAPHY_ELEMENTS,
  WEIGHT_OPTIONS,
  buildGoogleFontsUrl,
  type TextStyleConfig,
} from '@/lib/textStyle';
import { cardCls, inputCls } from './AdminUI';

export default function TypographyStudio({
  settings,
  setSettings,
  dark,
  onSave,
}: {
  settings: Record<string, any>;
  setSettings: (next: Record<string, any>) => void;
  dark: boolean;
  onSave: () => void;
}) {
  const map: Record<string, TextStyleConfig> = settings.typographyMap || {};
  const [selectedKey, setSelectedKey] = useState<string>(TYPOGRAPHY_ELEMENTS[0].key);
  const [search, setSearch] = useState('');

  const selected = TYPOGRAPHY_ELEMENTS.find((e) => e.key === selectedKey) || TYPOGRAPHY_ELEMENTS[0];
  const current: TextStyleConfig = map[selected.key] || {};

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return TYPOGRAPHY_ELEMENTS;
    return TYPOGRAPHY_ELEMENTS.filter(
      (el) =>
        `#${el.num}`.includes(q) ||
        el.label.toLowerCase().includes(q) ||
        el.group.toLowerCase().includes(q)
    );
  }, [search]);

  const customizedCount = TYPOGRAPHY_ELEMENTS.filter((el) => {
    const c = map[el.key];
    return c && (c.font || c.size || c.weight || c.color);
  }).length;

  const updateCurrent = (patch: Partial<TextStyleConfig>) => {
    const nextCfg = { ...current, ...patch };
    setSettings({
      ...settings,
      typographyMap: { ...map, [selected.key]: nextCfg },
    });
  };

  const resetCurrent = () => {
    const nextMap = { ...map };
    delete nextMap[selected.key];
    setSettings({ ...settings, typographyMap: nextMap });
  };

  const resetAll = () => {
    if (!window.confirm('Reset ALL numbered text styles back to website defaults?')) return;
    setSettings({ ...settings, typographyMap: {} });
  };

  const previewFontUrl = buildGoogleFontsUrl([current]);

  return (
    <div className="space-y-6 w-full">
      {previewFontUrl && <link rel="stylesheet" href={previewFontUrl} />}

      {/* Header */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Typography &amp; Color Studio ({customizedCount}/{TYPOGRAPHY_ELEMENTS.length} Customized)
          </h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Select any numbered element below to control its exact font family, size, weight, and color across the entire website.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={resetAll}
            className={`px-4 py-2 rounded-full border text-xs font-semibold cursor-pointer ${
              dark
                ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Reset All
          </button>
          <button
            type="button"
            onClick={onSave}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              dark
                ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Save Typography
          </button>
        </div>
      </div>

      {/* Compact F / S / C Number Legend Card */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Quick Code Legend (F = Font · S = Size · C = Color)
          </h3>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Use these short codes on any input&apos;s compact <strong>F / S / C</strong> selector across the Admin Panel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          {/* F Codes */}
          <div className={`rounded-xl border p-3.5 space-y-2 ${dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[11px] font-extrabold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
              F — Fonts
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {F_PRESETS.map((p) => (
                <div key={p.code} className="flex items-center gap-1.5 truncate">
                  <span className={`font-mono font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{p.code}:</span>
                  <span className={`truncate ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{p.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* S Codes */}
          <div className={`rounded-xl border p-3.5 space-y-2 ${dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[11px] font-extrabold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
              S — Sizes
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {S_PRESETS.map((p) => (
                <div key={p.code} className="flex items-center gap-1">
                  <span className={`font-mono font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{p.code}:</span>
                  <span className={dark ? 'text-slate-300' : 'text-slate-600'}>{p.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* C Codes */}
          <div className={`rounded-xl border p-3.5 space-y-2 ${dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
            <p className={`text-[11px] font-extrabold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
              C — Colors
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {C_PRESETS.map((p) => (
                <div key={p.code} className="flex items-center gap-1.5 truncate">
                  <span
                    className="w-3 h-3 rounded-full border border-white/25 shrink-0"
                    style={{ backgroundColor: p.value }}
                  />
                  <span className={`font-mono font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{p.code}:</span>
                  <span className={`truncate ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Single Unified Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Numbered Element Legend (#1 - #19) */}
        <div className={`lg:col-span-5 ${cardCls(dark)} p-4 space-y-3`}>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search #number, page, or element..."
            className={inputCls(dark)}
          />
          <div className="max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
            {filtered.map((el) => {
              const active = el.key === selected.key;
              const c = map[el.key];
              const isCustom = Boolean(c && (c.font || c.size || c.weight || c.color));
              return (
                <button
                  key={el.key}
                  type="button"
                  onClick={() => setSelectedKey(el.key)}
                  className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? dark
                        ? 'bg-yellow-300/15 border-yellow-300/50 text-white'
                        : 'bg-blue-50 border-blue-400 text-slate-900'
                      : dark
                        ? 'bg-neutral-950/60 border-white/10 text-slate-300 hover:border-white/25'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <span
                    className={`w-8 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      active
                        ? dark
                          ? 'bg-yellow-300 text-neutral-950'
                          : 'bg-blue-600 text-white'
                        : dark
                          ? 'bg-white/10 text-slate-300'
                          : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    #{el.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold truncate">{el.label}</p>
                    <p className={`text-[10px] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {el.group}
                      {isCustom ? ' • Custom' : ''}
                    </p>
                  </div>
                  {c?.color && (
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: c.color }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Single Style Editor + Live Preview */}
        <div className={`lg:col-span-7 ${cardCls(dark)} space-y-5`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-2 ${
                  dark ? 'bg-yellow-300 text-neutral-950' : 'bg-blue-600 text-white'
                }`}
              >
                #{selected.num} · {selected.group}
              </span>
              <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                {selected.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={resetCurrent}
              className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/25 cursor-pointer"
            >
              Reset #{selected.num}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                Font Family
              </label>
              <select
                value={current.font || ''}
                onChange={(e) => updateCurrent({ font: e.target.value })}
                className={inputCls(dark)}
              >
                <option value="">Default (Website Font)</option>
                {FONT_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                Font Size
              </label>
              <select
                value={current.size || ''}
                onChange={(e) => updateCurrent({ size: e.target.value })}
                className={inputCls(dark)}
              >
                <option value="">Default Size</option>
                {SIZE_OPTIONS.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                Font Weight
              </label>
              <select
                value={current.weight || ''}
                onChange={(e) => updateCurrent({ weight: e.target.value })}
                className={inputCls(dark)}
              >
                <option value="">Default Weight</option>
                {WEIGHT_OPTIONS.map((w) => (
                  <option key={w.value} value={w.value}>
                    {w.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                Text Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={current.color || (selected.darkPreview ? '#ffffff' : '#0f172a')}
                  onChange={(e) => updateCurrent({ color: e.target.value })}
                  className="w-11 h-10 rounded-lg border border-white/15 bg-transparent cursor-pointer shrink-0"
                />
                <input
                  type="text"
                  value={current.color || ''}
                  placeholder="Default"
                  onChange={(e) => updateCurrent({ color: e.target.value })}
                  className={`${inputCls(dark)} font-mono`}
                />
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="space-y-2 pt-2">
            <p className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Live Preview
            </p>
            <div
              className={`rounded-2xl border p-6 min-h-[110px] flex items-center ${
                selected.darkPreview
                  ? 'bg-gradient-to-br from-emerald-800 via-teal-700 to-sky-700 border-white/15 text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <span
                style={{
                  fontFamily: current.font ? `"${current.font}", sans-serif` : undefined,
                  fontSize: current.size || '24px',
                  fontWeight: current.weight ? Number(current.weight) : 700,
                  color: current.color || (selected.darkPreview ? '#ffffff' : '#0f172a'),
                  lineHeight: 1.25,
                }}
              >
                {selected.sample}
              </span>
            </div>
          </div>

          <p className={`text-[11px] font-mono ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
            CSS Selector: {selected.selector}
          </p>
        </div>
      </div>

      {/* Section Background Color Controls (B1 - B8) */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Section Background Colors (B1–B{SECTION_BG_ELEMENTS.length})
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Control the background color of any section across the website. Leave blank to keep default.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSettings({ ...settings, sectionBgMap: {} })}
              className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold cursor-pointer ${
                dark
                  ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Reset All BG
            </button>
            <button
              type="button"
              onClick={onSave}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider cursor-pointer ${
                dark
                  ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Save BG Colors
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SECTION_BG_ELEMENTS.map((sec) => {
            const bgMap: Record<string, string> = settings.sectionBgMap || {};
            const val = bgMap[sec.key] || '';
            return (
              <div
                key={sec.key}
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold truncate ${dark ? 'text-slate-200' : 'text-slate-800'}`}>
                    <span className={`font-mono mr-1.5 ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                      {sec.code}
                    </span>
                    {sec.label}
                  </span>
                  {val && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...bgMap };
                        delete next[sec.key];
                        setSettings({ ...settings, sectionBgMap: next });
                      }}
                      className="text-[10px] font-bold text-rose-400 hover:underline cursor-pointer shrink-0"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={val || '#ffffff'}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        sectionBgMap: { ...bgMap, [sec.key]: e.target.value },
                      })
                    }
                    className="w-10 h-9 rounded-lg border border-white/15 bg-transparent cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={val}
                    placeholder="Default"
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        sectionBgMap: { ...bgMap, [sec.key]: e.target.value },
                      })
                    }
                    className={`${inputCls(dark)} py-1.5 text-xs font-mono`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
