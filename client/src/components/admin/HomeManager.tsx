'use client';

import { BtnColorControl, Field, ImageUploadInput, SectionBgPicker, SeoFields, TextStyleControl, ThemeSwatches, cardCls, inputCls } from './AdminUI';
import { resolveAssetUrl } from '@/lib/api';

export type HomeSubTab =
  | 'overview'
  | 'hero'
  | 'products'
  | 'services'
  | 'about'
  | 'industries'
  | 'works'
  | 'contact';

const HERO_3D_PRESETS = [
  { label: 'Glass Rings (CRM / HRMS)', url: '/images/hero2-centerpiece-clean.png' },
  { label: 'Geometric Blocks', url: '/images/hero2-centerpiece-blocks.png' },
  { label: 'Addymize 3D Logo', url: '/images/hero2-centerpiece-logo3d.png?v=6' },
];

const CARD_COLOR_THEMES = [
  { label: 'Midnight Sky', cardBg: 'from-slate-950 via-sky-900 to-cyan-700', orbTop: 'from-sky-300/30 to-transparent', orbBottom: 'from-cyan-400/35 via-sky-300/10 to-transparent' },
  { label: 'Sunset Coral', cardBg: 'from-orange-400 via-rose-500 to-indigo-950', orbTop: 'from-amber-200/35 to-transparent', orbBottom: 'from-rose-400/40 via-white/10 to-transparent' },
  { label: 'Royal Violet', cardBg: 'from-indigo-950 via-violet-800 to-sky-500', orbTop: 'from-violet-300/30 to-transparent', orbBottom: 'from-sky-300/35 via-white/10 to-transparent' },
  { label: 'Emerald Teal', cardBg: 'from-emerald-950 via-teal-800 to-cyan-600', orbTop: 'from-emerald-300/30 to-transparent', orbBottom: 'from-teal-300/35 via-white/10 to-transparent' },
  { label: 'Berry Fuchsia', cardBg: 'from-rose-500 via-fuchsia-700 to-slate-950', orbTop: 'from-amber-200/30 to-transparent', orbBottom: 'from-pink-400/35 via-white/10 to-transparent' },
  { label: 'Ocean Blue', cardBg: 'from-slate-900 via-blue-900 to-sky-500', orbTop: 'from-sky-200/30 to-transparent', orbBottom: 'from-blue-400/35 via-white/10 to-transparent' },
  { label: 'Warm Amber', cardBg: 'from-amber-500 via-orange-600 to-stone-950', orbTop: 'from-yellow-200/35 to-transparent', orbBottom: 'from-orange-400/35 via-white/10 to-transparent' },
  { label: 'Deep Teal', cardBg: 'from-cyan-950 via-teal-700 to-emerald-500', orbTop: 'from-cyan-200/30 to-transparent', orbBottom: 'from-emerald-300/35 via-white/10 to-transparent' },
];

const INDUSTRY_THEMES = [
  { label: 'Fresh Mint', cls: 'bg-emerald-50/75 border-emerald-200/80 hover:border-emerald-400' },
  { label: 'Warm Amber', cls: 'bg-amber-50/80 border-amber-200/80 hover:border-amber-400' },
  { label: 'Soft Rose', cls: 'bg-rose-50/80 border-rose-200/80 hover:border-rose-400' },
  { label: 'Light Green', cls: 'bg-green-50/75 border-green-200/80 hover:border-green-400' },
  { label: 'Soft Violet', cls: 'bg-violet-50/80 border-violet-200/80 hover:border-violet-400' },
];

function SaveBtn({ label, dark, onClick }: { label: string; dark: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
        dark
          ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
    >
      {label}
    </button>
  );
}

export default function HomeManager({
  homeSub,
  home,
  setHome,
  dark,
  onSave,
}: {
  homeSub: HomeSubTab;
  home: Record<string, any>;
  setHome: (next: Record<string, any>) => void;
  dark: boolean;
  onSave: (label: string) => void;
}) {
  const heroObj = home.hero || {};
  const features: any[] = heroObj.features || [];
  const industriesObj = home.industries || {};
  const industriesList: any[] = industriesObj.industries || [];
  const aboutObj = home.about || {};
  const pillars: any[] = aboutObj.pillars || [];
  const worksObj = home.works || {};
  const categories: any[] = worksObj.categories || [];

  const getItems = (key: 'products' | 'services'): any[] =>
    Array.isArray(home[key]) ? home[key] : home[key]?.items || [];

  const setItems = (key: 'products' | 'services', nextArr: any[]) => {
    setHome({
      ...home,
      [key]: Array.isArray(home[key]) ? nextArr : { ...(home[key] || {}), items: nextArr },
    });
  };

  if (homeSub === 'overview') {
    const enabledMap = home.sectionsEnabled || home.sections || {};
    return (
      <div className="space-y-6 w-full">
        <div className={`${cardCls(dark)} space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                Home Page Sections Control
              </h3>
              <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                Show or hide any Home page section in one click.
              </p>
            </div>
            <SaveBtn label="Save Changes" dark={dark} onClick={() => onSave('Home Sections')} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { key: 'banner', title: 'Hero Banner', desc: 'Sky-blue 3D centerpiece hero & 3 accordion cards' },
              { key: 'stats', title: 'Trust Stats Strip', desc: '4 key metrics bar overlapping the hero banner' },
              { key: 'about', title: 'About Us (What We Do)', desc: 'Company overview, 4 capability cards & team image' },
              { key: 'products', title: 'Launched Products', desc: '4 product showcase cards' },
              { key: 'services', title: 'Our Services', desc: '4 service showcase cards' },
            ].map((sec) => (
              <label
                key={sec.key}
                className={`flex items-start justify-between gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                  dark
                    ? 'bg-neutral-950/60 border-white/10 hover:border-yellow-300/40'
                    : 'bg-slate-50/70 border-slate-200 hover:border-blue-400'
                }`}
              >
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{sec.title}</p>
                  <p className={`text-xs mt-1 leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{sec.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={enabledMap[sec.key] !== false}
                  onChange={(e) => setHome({ ...home, sectionsEnabled: { ...enabledMap, [sec.key]: e.target.checked } })}
                  className={`mt-0.5 w-4 h-4 shrink-0 ${dark ? 'accent-yellow-300' : 'accent-blue-600'}`}
                />
              </label>
            ))}
          </div>
        </div>

        <div className={`${cardCls(dark)} space-y-4`}>
          <div>
            <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Trust Stats Strip</h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Edit stats numbers, labels, and card colors.</p>
          </div>
          <SectionBgPicker
            label="Stats Section Background"
            value={home.statsBg}
            onChange={(statsBg) => setHome({ ...home, statsBg })}
            dark={dark}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(home.stats || []).map((st: any, i: number) => {
              const hasCustomColor = Boolean(st.customBg || st.customValueColor || st.customLabelColor);
              return (
                <div
                  key={i}
                  className={`rounded-xl border p-4 space-y-3 ${
                    dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/60 border-slate-200'
                  }`}
                >
                  <Field label="Value" dark={dark}>
                    <input
                      type="text"
                      value={st.value || ''}
                      onChange={(e) => {
                        const next = [...(home.stats || [])];
                        next[i] = { ...next[i], value: e.target.value };
                        setHome({ ...home, stats: next });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>
                  <Field label="Label" dark={dark}>
                    <input
                      type="text"
                      value={st.label || ''}
                      onChange={(e) => {
                        const next = [...(home.stats || [])];
                        next[i] = { ...next[i], label: e.target.value };
                        setHome({ ...home, stats: next });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>
                  <div className={`pt-2 border-t space-y-2 ${dark ? 'border-white/10' : 'border-slate-200'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Card Colors
                      </span>
                      {hasCustomColor && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...(home.stats || [])];
                            next[i] = { ...next[i], customBg: '', customValueColor: '', customLabelColor: '' };
                            setHome({ ...home, stats: next });
                          }}
                          className="text-[10px] font-bold text-rose-400 hover:underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 cursor-pointer">
                        <span>BG</span>
                        <input
                          type="color"
                          value={st.customBg || '#ffedd5'}
                          onChange={(e) => {
                            const next = [...(home.stats || [])];
                            next[i] = { ...next[i], customBg: e.target.value };
                            setHome({ ...home, stats: next });
                          }}
                          className="w-6 h-5 rounded border border-slate-500/30 bg-transparent cursor-pointer"
                        />
                      </label>
                      <label className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 cursor-pointer">
                        <span>Num</span>
                        <input
                          type="color"
                          value={st.customValueColor || '#ea580c'}
                          onChange={(e) => {
                            const next = [...(home.stats || [])];
                            next[i] = { ...next[i], customValueColor: e.target.value };
                            setHome({ ...home, stats: next });
                          }}
                          className="w-6 h-5 rounded border border-slate-500/30 bg-transparent cursor-pointer"
                        />
                      </label>
                      <label className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 cursor-pointer">
                        <span>Lbl</span>
                        <input
                          type="color"
                          value={st.customLabelColor || '#1e293b'}
                          onChange={(e) => {
                            const next = [...(home.stats || [])];
                            next[i] = { ...next[i], customLabelColor: e.target.value };
                            setHome({ ...home, stats: next });
                          }}
                          className="w-6 h-5 rounded border border-slate-500/30 bg-transparent cursor-pointer"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <SeoFields seo={home.seo} onChange={(seo) => setHome({ ...home, seo })} dark={dark} />
      </div>
    );
  }

  if (homeSub === 'hero') {
    return (
      <div className="space-y-6 w-full">
        {/* Card 1: Hero Banner Content & 3D Image */}
        <div className={`${cardCls(dark)} space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                Hero Banner Content &amp; 3D Image
              </h3>
              <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                Update headline, CTA buttons, and center 3D image.
              </p>
            </div>
            <SaveBtn label="Save Hero" dark={dark} onClick={() => onSave('Hero Banner')} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left fields */}
            <div className="lg:col-span-7 space-y-4">
              <Field label="Heading" dark={dark}>
                <input
                  type="text"
                  value={heroObj.heading || ''}
                  onChange={(e) => setHome({ ...home, hero: { ...heroObj, heading: e.target.value } })}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Heading"
                  value={heroObj.headingStyle}
                  onChange={(headingStyle) => setHome({ ...home, hero: { ...heroObj, headingStyle } })}
                  dark={dark}
                />
              </Field>
              <Field label="Subheading" dark={dark}>
                <textarea
                  rows={3}
                  value={heroObj.subheading || ''}
                  onChange={(e) => setHome({ ...home, hero: { ...heroObj, subheading: e.target.value } })}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Subheading"
                  value={heroObj.subheadingStyle}
                  onChange={(subheadingStyle) => setHome({ ...home, hero: { ...heroObj, subheadingStyle } })}
                  dark={dark}
                />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Primary Button" dark={dark}>
                  <input
                    type="text"
                    value={heroObj.primaryCta?.label || ''}
                    onChange={(e) =>
                      setHome({ ...home, hero: { ...heroObj, primaryCta: { ...(heroObj.primaryCta || {}), label: e.target.value } } })
                    }
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Primary Link" dark={dark}>
                  <input
                    type="text"
                    value={heroObj.primaryCta?.href || ''}
                    onChange={(e) =>
                      setHome({ ...home, hero: { ...heroObj, primaryCta: { ...(heroObj.primaryCta || {}), href: e.target.value } } })
                    }
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Secondary Button" dark={dark}>
                  <input
                    type="text"
                    value={heroObj.secondaryCta?.label || ''}
                    onChange={(e) =>
                      setHome({ ...home, hero: { ...heroObj, secondaryCta: { ...(heroObj.secondaryCta || {}), label: e.target.value } } })
                    }
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Secondary Link" dark={dark}>
                  <input
                    type="text"
                    value={heroObj.secondaryCta?.href || ''}
                    onChange={(e) =>
                      setHome({ ...home, hero: { ...heroObj, secondaryCta: { ...(heroObj.secondaryCta || {}), href: e.target.value } } })
                    }
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <BtnColorControl
                  label="Primary Btn"
                  bgValue={heroObj.primaryCta?.bgColor}
                  textValue={heroObj.primaryCta?.textColor}
                  onBgChange={(bgColor) =>
                    setHome({ ...home, hero: { ...heroObj, primaryCta: { ...(heroObj.primaryCta || {}), bgColor } } })
                  }
                  onTextChange={(textColor) =>
                    setHome({ ...home, hero: { ...heroObj, primaryCta: { ...(heroObj.primaryCta || {}), textColor } } })
                  }
                  dark={dark}
                  defaultBg="#ffffff"
                  defaultText="#0f172a"
                />
                <BtnColorControl
                  label="Secondary Btn"
                  bgValue={heroObj.secondaryCta?.bgColor}
                  textValue={heroObj.secondaryCta?.textColor}
                  onBgChange={(bgColor) =>
                    setHome({ ...home, hero: { ...heroObj, secondaryCta: { ...(heroObj.secondaryCta || {}), bgColor } } })
                  }
                  onTextChange={(textColor) =>
                    setHome({ ...home, hero: { ...heroObj, secondaryCta: { ...(heroObj.secondaryCta || {}), textColor } } })
                  }
                  dark={dark}
                  defaultBg="#334155"
                  defaultText="#ffffff"
                />
              </div>
              <Field label="Banner Color / Gradient Theme" dark={dark}>
                <ThemeSwatches
                  value={heroObj.bgTheme}
                  onChange={(bgTheme) => setHome({ ...home, hero: { ...heroObj, bgTheme } })}
                  dark={dark}
                />
              </Field>
              <Field label="Banner Background Image (Upload or URL)" dark={dark}>
                <ImageUploadInput
                  value={heroObj.bgImage}
                  onChange={(bgImage) => setHome({ ...home, hero: { ...heroObj, bgImage } })}
                  dark={dark}
                  placeholder="Optional banner background image..."
                />
              </Field>
            </div>

            {/* Right 3D Image & Presets */}
            <div className="lg:col-span-5 space-y-4">
              <Field label="Center 3D Image (900 × 800 px)" dark={dark}>
                <div className={`rounded-2xl overflow-hidden border h-44 flex items-center justify-center mb-3 ${dark ? 'bg-slate-800/70 border-white/10' : 'bg-gradient-to-br from-slate-200 via-sky-100 to-slate-200 border-slate-200'}`}>
                  {heroObj.centerImage === 'none' ? (
                    <div className="text-center space-y-1">
                      <p className={`text-sm font-bold ${dark ? 'text-slate-300' : 'text-slate-700'}`}>No 3D Image (Hidden)</p>
                      <p className={`text-[11px] ${dark ? 'text-slate-500' : 'text-slate-500'}`}>Select a preset or upload to show one.</p>
                    </div>
                  ) : heroObj.centerImage ? (
                    <img
                      src={resolveAssetUrl(heroObj.centerImage)}
                      alt="3D Hero Preview"
                      className="h-36 w-auto object-contain"
                    />
                  ) : (
                    <p className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Default 3D Image</p>
                  )}
                </div>
                <ImageUploadInput
                  value={heroObj.centerImage === 'none' ? '' : heroObj.centerImage}
                  onChange={(centerImage) => setHome({ ...home, hero: { ...heroObj, centerImage } })}
                  dark={dark}
                />
              </Field>

              <Field label="Or Pick a 3D Design Preset" dark={dark}>
                <div className="grid grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setHome({ ...home, hero: { ...heroObj, centerImage: 'none' } })}
                    className={`rounded-xl overflow-hidden border p-1.5 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                      heroObj.centerImage === 'none'
                        ? dark
                          ? 'border-yellow-300 ring-2 ring-yellow-300/30 bg-yellow-300/10'
                          : 'border-blue-600 ring-2 ring-blue-500/25 bg-blue-50'
                        : dark
                          ? 'border-white/10 bg-neutral-950/60 hover:border-white/25'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-400'
                    }`}
                  >
                    <span className={`w-full h-12 flex items-center justify-center text-lg font-bold ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      ∅
                    </span>
                    <span className={`block text-[10px] font-semibold truncate ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                      None
                    </span>
                  </button>
                  {HERO_3D_PRESETS.map((p) => {
                    const active = heroObj.centerImage === p.url;
                    return (
                      <button
                        key={p.url}
                        type="button"
                        onClick={() => setHome({ ...home, hero: { ...heroObj, centerImage: p.url } })}
                        className={`rounded-xl overflow-hidden border p-1.5 text-center transition-all cursor-pointer ${
                          active
                            ? dark
                              ? 'border-yellow-300 ring-2 ring-yellow-300/30 bg-yellow-300/10'
                              : 'border-blue-600 ring-2 ring-blue-500/25 bg-blue-50'
                            : dark
                              ? 'border-white/10 bg-neutral-950/60 hover:border-white/25'
                              : 'border-slate-200 bg-slate-50 hover:border-slate-400'
                        }`}
                      >
                        <img src={p.url} alt={p.label} className="w-full h-12 object-contain mx-auto mb-1" />
                        <span className={`block text-[10px] font-semibold truncate ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                          {p.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Field>
            </div>
          </div>
        </div>

        {/* Card 2: Hero Accordion Cards (3 Cards) */}
        <div className={`${cardCls(dark)} space-y-4`}>
          <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Hero Accordion Cards ({features.length} Cards · Image size: 900×600 px)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feat: any, idx: number) => (
              <div
                key={idx}
                className={`rounded-xl border p-4 space-y-3 ${
                  dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                {feat.thumb && (
                  <div className="rounded-lg overflow-hidden h-24 bg-slate-900">
                    <img src={resolveAssetUrl(feat.thumb)} alt={feat.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <Field label="Card Title" dark={dark}>
                  <input
                    type="text"
                    value={feat.title || ''}
                    onChange={(e) => {
                      const next = [...features];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setHome({ ...home, hero: { ...heroObj, features: next } });
                    }}
                    className={inputCls(dark)}
                  />
                  <TextStyleControl
                    label="Title"
                    value={feat.titleStyle}
                    onChange={(titleStyle) => {
                      const next = [...features];
                      next[idx] = { ...next[idx], titleStyle };
                      setHome({ ...home, hero: { ...heroObj, features: next } });
                    }}
                    dark={dark}
                  />
                </Field>
                <Field label="Description" dark={dark}>
                  <textarea
                    rows={2}
                    value={feat.detail || ''}
                    onChange={(e) => {
                      const next = [...features];
                      next[idx] = { ...next[idx], detail: e.target.value };
                      setHome({ ...home, hero: { ...heroObj, features: next } });
                    }}
                    className={inputCls(dark)}
                  />
                  <TextStyleControl
                    label="Text"
                    value={feat.detailStyle}
                    onChange={(detailStyle) => {
                      const next = [...features];
                      next[idx] = { ...next[idx], detailStyle };
                      setHome({ ...home, hero: { ...heroObj, features: next } });
                    }}
                    dark={dark}
                  />
                </Field>
                <Field label="Card Image" dark={dark}>
                  <ImageUploadInput
                    value={feat.thumb}
                    onChange={(thumb) => {
                      const next = [...features];
                      next[idx] = { ...next[idx], thumb };
                      setHome({ ...home, hero: { ...heroObj, features: next } });
                    }}
                    dark={dark}
                  />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Button Text (Optional)" dark={dark}>
                    <input
                      type="text"
                      value={feat.ctaText || ''}
                      placeholder="Leave blank for − icon"
                      onChange={(e) => {
                        const next = [...features];
                        next[idx] = { ...next[idx], ctaText: e.target.value };
                        setHome({ ...home, hero: { ...heroObj, features: next } });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>
                  <Field label="Button Link (URL)" dark={dark}>
                    <input
                      type="text"
                      value={feat.href || ''}
                      placeholder="/products or #services"
                      onChange={(e) => {
                        const next = [...features];
                        next[idx] = { ...next[idx], href: e.target.value };
                        setHome({ ...home, hero: { ...heroObj, features: next } });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (homeSub === 'products' || homeSub === 'services') {
    const isProd = homeSub === 'products';
    const items = getItems(homeSub);
    const prefixKey = isProd ? 'productsHeadingPrefix' : 'servicesHeadingPrefix';
    const highlightKey = isProd ? 'productsHeadingHighlight' : 'servicesHeadingHighlight';
    const prefixStyleKey = isProd ? 'productsHeadingPrefixStyle' : 'servicesHeadingPrefixStyle';
    const highlightStyleKey = isProd ? 'productsHeadingHighlightStyle' : 'servicesHeadingHighlightStyle';
    const defaultPrefix = isProd ? 'Our' : 'Everything You Need to';
    const defaultHighlight = isProd ? 'Digital Products' : 'Launch & Scale';

    return (
      <div className={`${cardCls(dark)} space-y-5 w-full`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              {isProd ? 'Products Section & Cards' : 'Services Section & Cards'} ({items.length} Cards)
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Edit the section heading and each card&apos;s title, tag, description, link, and color theme.
            </p>
          </div>
          <SaveBtn
            label={isProd ? 'Save Products' : 'Save Services'}
            dark={dark}
            onClick={() => onSave(isProd ? 'Home Products' : 'Home Services')}
          />
        </div>

        {/* Section Heading Controller */}
        <SectionBgPicker
          label={`${isProd ? 'Products' : 'Services'} Section Background`}
          value={home[isProd ? 'productsBg' : 'servicesBg']}
          onChange={(val) => setHome({ ...home, [isProd ? 'productsBg' : 'servicesBg']: val })}
          dark={dark}
        />
        <BtnColorControl
          label={`${isProd ? 'Products' : 'Services'} Card Button Colors`}
          bgValue={home[isProd ? 'productsBtnBg' : 'servicesBtnBg']}
          textValue={home[isProd ? 'productsBtnText' : 'servicesBtnText']}
          onBgChange={(val) => setHome({ ...home, [isProd ? 'productsBtnBg' : 'servicesBtnBg']: val })}
          onTextChange={(val) => setHome({ ...home, [isProd ? 'productsBtnText' : 'servicesBtnText']: val })}
          dark={dark}
          defaultBg="#e2ff3d"
          defaultText="#000000"
        />
        <div
          className={`rounded-xl border p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 ${
            dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <Field label="Section Heading Prefix" dark={dark}>
            <input
              type="text"
              value={home[prefixKey] ?? defaultPrefix}
              onChange={(e) => setHome({ ...home, [prefixKey]: e.target.value })}
              className={inputCls(dark)}
            />
            <TextStyleControl
              label="Prefix"
              value={home[prefixStyleKey]}
              onChange={(val) => setHome({ ...home, [prefixStyleKey]: val })}
              dark={dark}
            />
          </Field>
          <Field label="Section Heading Highlight" dark={dark}>
            <input
              type="text"
              value={home[highlightKey] ?? defaultHighlight}
              onChange={(e) => setHome({ ...home, [highlightKey]: e.target.value })}
              className={inputCls(dark)}
            />
            <TextStyleControl
              label="Highlight"
              value={home[highlightStyleKey]}
              onChange={(val) => setHome({ ...home, [highlightStyleKey]: val })}
              dark={dark}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item: any, idx: number) => (
            <div
              key={idx}
              className={`rounded-xl border p-4 space-y-3 ${
                dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Tag Label" dark={dark}>
                  <input
                    type="text"
                    value={item.tag || ''}
                    onChange={(e) => {
                      const next = [...items];
                      next[idx] = { ...next[idx], tag: e.target.value };
                      setItems(homeSub, next);
                    }}
                    className={inputCls(dark)}
                  />
                  <TextStyleControl
                    label="Tag"
                    value={item.tagStyle}
                    onChange={(tagStyle) => {
                      const next = [...items];
                      next[idx] = { ...next[idx], tagStyle };
                      setItems(homeSub, next);
                    }}
                    dark={dark}
                  />
                </Field>
                <Field label="Color Theme" dark={dark}>
                  <select
                    value={item.cardBg || CARD_COLOR_THEMES[0].cardBg}
                    onChange={(e) => {
                      const found = CARD_COLOR_THEMES.find((t) => t.cardBg === e.target.value);
                      const next = [...items];
                      next[idx] = {
                        ...next[idx],
                        cardBg: found ? found.cardBg : e.target.value,
                        orbTop: found ? found.orbTop : item.orbTop,
                        orbBottom: found ? found.orbBottom : item.orbBottom,
                      };
                      setItems(homeSub, next);
                    }}
                    className={inputCls(dark)}
                  >
                    {CARD_COLOR_THEMES.map((t) => (
                      <option key={t.cardBg} value={t.cardBg}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Card Title" dark={dark}>
                <input
                  type="text"
                  value={item.title || ''}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setItems(homeSub, next);
                  }}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Title"
                  value={item.titleStyle}
                  onChange={(titleStyle) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], titleStyle };
                    setItems(homeSub, next);
                  }}
                  dark={dark}
                />
              </Field>
              <Field label="Description" dark={dark}>
                <textarea
                  rows={2}
                  value={item.description || ''}
                  onChange={(e) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], description: e.target.value };
                    setItems(homeSub, next);
                  }}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Description"
                  value={item.descriptionStyle}
                  onChange={(descriptionStyle) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], descriptionStyle };
                    setItems(homeSub, next);
                  }}
                  dark={dark}
                />
              </Field>
              <Field label="Card Background Image (Optional)" dark={dark}>
                <ImageUploadInput
                  value={item.bgImage}
                  onChange={(bgImage) => {
                    const next = [...items];
                    next[idx] = { ...next[idx], bgImage };
                    setItems(homeSub, next);
                  }}
                  dark={dark}
                  placeholder="Optional image (leave blank for gradient card)"
                />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Button Text" dark={dark}>
                  <input
                    type="text"
                    value={item.ctaText ?? 'Contact Us'}
                    placeholder="Contact Us"
                    onChange={(e) => {
                      const next = [...items];
                      next[idx] = { ...next[idx], ctaText: e.target.value };
                      setItems(homeSub, next);
                    }}
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Button Link" dark={dark}>
                  <input
                    type="text"
                    value={item.href || ''}
                    onChange={(e) => {
                      const next = [...items];
                      next[idx] = { ...next[idx], href: e.target.value };
                      setItems(homeSub, next);
                    }}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (homeSub === 'about') {
    return (
      <div className="space-y-6 w-full">
        <div className={`${cardCls(dark)} space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                About Us Section &amp; Team Image
              </h3>
              <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                Manage heading, description, 4 capability cards, and right-side image.
              </p>
            </div>
            <SaveBtn label="Save About" dark={dark} onClick={() => onSave('Home About')} />
          </div>

          <SectionBgPicker
            label="About Section Background"
            value={aboutObj.bgColor}
            onChange={(bgColor) => setHome({ ...home, about: { ...aboutObj, bgColor } })}
            dark={dark}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Heading Prefix" dark={dark}>
                  <input
                    type="text"
                    value={aboutObj.headingPrefix || ''}
                    onChange={(e) => setHome({ ...home, about: { ...aboutObj, headingPrefix: e.target.value } })}
                    className={inputCls(dark)}
                  />
                  <TextStyleControl
                    label="Prefix"
                    value={aboutObj.headingPrefixStyle}
                    onChange={(headingPrefixStyle) => setHome({ ...home, about: { ...aboutObj, headingPrefixStyle } })}
                    dark={dark}
                  />
                </Field>
                <Field label="Heading Highlight" dark={dark}>
                  <input
                    type="text"
                    value={aboutObj.headingHighlight || ''}
                    onChange={(e) => setHome({ ...home, about: { ...aboutObj, headingHighlight: e.target.value } })}
                    className={inputCls(dark)}
                  />
                  <TextStyleControl
                    label="Highlight"
                    value={aboutObj.headingHighlightStyle}
                    onChange={(headingHighlightStyle) => setHome({ ...home, about: { ...aboutObj, headingHighlightStyle } })}
                    dark={dark}
                  />
                </Field>
              </div>
              <Field label="Description" dark={dark}>
                <textarea
                  rows={3}
                  value={aboutObj.description || ''}
                  onChange={(e) => setHome({ ...home, about: { ...aboutObj, description: e.target.value } })}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Description"
                  value={aboutObj.descriptionStyle}
                  onChange={(descriptionStyle) => setHome({ ...home, about: { ...aboutObj, descriptionStyle } })}
                  dark={dark}
                />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="CTA Text" dark={dark}>
                  <input
                    type="text"
                    value={aboutObj.ctaText || ''}
                    onChange={(e) => setHome({ ...home, about: { ...aboutObj, ctaText: e.target.value } })}
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="CTA URL" dark={dark}>
                  <input
                    type="text"
                    value={aboutObj.ctaUrl || ''}
                    onChange={(e) => setHome({ ...home, about: { ...aboutObj, ctaUrl: e.target.value } })}
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Image Badge Title" dark={dark}>
                  <input
                    type="text"
                    value={aboutObj.badgeTitle || ''}
                    onChange={(e) => setHome({ ...home, about: { ...aboutObj, badgeTitle: e.target.value } })}
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Image Badge Text" dark={dark}>
                  <input
                    type="text"
                    value={aboutObj.badgeText || ''}
                    onChange={(e) => setHome({ ...home, about: { ...aboutObj, badgeText: e.target.value } })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <Field label="Right Side Image (1000 × 750 px)" dark={dark}>
                {aboutObj.image && (
                  <div className="rounded-xl overflow-hidden h-44 bg-slate-900 mb-3">
                    <img src={resolveAssetUrl(aboutObj.image)} alt="About Team" className="w-full h-full object-cover" />
                  </div>
                )}
                <ImageUploadInput
                  value={aboutObj.image}
                  onChange={(image) => setHome({ ...home, about: { ...aboutObj, image } })}
                  dark={dark}
                />
              </Field>
            </div>
          </div>
        </div>

        <div className={`${cardCls(dark)} space-y-4`}>
          <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            {pillars.length} Capability Cards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pillars.map((p: any, idx: number) => (
              <div
                key={idx}
                className={`rounded-xl border p-4 space-y-3 ${
                  dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <Field label="Title" dark={dark}>
                  <input
                    type="text"
                    value={p.title || ''}
                    onChange={(e) => {
                      const next = [...pillars];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setHome({ ...home, about: { ...aboutObj, pillars: next } });
                    }}
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Short Text" dark={dark}>
                  <input
                    type="text"
                    value={p.text || ''}
                    onChange={(e) => {
                      const next = [...pillars];
                      next[idx] = { ...next[idx], text: e.target.value };
                      setHome({ ...home, about: { ...aboutObj, pillars: next } });
                    }}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (homeSub === 'industries') {
    return (
      <div className={`${cardCls(dark)} space-y-5 w-full`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Fields We Have Worked In ({industriesList.length} Cards)
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Manage section heading, card text, color theme, and optional background image (600×400 px) for each field.
            </p>
          </div>
          <SaveBtn label="Save Industries" dark={dark} onClick={() => onSave('Industries')} />
        </div>

        <SectionBgPicker
          label="Industries Section Background"
          value={industriesObj.bgColor}
          onChange={(bgColor) => setHome({ ...home, industries: { ...industriesObj, bgColor } })}
          dark={dark}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Heading Prefix" dark={dark}>
            <input
              type="text"
              value={industriesObj.headingPrefix || ''}
              onChange={(e) => setHome({ ...home, industries: { ...industriesObj, headingPrefix: e.target.value } })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Heading Highlight" dark={dark}>
            <input
              type="text"
              value={industriesObj.headingHighlight || ''}
              onChange={(e) => setHome({ ...home, industries: { ...industriesObj, headingHighlight: e.target.value } })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Background Image Blur / Overlay" dark={dark}>
            <select
              value={industriesObj.bgOverlay || 'soft'}
              onChange={(e) => setHome({ ...home, industries: { ...industriesObj, bgOverlay: e.target.value } })}
              className={inputCls(dark)}
            >
              <option value="dark">Dark Tint (High Contrast)</option>
              <option value="soft">Soft Overlay</option>
              <option value="none">No Overlay (Clear Image)</option>
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {industriesList.map((item: any, idx: number) => (
            <div
              key={idx}
              className={`rounded-xl border p-4 space-y-3 ${
                dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Field Title" dark={dark}>
                  <input
                    type="text"
                    value={item.title || ''}
                    onChange={(e) => {
                      const next = [...industriesList];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setHome({ ...home, industries: { ...industriesObj, industries: next } });
                    }}
                    className={inputCls(dark)}
                  />
                  <TextStyleControl
                    label="Title"
                    value={item.titleStyle}
                    onChange={(titleStyle) => {
                      const next = [...industriesList];
                      next[idx] = { ...next[idx], titleStyle };
                      setHome({ ...home, industries: { ...industriesObj, industries: next } });
                    }}
                    dark={dark}
                  />
                </Field>
                <Field label="Color Theme" dark={dark}>
                  <select
                    value={item.cardTheme || INDUSTRY_THEMES[0].cls}
                    onChange={(e) => {
                      const next = [...industriesList];
                      next[idx] = { ...next[idx], cardTheme: e.target.value };
                      setHome({ ...home, industries: { ...industriesObj, industries: next } });
                    }}
                    className={inputCls(dark)}
                  >
                    {INDUSTRY_THEMES.map((t) => (
                      <option key={t.cls} value={t.cls}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Description" dark={dark}>
                <textarea
                  rows={2}
                  value={item.text || ''}
                  onChange={(e) => {
                    const next = [...industriesList];
                    next[idx] = { ...next[idx], text: e.target.value };
                    setHome({ ...home, industries: { ...industriesObj, industries: next } });
                  }}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Text"
                  value={item.textStyle}
                  onChange={(textStyle) => {
                    const next = [...industriesList];
                    next[idx] = { ...next[idx], textStyle };
                    setHome({ ...home, industries: { ...industriesObj, industries: next } });
                  }}
                  dark={dark}
                />
              </Field>
              <Field label="Background Image (Optional)" dark={dark}>
                <ImageUploadInput
                  value={item.bgImage}
                  onChange={(bgImage) => {
                    const next = [...industriesList];
                    next[idx] = { ...next[idx], bgImage };
                    setHome({ ...home, industries: { ...industriesObj, industries: next } });
                  }}
                  dark={dark}
                  placeholder="Or paste background image URL (leave blank for clean pastel)"
                />
              </Field>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (homeSub === 'contact') {
    const contactObj = home.contact || {};
    const interestsText = Array.isArray(contactObj.interests)
      ? contactObj.interests.join('\n')
      : 'Addymize CRM\nAddymize HRMS\nWebsite Design & Development\nSEO & Digital Marketing\nE-Commerce Solution\nCustom Web App';

    return (
      <div className="space-y-6 w-full">
        <div className={`${cardCls(dark)} flex flex-wrap items-center justify-between gap-3`}>
          <div>
            <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Contact / Free Quote Section
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Customize the bottom &quot;Get A Free Quote&quot; contact form across your website.
            </p>
          </div>
          <SaveBtn label="Save Contact Section" dark={dark} onClick={() => onSave('Contact Section')} />
        </div>

        <div className={`${cardCls(dark)} space-y-4`}>
          <SectionBgPicker
            label="Contact Section Background"
            value={contactObj.bgColor}
            onChange={(bgColor) => setHome({ ...home, contact: { ...contactObj, bgColor } })}
            dark={dark}
          />
          <BtnColorControl
            label="Submit Button Colors"
            bgValue={contactObj.btnBg}
            textValue={contactObj.btnText}
            onBgChange={(btnBg) => setHome({ ...home, contact: { ...contactObj, btnBg } })}
            onTextChange={(btnText) => setHome({ ...home, contact: { ...contactObj, btnText } })}
            dark={dark}
            defaultBg="#e2ff3d"
            defaultText="#000000"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Badge Label" dark={dark}>
              <input
                type="text"
                value={contactObj.badge ?? 'Get A Free Quote'}
                onChange={(e) => setHome({ ...home, contact: { ...contactObj, badge: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
            <Field label="Submit Button Text" dark={dark}>
              <input
                type="text"
                value={contactObj.buttonText ?? 'Send Inquiry'}
                onChange={(e) => setHome({ ...home, contact: { ...contactObj, buttonText: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
            <div className="md:col-span-2">
              <Field label="Heading" dark={dark}>
                <input
                  type="text"
                  value={contactObj.heading ?? 'Ready to Scale Your Digital Presence?'}
                  onChange={(e) => setHome({ ...home, contact: { ...contactObj, heading: e.target.value } })}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Heading"
                  value={contactObj.headingStyle}
                  onChange={(headingStyle) => setHome({ ...home, contact: { ...contactObj, headingStyle } })}
                  dark={dark}
                />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Field label="Description" dark={dark}>
                <textarea
                  rows={2}
                  value={
                    contactObj.description ??
                    'Whether you have a question, feedback, or a new project idea, our team is ready to help.'
                  }
                  onChange={(e) => setHome({ ...home, contact: { ...contactObj, description: e.target.value } })}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Text"
                  value={contactObj.descriptionStyle}
                  onChange={(descriptionStyle) => setHome({ ...home, contact: { ...contactObj, descriptionStyle } })}
                  dark={dark}
                />
              </Field>
            </div>
            <Field label="Office Address" dark={dark}>
              <input
                type="text"
                value={contactObj.officeAddress ?? '425, 4th Floor Tower B, Logix Technova, Sector 132, Noida'}
                onChange={(e) => setHome({ ...home, contact: { ...contactObj, officeAddress: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
            <Field label="Google Maps URL" dark={dark}>
              <input
                type="text"
                value={contactObj.mapsUrl || ''}
                placeholder="https://www.google.com/maps/..."
                onChange={(e) => setHome({ ...home, contact: { ...contactObj, mapsUrl: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
            <Field label="Contact Email" dark={dark}>
              <input
                type="email"
                value={contactObj.email ?? 'info@addymize.in'}
                onChange={(e) => setHome({ ...home, contact: { ...contactObj, email: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
            <div className="md:col-span-2">
              <Field label="Service / Product Dropdown Options (one per line)" dark={dark}>
                <textarea
                  rows={5}
                  value={interestsText}
                  onChange={(e) =>
                    setHome({ ...home, contact: { ...contactObj, interests: e.target.value.split('\n') } })
                  }
                  className={inputCls(dark)}
                />
              </Field>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Case Studies (works)
  return (
    <div className="space-y-6 w-full">
      <div className={`${cardCls(dark)} flex flex-wrap items-center justify-between gap-3`}>
        <div>
          <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Case Studies Manager</h3>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Manage Case Studies heading, category tabs, project titles, links, and project images (1000×650 px).
          </p>
        </div>
        <SaveBtn label="Save Case Studies" dark={dark} onClick={() => onSave('Case Studies')} />
      </div>

      <div className={`${cardCls(dark)} space-y-4`}>
        <SectionBgPicker
          label="Case Studies Section Background"
          value={worksObj.bgColor}
          onChange={(bgColor) => setHome({ ...home, works: { ...worksObj, bgColor } })}
          dark={dark}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <BtnColorControl
            label="Project Demo Button"
            bgValue={worksObj.btnBg}
            textValue={worksObj.btnText}
            onBgChange={(btnBg) => setHome({ ...home, works: { ...worksObj, btnBg } })}
            onTextChange={(btnText) => setHome({ ...home, works: { ...worksObj, btnText } })}
            dark={dark}
            defaultBg="#ff7315"
            defaultText="#0f172a"
          />
          <BtnColorControl
            label="View All Button"
            bgValue={worksObj.peekBtnBg}
            textValue={worksObj.peekBtnText}
            onBgChange={(peekBtnBg) => setHome({ ...home, works: { ...worksObj, peekBtnBg } })}
            onTextChange={(peekBtnText) => setHome({ ...home, works: { ...worksObj, peekBtnText } })}
            dark={dark}
            defaultBg="#2563eb"
            defaultText="#ffffff"
          />
        </div>
        <Field label="Section Heading" dark={dark}>
          <input
            type="text"
            value={worksObj.heading || ''}
            onChange={(e) => setHome({ ...home, works: { ...worksObj, heading: e.target.value } })}
            className={inputCls(dark)}
          />
        </Field>
      </div>

      {categories.map((cat: any, cIdx: number) => (
        <div key={cIdx} className={`${cardCls(dark)} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Category: {cat.label}
            </h4>
            <div className="w-48">
              <input
                type="text"
                value={cat.label || ''}
                onChange={(e) => {
                  const nextCats = [...categories];
                  nextCats[cIdx] = { ...nextCats[cIdx], label: e.target.value };
                  setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                }}
                className={inputCls(dark)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {(cat.projects || []).map((proj: any, pIdx: number) => (
              <div
                key={pIdx}
                className={`rounded-xl border p-4 space-y-3 ${
                  dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <p className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Project #{pIdx + 1}
                </p>
                <input
                  type="text"
                  value={proj.title || ''}
                  placeholder="Project Title"
                  onChange={(e) => {
                    const nextCats = [...categories];
                    const nextProjs = [...(cat.projects || [])];
                    nextProjs[pIdx] = { ...nextProjs[pIdx], title: e.target.value };
                    nextCats[cIdx] = { ...nextCats[cIdx], projects: nextProjs };
                    setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                  }}
                  className={inputCls(dark)}
                />
                <input
                  type="text"
                  value={proj.ctaText ?? 'Book a Free Demo'}
                  placeholder="Button Text (leave blank to hide)"
                  onChange={(e) => {
                    const nextCats = [...categories];
                    const nextProjs = [...(cat.projects || [])];
                    nextProjs[pIdx] = { ...nextProjs[pIdx], ctaText: e.target.value };
                    nextCats[cIdx] = { ...nextCats[cIdx], projects: nextProjs };
                    setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                  }}
                  className={inputCls(dark)}
                />
                <input
                  type="text"
                  value={proj.href || ''}
                  placeholder="#case-studies"
                  onChange={(e) => {
                    const nextCats = [...categories];
                    const nextProjs = [...(cat.projects || [])];
                    nextProjs[pIdx] = { ...nextProjs[pIdx], href: e.target.value };
                    nextCats[cIdx] = { ...nextCats[cIdx], projects: nextProjs };
                    setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                  }}
                  className={inputCls(dark)}
                />
                <ImageUploadInput
                  value={proj.image}
                  onChange={(image) => {
                    const nextCats = [...categories];
                    const nextProjs = [...(cat.projects || [])];
                    nextProjs[pIdx] = { ...nextProjs[pIdx], image };
                    nextCats[cIdx] = { ...nextCats[cIdx], projects: nextProjs };
                    setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                  }}
                  dark={dark}
                />
              </div>
            ))}

            {/* 3rd Card: "View all" Peek Image */}
            <div
              className={`rounded-xl border p-4 space-y-3 ${
                dark ? 'bg-neutral-950/60 border-yellow-300/30' : 'bg-blue-50/40 border-blue-200'
              }`}
            >
              <p className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                3rd Card — &quot;View all&quot; Peek Image
              </p>
              <input
                type="text"
                value={cat.peekLabel || ''}
                placeholder="View all"
                onChange={(e) => {
                  const nextCats = [...categories];
                  nextCats[cIdx] = { ...nextCats[cIdx], peekLabel: e.target.value };
                  setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                }}
                className={inputCls(dark)}
              />
              <input
                type="text"
                value={cat.peekHref || ''}
                placeholder="#get-a-quote"
                onChange={(e) => {
                  const nextCats = [...categories];
                  nextCats[cIdx] = { ...nextCats[cIdx], peekHref: e.target.value };
                  setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                }}
                className={inputCls(dark)}
              />
              <ImageUploadInput
                value={cat.peekImage}
                onChange={(peekImage) => {
                  const nextCats = [...categories];
                  nextCats[cIdx] = { ...nextCats[cIdx], peekImage };
                  setHome({ ...home, works: { ...worksObj, categories: nextCats } });
                }}
                dark={dark}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
