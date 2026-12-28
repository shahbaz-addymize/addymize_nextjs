'use client';

import { Field, HeroEditor, ImageUploadInput, SectionBgPicker, SeoFields, TextStyleControl, cardCls, inputCls } from './AdminUI';
import { resolveAssetUrl, uploadImage } from '@/lib/api';

function PillSaveBtn({ label, dark, onClick }: { label: string; dark: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
        dark
          ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
    >
      {label}
    </button>
  );
}

function OutlineBtn({ label, dark, onClick }: { label: string; dark: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
        dark
          ? 'bg-white/10 border-white/15 text-white hover:bg-white/15'
          : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
      }`}
    >
      {label}
    </button>
  );
}

function RemoveBtn({ onClick, label = 'Remove' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/25 transition-colors cursor-pointer shrink-0"
    >
      {label}
    </button>
  );
}

/* =========================================================================
 * 1. PRODUCTS PAGE (Exact 1:1 port of tab-page-products.php)
 * ========================================================================= */
export function ProductsPageTab({
  data,
  setData,
  dark,
  onSave,
}: {
  data: Record<string, any>;
  setData: (next: Record<string, any>) => void;
  dark: boolean;
  onSave: () => void;
}) {
  const products: any[] = data.products || [];
  const benefits: any[] = data.benefits || [];
  const faqs: any[] = data.faqs || [];

  const addProduct = () => {
    setData({
      ...data,
      products: [
        ...products,
        {
          id: `product-${Date.now()}`,
          badge: '',
          title: 'New Product',
          description: '',
          ctaText: 'Request Live Demo',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=80',
          modules: [
            { title: '', text: '' },
            { title: '', text: '' },
            { title: '', text: '' },
            { title: '', text: '' },
          ],
        },
      ],
    });
  };

  const removeProduct = (idx: number) => {
    if (products.length <= 1) {
      alert('At least 1 product is required.');
      return;
    }
    setData({ ...data, products: products.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-6 w-full">
      {/* Page Header Card */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Products Page Manager</h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Manage the Products page hero banner, product cards (add/edit/remove), modules, and benefits.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="/products"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors ${
              dark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Open Page ↗
          </a>
          <OutlineBtn label="+ Add New Product" dark={dark} onClick={addProduct} />
          <PillSaveBtn label="Save Products Page" dark={dark} onClick={onSave} />
        </div>
      </div>

      <HeroEditor hero={data.hero} onChange={(hero) => setData({ ...data, hero })} dark={dark} />
      <SectionBgPicker
        label="Page Section Background Color"
        value={data.sectionBg}
        onChange={(sectionBg) => setData({ ...data, sectionBg })}
        dark={dark}
      />
      <SeoFields seo={data.seo} onChange={(seo) => setData({ ...data, seo })} dark={dark} />

      {/* Products List */}
      <div className="space-y-6">
        {products.map((prod, idx) => {
          const mods: any[] = prod.modules || [];
          return (
            <div key={idx} className={`${cardCls(dark)} space-y-5`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                  Product #{idx + 1}: {prod.title || ''}
                </h3>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] px-2.5 py-1 rounded-full border ${
                      dark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                  >
                    {prod.id || 'product'}
                  </span>
                  <RemoveBtn onClick={() => removeProduct(idx)} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Badge Label" dark={dark}>
                      <input
                        type="text"
                        value={prod.badge || ''}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...next[idx], badge: e.target.value };
                          setData({ ...data, products: next });
                        }}
                        className={inputCls(dark)}
                      />
                    </Field>
                    <Field label="Product Title" dark={dark}>
                      <input
                        type="text"
                        value={prod.title || ''}
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setData({ ...data, products: next });
                        }}
                        className={inputCls(dark)}
                      />
                      <TextStyleControl
                        label="Title"
                        value={prod.titleStyle}
                        onChange={(titleStyle) => {
                          const next = [...products];
                          next[idx] = { ...next[idx], titleStyle };
                          setData({ ...data, products: next });
                        }}
                        dark={dark}
                      />
                    </Field>
                  </div>

                  <Field label="Description" dark={dark}>
                    <textarea
                      rows={2}
                      value={prod.description || ''}
                      onChange={(e) => {
                        const next = [...products];
                        next[idx] = { ...next[idx], description: e.target.value };
                        setData({ ...data, products: next });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="CTA Button Text" dark={dark}>
                      <input
                        type="text"
                        value={prod.ctaText || ''}
                        placeholder="Request Demo"
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...next[idx], ctaText: e.target.value };
                          setData({ ...data, products: next });
                        }}
                        className={inputCls(dark)}
                      />
                    </Field>
                    <Field label="CTA Button URL (Optional)" dark={dark}>
                      <input
                        type="text"
                        value={prod.ctaUrl || ''}
                        placeholder="#get-a-quote (opens popup)"
                        onChange={(e) => {
                          const next = [...products];
                          next[idx] = { ...next[idx], ctaUrl: e.target.value };
                          setData({ ...data, products: next });
                        }}
                        className={inputCls(dark)}
                      />
                    </Field>
                  </div>

                  {/* 4 Feature Modules */}
                  <div className="pt-1">
                    <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Feature Modules (4)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[0, 1, 2, 3].map((mIdx) => {
                        const mod = mods[mIdx] || { title: '', text: '' };
                        return (
                          <div
                            key={mIdx}
                            className={`rounded-xl border p-3 space-y-2 ${
                              dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <input
                              type="text"
                              value={mod.title || ''}
                              placeholder="Module title"
                              onChange={(e) => {
                                const nextMods = [...mods];
                                while (nextMods.length < 4) nextMods.push({ title: '', text: '' });
                                nextMods[mIdx] = { ...nextMods[mIdx], title: e.target.value };
                                const next = [...products];
                                next[idx] = { ...next[idx], modules: nextMods };
                                setData({ ...data, products: next });
                              }}
                              className={`${inputCls(dark)} text-xs font-semibold`}
                            />
                            <textarea
                              rows={2}
                              value={mod.text || ''}
                              placeholder="Module description"
                              onChange={(e) => {
                                const nextMods = [...mods];
                                while (nextMods.length < 4) nextMods.push({ title: '', text: '' });
                                nextMods[mIdx] = { ...nextMods[mIdx], text: e.target.value };
                                const next = [...products];
                                next[idx] = { ...next[idx], modules: nextMods };
                                setData({ ...data, products: next });
                              }}
                              className={`${inputCls(dark)} text-xs`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Product Image */}
                <div className="space-y-3">
                  <label className={`block text-xs font-semibold ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Product Image (1100×800 px)
                  </label>
                  <div
                    className={`rounded-xl overflow-hidden border aspect-video ${
                      dark ? 'border-white/10 bg-neutral-950' : 'border-slate-200 bg-slate-100'
                    }`}
                  >
                    {prod.image && (
                      <img src={resolveAssetUrl(prod.image)} alt={prod.title || ''} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <ImageUploadInput
                    value={prod.image}
                    onChange={(image) => {
                      const next = [...products];
                      next[idx] = { ...next[idx], image };
                      setData({ ...data, products: next });
                    }}
                    dark={dark}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Add + Save Bar */}
      <div className={`${cardCls(dark)} flex flex-wrap items-center justify-between gap-3 py-4`}>
        <OutlineBtn label="+ Add New Product" dark={dark} onClick={addProduct} />
        <PillSaveBtn label="Save Products Page" dark={dark} onClick={onSave} />
      </div>

      {/* Why Choose Addymize (4 Benefits) */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
          Why Choose Addymize ({benefits.length} Benefits)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((ben, bIdx) => (
            <div
              key={bIdx}
              className={`rounded-xl border p-4 space-y-2.5 ${
                dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-[11px] font-bold ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                {ben.step || `0${bIdx + 1}`}
              </span>
              <input
                type="text"
                value={ben.title || ''}
                onChange={(e) => {
                  const next = [...benefits];
                  next[bIdx] = { ...next[bIdx], title: e.target.value };
                  setData({ ...data, benefits: next });
                }}
                className={`${inputCls(dark)} text-xs font-semibold`}
              />
              <textarea
                rows={3}
                value={ben.text || ''}
                onChange={(e) => {
                  const next = [...benefits];
                  next[bIdx] = { ...next[bIdx], text: e.target.value };
                  setData({ ...data, benefits: next });
                }}
                className={`${inputCls(dark)} text-xs`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* FAQs Editor */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Frequently Asked Questions (FAQs)
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Edit, add, or remove FAQs on the Products page.
            </p>
          </div>
          <OutlineBtn
            label="+ Add FAQ"
            dark={dark}
            onClick={() => setData({ ...data, faqs: [...faqs, { q: '', a: '' }] })}
          />
        </div>
        <div className="space-y-3">
          {faqs.map((faq, fIdx) => (
            <div
              key={fIdx}
              className={`rounded-xl border p-4 space-y-2.5 ${
                dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                  FAQ #{fIdx + 1}
                </span>
                <RemoveBtn onClick={() => setData({ ...data, faqs: faqs.filter((_, i) => i !== fIdx) })} />
              </div>
              <input
                type="text"
                value={faq.q || ''}
                placeholder="Question"
                onChange={(e) => {
                  const next = [...faqs];
                  next[fIdx] = { ...next[fIdx], q: e.target.value };
                  setData({ ...data, faqs: next });
                }}
                className={`${inputCls(dark)} text-xs font-semibold`}
              />
              <textarea
                rows={2}
                value={faq.a || ''}
                placeholder="Answer"
                onChange={(e) => {
                  const next = [...faqs];
                  next[fIdx] = { ...next[fIdx], a: e.target.value };
                  setData({ ...data, faqs: next });
                }}
                className={`${inputCls(dark)} text-xs`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. SERVICES PAGE (Exact 1:1 port of tab-page-services.php)
 * ========================================================================= */
const SVC_COLOR_OPTIONS = [
  ['blue', 'Ocean Blue'],
  ['emerald', 'Fresh Emerald'],
  ['amber', 'Warm Amber'],
  ['rose', 'Soft Rose'],
  ['violet', 'Royal Violet'],
  ['cyan', 'Sky Cyan'],
];

export function ServicesPageTab({
  data,
  setData,
  dark,
  onSave,
}: {
  data: Record<string, any>;
  setData: (next: Record<string, any>) => void;
  dark: boolean;
  onSave: () => void;
}) {
  const services: any[] = data.services || [];
  const process: any[] = data.process || [];
  const technologies: Record<string, any> = data.technologies || {};
  const faqs: any[] = data.faqs || [];

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Services Page Manager</h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Manage the Services page hero banner, service cards, deliverables, process steps, technologies, and FAQs.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/services"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors ${
              dark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Open Page ↗
          </a>
          <PillSaveBtn label="Save Services Page" dark={dark} onClick={onSave} />
        </div>
      </div>

      <HeroEditor hero={data.hero} onChange={(hero) => setData({ ...data, hero })} dark={dark} />
      <SectionBgPicker
        label="Page Section Background Color"
        value={data.sectionBg}
        onChange={(sectionBg) => setData({ ...data, sectionBg })}
        dark={dark}
      />
      <SeoFields seo={data.seo} onChange={(seo) => setData({ ...data, seo })} dark={dark} />

      {/* Service Cards */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
          Service Cards ({services.length} Cards)
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {services.map((srv, idx) => {
            const delivText = Array.isArray(srv.deliverables) ? srv.deliverables.join('\n') : srv.deliverables || '';
            return (
              <div
                key={idx}
                className={`rounded-xl border p-4 space-y-3 ${
                  dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Service Title" dark={dark}>
                    <input
                      type="text"
                      value={srv.title || ''}
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setData({ ...data, services: next });
                      }}
                      className={inputCls(dark)}
                    />
                    <TextStyleControl
                      label="Title"
                      value={srv.titleStyle}
                      onChange={(titleStyle) => {
                        const next = [...services];
                        next[idx] = { ...next[idx], titleStyle };
                        setData({ ...data, services: next });
                      }}
                      dark={dark}
                    />
                  </Field>
                  <Field label="Card Theme" dark={dark}>
                    <select
                      value={srv.colorKey || 'blue'}
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...next[idx], colorKey: e.target.value };
                        setData({ ...data, services: next });
                      }}
                      className={inputCls(dark)}
                    >
                      {SVC_COLOR_OPTIONS.map(([k, lbl]) => (
                        <option key={k} value={k}>
                          {lbl}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Description" dark={dark}>
                  <textarea
                    rows={2}
                    value={srv.description || ''}
                    onChange={(e) => {
                      const next = [...services];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setData({ ...data, services: next });
                    }}
                    className={inputCls(dark)}
                  />
                </Field>
                <Field label="Deliverables (one per line)" dark={dark}>
                  <textarea
                    rows={3}
                    value={delivText}
                    onChange={(e) => {
                      const next = [...services];
                      next[idx] = { ...next[idx], deliverables: e.target.value.split('\n') };
                      setData({ ...data, services: next });
                    }}
                    className={`${inputCls(dark)} text-xs`}
                  />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <Field label="CTA Button Text" dark={dark}>
                    <input
                      type="text"
                      value={srv.ctaText || ''}
                      placeholder="Enquire Now"
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...next[idx], ctaText: e.target.value };
                        setData({ ...data, services: next });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>
                  <Field label="CTA Button URL (Optional)" dark={dark}>
                    <input
                      type="text"
                      value={srv.ctaUrl || ''}
                      placeholder="#get-a-quote (opens popup)"
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...next[idx], ctaUrl: e.target.value };
                        setData({ ...data, services: next });
                      }}
                      className={inputCls(dark)}
                    />
                  </Field>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Process Steps */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>How We Work (Process Steps)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {process.map((proc, pIdx) => (
            <div
              key={pIdx}
              className={`rounded-xl border p-4 space-y-2.5 ${
                dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-[11px] font-bold ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                STEP {proc.step || pIdx + 1}
              </span>
              <input
                type="text"
                value={proc.title || ''}
                onChange={(e) => {
                  const next = [...process];
                  next[pIdx] = { ...next[pIdx], title: e.target.value };
                  setData({ ...data, process: next });
                }}
                className={`${inputCls(dark)} text-xs font-semibold`}
              />
              <textarea
                rows={3}
                value={proc.text || ''}
                onChange={(e) => {
                  const next = [...process];
                  next[pIdx] = { ...next[pIdx], text: e.target.value };
                  setData({ ...data, process: next });
                }}
                className={`${inputCls(dark)} text-xs`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Technologies Stack Editor */}
      {Object.keys(technologies).length > 0 && (
        <div className={`${cardCls(dark)} space-y-5`}>
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Technologies We Work With</h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Edit, add, or remove tech items (Icon size: 64×64 px SVG/PNG) for each category.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {Object.entries(technologies).map(([catKey, catData]: [string, any]) => {
              const catItems: any[] = catData?.items || [];
              return (
                <div
                  key={catKey}
                  className={`rounded-xl border p-4 space-y-3 ${
                    dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={catData?.label || catKey}
                      onChange={(e) =>
                        setData({
                          ...data,
                          technologies: { ...technologies, [catKey]: { ...catData, label: e.target.value } },
                        })
                      }
                      className={`${inputCls(dark)} text-xs font-bold ${dark ? 'text-yellow-300' : 'text-blue-600'}`}
                    />
                    <OutlineBtn
                      label="+ Add Tech"
                      dark={dark}
                      onClick={() =>
                        setData({
                          ...data,
                          technologies: {
                            ...technologies,
                            [catKey]: { ...catData, items: [...catItems, { name: '', icon: '' }] },
                          },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2.5">
                    {catItems.map((tItem, tIdx) => (
                      <div key={tIdx} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0">
                          {tItem.icon && (
                            <img src={resolveAssetUrl(tItem.icon)} alt="" className="w-full h-full object-contain" />
                          )}
                        </div>
                        <input
                          type="text"
                          value={tItem.name || ''}
                          placeholder="Tech name"
                          onChange={(e) => {
                            const nextItems = [...catItems];
                            nextItems[tIdx] = { ...nextItems[tIdx], name: e.target.value };
                            setData({ ...data, technologies: { ...technologies, [catKey]: { ...catData, items: nextItems } } });
                          }}
                          className={`w-28 sm:w-32 shrink-0 px-2.5 py-2 rounded-lg border text-xs outline-none ${
                            dark
                              ? 'bg-neutral-950 border-white/10 text-white focus:border-yellow-300'
                              : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                          }`}
                        />
                        <input
                          type="text"
                          value={tItem.icon || ''}
                          placeholder="Icon URL"
                          onChange={(e) => {
                            const nextItems = [...catItems];
                            nextItems[tIdx] = { ...nextItems[tIdx], icon: e.target.value };
                            setData({ ...data, technologies: { ...technologies, [catKey]: { ...catData, items: nextItems } } });
                          }}
                          className={`flex-1 min-w-[120px] px-2.5 py-2 rounded-lg border text-xs font-mono outline-none ${
                            dark
                              ? 'bg-neutral-950 border-white/10 text-slate-200 focus:border-yellow-300'
                              : 'bg-white border-slate-300 text-slate-700 focus:border-blue-600'
                          }`}
                        />
                        <label
                          className={`px-3 py-2 rounded-lg border text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                            dark
                              ? 'bg-yellow-300 border-yellow-300 text-neutral-950 hover:bg-yellow-200'
                              : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          Upload
                          <input
                            type="file"
                            accept="image/*,.svg"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const url = await uploadImage(file);
                              if (url) {
                                const nextItems = [...catItems];
                                nextItems[tIdx] = { ...nextItems[tIdx], icon: url };
                                setData({
                                  ...data,
                                  technologies: { ...technologies, [catKey]: { ...catData, items: nextItems } },
                                });
                              }
                              e.target.value = '';
                            }}
                          />
                        </label>
                        <RemoveBtn
                          label="✕"
                          onClick={() => {
                            const nextItems = catItems.filter((_, i) => i !== tIdx);
                            setData({ ...data, technologies: { ...technologies, [catKey]: { ...catData, items: nextItems } } });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FAQs Editor */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Frequently Asked Questions (FAQs)
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Edit, add, or remove questions and answers.
            </p>
          </div>
          <OutlineBtn
            label="+ Add FAQ"
            dark={dark}
            onClick={() => setData({ ...data, faqs: [...faqs, { q: '', a: '' }] })}
          />
        </div>
        <div className="space-y-3">
          {faqs.map((faq, fIdx) => (
            <div
              key={fIdx}
              className={`rounded-xl border p-4 space-y-2.5 ${
                dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                  FAQ #{fIdx + 1}
                </span>
                <RemoveBtn onClick={() => setData({ ...data, faqs: faqs.filter((_, i) => i !== fIdx) })} />
              </div>
              <input
                type="text"
                value={faq.q || ''}
                placeholder="Question"
                onChange={(e) => {
                  const next = [...faqs];
                  next[fIdx] = { ...next[fIdx], q: e.target.value };
                  setData({ ...data, faqs: next });
                }}
                className={`${inputCls(dark)} text-xs font-semibold`}
              />
              <textarea
                rows={2}
                value={faq.a || ''}
                placeholder="Answer"
                onChange={(e) => {
                  const next = [...faqs];
                  next[fIdx] = { ...next[fIdx], a: e.target.value };
                  setData({ ...data, faqs: next });
                }}
                className={`${inputCls(dark)} text-xs`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <PillSaveBtn label="Save Services Page" dark={dark} onClick={onSave} />
      </div>
    </div>
  );
}

/* =========================================================================
 * 3. ABOUT PAGE (Exact 1:1 port of tab-page-about.php)
 * ========================================================================= */
export function AboutPageTab({
  data,
  setData,
  dark,
  onSave,
}: {
  data: Record<string, any>;
  setData: (next: Record<string, any>) => void;
  dark: boolean;
  onSave: () => void;
}) {
  const intro = data.intro || {};
  const introParas: string[] = intro.paragraphs || ['', '', ''];
  const blocks: any[] = data.blocks || [];
  const whyChoose = data.whyChoose || {};
  const office = data.office || {};

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>About Page Manager</h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Manage About Us intro, What We Stand For, Our Mission, Our Vision, Why Choose Addymize, and office info.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/about"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors ${
              dark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Open Page ↗
          </a>
          <PillSaveBtn label="Save About Page" dark={dark} onClick={onSave} />
        </div>
      </div>

      <HeroEditor hero={data.hero} onChange={(hero) => setData({ ...data, hero })} dark={dark} />
      <SectionBgPicker
        label="Page Section Background Color"
        value={data.sectionBg}
        onChange={(sectionBg) => setData({ ...data, sectionBg })}
        dark={dark}
      />
      <SeoFields seo={data.seo} onChange={(seo) => setData({ ...data, seo })} dark={dark} />

      {/* About Us Intro (3 Paragraphs) */}
      <div className={`${cardCls(dark)} space-y-3`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>About Us Intro (3 Paragraphs)</h3>
        {[0, 1, 2].map((i) => (
          <Field key={i} label={`Paragraph ${i + 1}`} dark={dark}>
            <textarea
              rows={2}
              value={introParas[i] || ''}
              onChange={(e) => {
                const next = [...introParas];
                while (next.length < 3) next.push('');
                next[i] = e.target.value;
                setData({ ...data, intro: { ...intro, paragraphs: next } });
              }}
              className={inputCls(dark)}
            />
          </Field>
        ))}
      </div>

      {/* Blocks (What We Stand For, Our Mission, Our Vision) */}
      {blocks.map((block, bIdx) => (
        <div key={bIdx} className={`${cardCls(dark)} space-y-4`}>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            {block.title || `Section #${bIdx + 1}`}
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-3">
              <Field label="Section Title" dark={dark}>
                <input
                  type="text"
                  value={block.title || ''}
                  onChange={(e) => {
                    const next = [...blocks];
                    next[bIdx] = { ...next[bIdx], title: e.target.value };
                    setData({ ...data, blocks: next });
                  }}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Title"
                  value={block.titleStyle}
                  onChange={(titleStyle) => {
                    const next = [...blocks];
                    next[bIdx] = { ...next[bIdx], titleStyle };
                    setData({ ...data, blocks: next });
                  }}
                  dark={dark}
                />
              </Field>
              <Field label="Paragraphs (one per line)" dark={dark}>
                <textarea
                  rows={4}
                  value={Array.isArray(block.paragraphs) ? block.paragraphs.join('\n') : block.paragraphs || ''}
                  onChange={(e) => {
                    const next = [...blocks];
                    next[bIdx] = { ...next[bIdx], paragraphs: e.target.value.split('\n') };
                    setData({ ...data, blocks: next });
                  }}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Checklist Points (optional, one per line)" dark={dark}>
                <textarea
                  rows={3}
                  value={Array.isArray(block.points) ? block.points.join('\n') : block.points || ''}
                  onChange={(e) => {
                    const next = [...blocks];
                    next[bIdx] = { ...next[bIdx], points: e.target.value.split('\n') };
                    setData({ ...data, blocks: next });
                  }}
                  className={inputCls(dark)}
                />
              </Field>
            </div>
            <div className="space-y-3">
              <label className={`block text-xs font-semibold ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                Section Image (1100×750 px)
              </label>
              <div
                className={`rounded-xl overflow-hidden border aspect-video ${
                  dark ? 'border-white/10 bg-neutral-950' : 'border-slate-200 bg-slate-100'
                }`}
              >
                {block.image && (
                  <img src={resolveAssetUrl(block.image)} alt={block.title || ''} className="w-full h-full object-cover" />
                )}
              </div>
              <ImageUploadInput
                value={block.image}
                onChange={(image) => {
                  const next = [...blocks];
                  next[bIdx] = { ...next[bIdx], image };
                  setData({ ...data, blocks: next });
                }}
                dark={dark}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Why Choose Addymize */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Why Choose Addymize</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <Field label="Subheading" dark={dark}>
              <input
                type="text"
                value={whyChoose.subheading || ''}
                onChange={(e) => setData({ ...data, whyChoose: { ...whyChoose, subheading: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
          <div>
            <Field label="Center Image" dark={dark}>
              <ImageUploadInput
                value={whyChoose.image}
                onChange={(image) => setData({ ...data, whyChoose: { ...whyChoose, image } })}
                dark={dark}
              />
            </Field>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['left', 'right'] as const).map((side) =>
            (whyChoose[side] || []).map((wItem: any, wIdx: number) => (
              <div
                key={`${side}-${wIdx}`}
                className={`rounded-xl border p-4 space-y-2 ${
                  dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                  {side === 'left' ? 'Left Cards' : 'Right Cards'} #{wIdx + 1}
                </span>
                <input
                  type="text"
                  value={wItem.title || ''}
                  onChange={(e) => {
                    const nextSide = [...(whyChoose[side] || [])];
                    nextSide[wIdx] = { ...nextSide[wIdx], title: e.target.value };
                    setData({ ...data, whyChoose: { ...whyChoose, [side]: nextSide } });
                  }}
                  className={`${inputCls(dark)} text-xs font-semibold`}
                />
                <textarea
                  rows={2}
                  value={wItem.text || ''}
                  onChange={(e) => {
                    const nextSide = [...(whyChoose[side] || [])];
                    nextSide[wIdx] = { ...nextSide[wIdx], text: e.target.value };
                    setData({ ...data, whyChoose: { ...whyChoose, [side]: nextSide } });
                  }}
                  className={`${inputCls(dark)} text-xs`}
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Registered Office */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Registered Office</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3">
            <Field label="Office Address" dark={dark}>
              <input
                type="text"
                value={office.address || ''}
                onChange={(e) => setData({ ...data, office: { ...office, address: e.target.value } })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
          <Field label="Office Title" dark={dark}>
            <input
              type="text"
              value={office.title || 'Registered Office'}
              onChange={(e) => setData({ ...data, office: { ...office, title: e.target.value } })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Email" dark={dark}>
            <input
              type="email"
              value={office.email || ''}
              onChange={(e) => setData({ ...data, office: { ...office, email: e.target.value } })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Phone" dark={dark}>
            <input
              type="text"
              value={office.phone || ''}
              onChange={(e) => setData({ ...data, office: { ...office, phone: e.target.value } })}
              className={inputCls(dark)}
            />
          </Field>
        </div>
      </div>
    </div>
  );
}
