'use client';

import { useRef, useState } from 'react';
import { uploadImage, resolveAssetUrl } from '@/lib/api';
import { BANNER_THEMES } from '@/lib/themes';
import { C_PRESETS, F_PRESETS, S_PRESETS, type TextStyleConfig } from '@/lib/textStyle';

export function BtnColorControl({
  label = 'Button Colors',
  bgValue,
  textValue,
  onBgChange,
  onTextChange,
  dark,
  defaultBg = '#e2ff3d',
  defaultText = '#000000',
}: {
  label?: string;
  bgValue?: string;
  textValue?: string;
  onBgChange: (val: string) => void;
  onTextChange: (val: string) => void;
  dark: boolean;
  defaultBg?: string;
  defaultText?: string;
}) {
  const hasAny = Boolean(bgValue || textValue);
  return (
    <div
      className={`flex flex-wrap items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
        dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <span className={`text-[11px] font-bold uppercase tracking-wider shrink-0 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
        {label}
      </span>
      <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 cursor-pointer">
        <span>BG</span>
        <input
          type="color"
          value={bgValue || defaultBg}
          onChange={(e) => onBgChange(e.target.value)}
          className="w-7 h-6 rounded border border-slate-500/30 bg-transparent cursor-pointer"
        />
      </label>
      <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 cursor-pointer">
        <span>Text</span>
        <input
          type="color"
          value={textValue || defaultText}
          onChange={(e) => onTextChange(e.target.value)}
          className="w-7 h-6 rounded border border-slate-500/30 bg-transparent cursor-pointer"
        />
      </label>
      {hasAny && (
        <button
          type="button"
          onClick={() => {
            onBgChange('');
            onTextChange('');
          }}
          className="text-[11px] font-bold text-rose-400 hover:underline cursor-pointer"
        >
          Reset
        </button>
      )}
    </div>
  );
}

export function TextStyleControl({
  value,
  onChange,
  dark,
  label = 'Style',
}: {
  value?: TextStyleConfig;
  onChange: (next: TextStyleConfig) => void;
  dark: boolean;
  label?: string;
}) {
  const v = value || {};
  const hasAny = Boolean(v.font || v.size || v.color);
  const fCode = F_PRESETS.find((p) => p.value === v.font)?.code || '';
  const sCode = S_PRESETS.find((p) => p.value === v.size)?.code || '';
  const cCode = C_PRESETS.find((p) => p.value.toLowerCase() === (v.color || '').toLowerCase())?.code || '';

  const selCls = `px-2 py-1 rounded-md border text-[11px] font-bold outline-none cursor-pointer ${
    dark
      ? 'bg-neutral-950 border-white/10 text-slate-200 focus:border-yellow-300'
      : 'bg-white border-slate-300 text-slate-800 focus:border-blue-600'
  }`;

  return (
    <div className="mt-1.5 inline-flex flex-wrap items-center gap-1.5" aria-label={`${label} quick selectors`}>
      {/* F Selector (Font) */}
      <select
        value={fCode}
        onChange={(e) => {
          const found = F_PRESETS.find((p) => p.code === e.target.value);
          onChange({ ...v, font: found ? found.value : '' });
        }}
        title="F = Font Family (check Typography tab legend)"
        className={selCls}
      >
        <option value="">F</option>
        {F_PRESETS.map((p) => (
          <option key={p.code} value={p.code}>
            {p.code}
          </option>
        ))}
      </select>

      {/* S Selector (Size) */}
      <select
        value={sCode}
        onChange={(e) => {
          const found = S_PRESETS.find((p) => p.code === e.target.value);
          onChange({ ...v, size: found ? found.value : '' });
        }}
        title="S = Font Size (check Typography tab legend)"
        className={selCls}
      >
        <option value="">S</option>
        {S_PRESETS.map((p) => (
          <option key={p.code} value={p.code}>
            {p.code}
          </option>
        ))}
      </select>

      {/* C Selector (Color) */}
      <select
        value={cCode}
        onChange={(e) => {
          const found = C_PRESETS.find((p) => p.code === e.target.value);
          onChange({ ...v, color: found ? found.value : '' });
        }}
        title="C = Text Color (check Typography tab legend)"
        className={selCls}
      >
        <option value="">C</option>
        {C_PRESETS.map((p) => (
          <option key={p.code} value={p.code}>
            {p.code}
          </option>
        ))}
      </select>

      {v.color && (
        <span
          className="w-4 h-4 rounded-full border border-white/25 shrink-0"
          style={{ backgroundColor: v.color }}
          title={v.color}
        />
      )}

      {hasAny && (
        <button
          type="button"
          onClick={() => onChange({})}
          className="text-[11px] font-bold text-rose-400 hover:underline px-1 cursor-pointer"
          title="Reset F/S/C"
        >
          ×
        </button>
      )}
    </div>
  );
}

export function SectionBgPicker({
  label = 'Section Background Color',
  value,
  onChange,
  dark,
}: {
  label?: string;
  value?: string;
  onChange: (next: string) => void;
  dark: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 ${
        dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/80 border-slate-200'
      }`}
    >
      <span className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
        {label}
      </span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value || '#f8fafc'}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border border-white/15 bg-transparent cursor-pointer shrink-0"
        />
        <input
          type="text"
          value={value || ''}
          placeholder="Default"
          onChange={(e) => onChange(e.target.value)}
          className={`w-24 px-2.5 py-1.5 rounded-lg border text-xs font-mono outline-none ${
            dark
              ? 'bg-neutral-950 border-white/10 text-white focus:border-yellow-300'
              : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] font-bold text-rose-400 hover:underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

export function Field({
  label,
  hint,
  dark,
  children,
}: {
  label: string;
  hint?: string;
  dark: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className={`text-xs font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
          {label}
        </label>
        {hint && <span className={`text-[11px] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function inputCls(dark: boolean) {
  return `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
    dark
      ? 'bg-neutral-950 border-white/10 text-white placeholder:text-slate-500 focus:border-yellow-300'
      : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-600'
  }`;
}

export function cardCls(dark: boolean) {
  return `rounded-2xl border p-5 sm:p-6 ${
    dark ? 'bg-neutral-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'
  }`;
}

export function ThemeSwatches({
  value,
  onChange,
  dark,
}: {
  value?: string;
  onChange: (themeKey: string) => void;
  dark: boolean;
}) {
  const activeKey = value || 'sky';
  const isCustom = activeKey.startsWith('custom:');
  const parsedCustom = isCustom
    ? activeKey
        .slice('custom:'.length)
        .split(',')
        .map((c) => c.trim())
        .filter((c) => /^#[0-9a-fA-F]{6}$/.test(c))
    : [];

  const c1 = parsedCustom[0] || '#0f172a';
  const c2 = parsedCustom[1] || '#2563eb';
  const c3 = parsedCustom[2] || '';

  const applyCustom = (next1: string, next2: string, next3: string) => {
    const parts = [next1, next2];
    if (next3 && /^#[0-9a-fA-F]{6}$/.test(next3)) parts.push(next3);
    onChange(`custom:${parts.join(',')}`);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {Object.entries(BANNER_THEMES).map(([key, meta]) => {
          const active = activeKey === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              title={meta.label}
              className={`group flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all cursor-pointer ${
                active
                  ? 'border-blue-500 ring-2 ring-blue-500/30'
                  : dark
                    ? 'border-slate-800 hover:border-slate-600'
                    : 'border-slate-200 hover:border-slate-400'
              }`}
            >
              <span
                className="w-full h-8 rounded-lg border border-black/10"
                style={{ background: meta.swatch }}
              />
              <span
                className={`text-[10px] font-semibold capitalize truncate w-full text-center ${
                  dark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {key}
              </span>
            </button>
          );
        })}
      </div>

      {/* Custom Multi-Color Gradient Combination Builder */}
      <div
        className={`rounded-xl border p-3.5 space-y-3 ${
          isCustom
            ? dark
              ? 'border-yellow-300/60 bg-yellow-300/5'
              : 'border-blue-500 bg-blue-50/40'
            : dark
              ? 'border-white/10 bg-neutral-950/60'
              : 'border-slate-200 bg-slate-50'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-slate-200' : 'text-slate-800'}`}>
            Custom Color Gradient Combination
          </span>
          {isCustom && (
            <button
              type="button"
              onClick={() => onChange('sky')}
              className="text-[10px] font-bold text-rose-400 hover:underline cursor-pointer"
            >
              Reset to Default
            </button>
          )}
        </div>

        <div
          className="h-9 w-full rounded-lg border border-black/10 shadow-inner"
          style={{
            background: `linear-gradient(135deg, ${c1}, ${c2}${c3 ? `, ${c3}` : ''})`,
          }}
        />

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 cursor-pointer">
            <span>Color 1</span>
            <input
              type="color"
              value={c1}
              onChange={(e) => applyCustom(e.target.value, c2, c3)}
              className="w-8 h-7 rounded border border-slate-500/30 bg-transparent cursor-pointer"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 cursor-pointer">
            <span>Color 2</span>
            <input
              type="color"
              value={c2}
              onChange={(e) => applyCustom(c1, e.target.value, c3)}
              className="w-8 h-7 rounded border border-slate-500/30 bg-transparent cursor-pointer"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 cursor-pointer">
            <span>Color 3</span>
            <input
              type="color"
              value={c3 || '#06b6d4'}
              onChange={(e) => applyCustom(c1, c2, e.target.value)}
              className="w-8 h-7 rounded border border-slate-500/30 bg-transparent cursor-pointer"
            />
          </label>
          {c3 && (
            <button
              type="button"
              onClick={() => applyCustom(c1, c2, '')}
              className="text-[10px] font-semibold text-slate-400 hover:text-rose-400 cursor-pointer"
            >
              Remove 3rd
            </button>
          )}
          {!isCustom && (
            <button
              type="button"
              onClick={() => applyCustom(c1, c2, c3)}
              className={`ml-auto px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                dark ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200' : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Use Custom
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ImageUploadInput({
  value,
  onChange,
  dark,
  placeholder = 'https://... or /images/...',
}: {
  value?: string;
  onChange: (url: string) => void;
  dark: boolean;
  placeholder?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      if (url) onChange(url);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const preview = resolveAssetUrl(value);

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputCls(dark)}
        />
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 border transition-colors cursor-pointer ${
            dark
              ? 'bg-yellow-300 border-yellow-300 text-neutral-950 hover:bg-yellow-200'
              : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </div>
      {preview && (
        <div className="flex items-center gap-3">
          <img
            src={preview}
            alt="Preview"
            className="h-12 w-20 object-cover rounded-lg border border-slate-500/20 bg-slate-800/30"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] font-semibold text-rose-500 hover:underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

export function SeoFields({
  seo,
  onChange,
  dark,
}: {
  seo?: Record<string, any>;
  onChange: (next: Record<string, any>) => void;
  dark: boolean;
}) {
  const s = seo || {};
  return (
    <div className={cardCls(dark)}>
      <h3 className={`text-sm font-bold mb-4 ${dark ? 'text-white' : 'text-slate-900'}`}>SEO Meta Tags</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Meta Title" dark={dark}>
          <input
            type="text"
            value={s.metaTitle || ''}
            onChange={(e) => onChange({ ...s, metaTitle: e.target.value })}
            className={inputCls(dark)}
          />
        </Field>
        <Field label="Meta Keywords" dark={dark}>
          <input
            type="text"
            value={s.metaKeywords || ''}
            onChange={(e) => onChange({ ...s, metaKeywords: e.target.value })}
            className={inputCls(dark)}
          />
        </Field>
        <div className="md:col-span-2">
          <Field label="Meta Description" dark={dark}>
            <textarea
              rows={2}
              value={s.metaDescription || ''}
              onChange={(e) => onChange({ ...s, metaDescription: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
        </div>
      </div>
    </div>
  );
}

export function HeroEditor({
  hero,
  onChange,
  dark,
}: {
  hero?: Record<string, any>;
  onChange: (next: Record<string, any>) => void;
  dark: boolean;
}) {
  const h = hero || {};
  return (
    <div className={`${cardCls(dark)} space-y-4`}>
      <div className="flex items-center justify-between">
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Banner / Hero Section</h3>
        <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={h.enabled !== false}
            onChange={(e) => onChange({ ...h, enabled: e.target.checked })}
            className="w-4 h-4 accent-blue-600"
          />
          <span className={dark ? 'text-slate-300' : 'text-slate-700'}>Enabled</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Field label="Heading" dark={dark}>
            <input
              type="text"
              value={h.heading || ''}
              onChange={(e) => onChange({ ...h, heading: e.target.value })}
              className={inputCls(dark)}
            />
            <TextStyleControl
              label="Heading"
              value={h.headingStyle}
              onChange={(headingStyle) => onChange({ ...h, headingStyle })}
              dark={dark}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Subheading" dark={dark}>
            <textarea
              rows={2}
              value={h.subheading || ''}
              onChange={(e) => onChange({ ...h, subheading: e.target.value })}
              className={inputCls(dark)}
            />
            <TextStyleControl
              label="Subheading"
              value={h.subheadingStyle}
              onChange={(subheadingStyle) => onChange({ ...h, subheadingStyle })}
              dark={dark}
            />
          </Field>
        </div>
        <Field label="CTA Button Text" dark={dark}>
          <input
            type="text"
            value={h.ctaText || ''}
            onChange={(e) => onChange({ ...h, ctaText: e.target.value })}
            className={inputCls(dark)}
          />
        </Field>
        <Field label="CTA Button URL" dark={dark}>
          <input
            type="text"
            value={h.ctaUrl || ''}
            onChange={(e) => onChange({ ...h, ctaUrl: e.target.value })}
            className={inputCls(dark)}
          />
        </Field>
        <div className="md:col-span-2">
          <Field label="Banner Color Theme" dark={dark}>
            <ThemeSwatches
              value={h.bgTheme}
              onChange={(bgTheme) => onChange({ ...h, bgTheme })}
              dark={dark}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Banner Background Image (Upload or URL)" dark={dark}>
            <ImageUploadInput
              value={h.bgImage}
              onChange={(bgImage) => onChange({ ...h, bgImage })}
              dark={dark}
              placeholder="Optional banner background image..."
            />
          </Field>
        </div>
      </div>
    </div>
  );
}
