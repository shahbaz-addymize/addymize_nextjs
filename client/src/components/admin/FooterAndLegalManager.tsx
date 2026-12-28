'use client';

import { useState } from 'react';
import { Field, SectionBgPicker, TextStyleControl, cardCls, inputCls } from './AdminUI';

type SubTab = 'footer' | 'privacy-policy' | 'terms-of-service' | 'refund-policy';

function PillSaveBtn({ label, dark, onClick }: { label: string; dark: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
        dark
          ? 'bg-yellow-300 text-neutral-950 hover:bg-yellow-200'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
    >
      {label}
    </button>
  );
}

export default function FooterAndLegalManager({
  footer,
  onFooterChange,
  legal,
  onLegalChange,
  onSaveFooter,
  onSaveLegal,
  dark,
  activeSub,
  onSubChange,
}: {
  footer: Record<string, any>;
  onFooterChange: (next: Record<string, any>) => void;
  legal: Record<string, any>;
  onLegalChange: (next: Record<string, any>) => void;
  onSaveFooter: () => Promise<void>;
  onSaveLegal: () => Promise<void>;
  dark: boolean;
  activeSub?: SubTab;
  onSubChange?: (next: SubTab) => void;
}) {
  const [internalSub, setInternalSub] = useState<SubTab>('footer');
  const sub = activeSub ?? internalSub;
  const _setSub = onSubChange ?? setInternalSub;
  void _setSub;

  const updateLinkList = (key: string, idx: number, field: 'label' | 'href', val: string) => {
    const list = Array.isArray(footer[key]) ? [...footer[key]] : [];
    list[idx] = { ...list[idx], [field]: val };
    onFooterChange({ ...footer, [key]: list });
  };

  const addLink = (key: string) => {
    const list = Array.isArray(footer[key]) ? [...footer[key]] : [];
    list.push({ label: '', href: '' });
    onFooterChange({ ...footer, [key]: list });
  };

  const removeLink = (key: string, idx: number) => {
    const list = Array.isArray(footer[key]) ? [...footer[key]] : [];
    list.splice(idx, 1);
    onFooterChange({ ...footer, [key]: list });
  };

  if (sub === 'footer') {
    const columns = [
      { key: 'productsLinks', titleKey: 'productsTitle', defaultTitle: 'Products' },
      { key: 'servicesLinks', titleKey: 'servicesTitle', defaultTitle: 'Services' },
      { key: 'companyLinks', titleKey: 'companyTitle', defaultTitle: 'Company' },
    ];

    return (
      <div className="space-y-6 w-full">
        {/* Header */}
        <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                Footer Controller
              </h2>
            </div>
            <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Manage brand info, clickable contact details, social links, footer columns, and the Pay Now button.
            </p>
          </div>
          <PillSaveBtn label="Save Footer" dark={dark} onClick={onSaveFooter} />
        </div>

        {/* Brand & Contact Details */}
        <SectionBgPicker
          label="Footer Background Color"
          value={footer.bgColor}
          onChange={(bgColor) => onFooterChange({ ...footer, bgColor })}
          dark={dark}
        />
        <div className={`${cardCls(dark)} space-y-4`}>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Brand &amp; Contact Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Field label="Brand Description" dark={dark}>
                <textarea
                  rows={2}
                  value={footer.description || ''}
                  onChange={(e) => onFooterChange({ ...footer, description: e.target.value })}
                  className={inputCls(dark)}
                />
                <TextStyleControl
                  label="Description"
                  value={footer.descriptionStyle}
                  onChange={(descriptionStyle) => onFooterChange({ ...footer, descriptionStyle })}
                  dark={dark}
                />
              </Field>
            </div>
            <Field label="Office Address" dark={dark}>
              <input
                type="text"
                value={footer.address || ''}
                onChange={(e) => onFooterChange({ ...footer, address: e.target.value })}
                className={inputCls(dark)}
              />
              <TextStyleControl
                label="Address"
                value={footer.addressStyle}
                onChange={(addressStyle) => onFooterChange({ ...footer, addressStyle })}
                dark={dark}
              />
            </Field>
            <Field label="Google Maps Link" dark={dark}>
              <input
                type="text"
                value={footer.mapsUrl || ''}
                onChange={(e) => onFooterChange({ ...footer, mapsUrl: e.target.value })}
                className={inputCls(dark)}
              />
            </Field>
            <Field label="Phone Number" dark={dark}>
              <input
                type="text"
                value={footer.phone || ''}
                onChange={(e) => onFooterChange({ ...footer, phone: e.target.value })}
                className={inputCls(dark)}
              />
              <TextStyleControl
                label="Phone"
                value={footer.phoneStyle}
                onChange={(phoneStyle) => onFooterChange({ ...footer, phoneStyle })}
                dark={dark}
              />
            </Field>
            <Field label="Email Address" dark={dark}>
              <input
                type="email"
                value={footer.email || ''}
                onChange={(e) => onFooterChange({ ...footer, email: e.target.value })}
                className={inputCls(dark)}
              />
              <TextStyleControl
                label="Email"
                value={footer.emailStyle}
                onChange={(emailStyle) => onFooterChange({ ...footer, emailStyle })}
                dark={dark}
              />
            </Field>
          </div>
        </div>

        {/* Social Links & Payments Button */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`${cardCls(dark)} space-y-4`}>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Social Media Links
            </h3>
            <div className="space-y-3">
              <Field label="Facebook URL" dark={dark}>
                <input
                  type="text"
                  value={footer.facebook || ''}
                  placeholder="#facebook"
                  onChange={(e) => onFooterChange({ ...footer, facebook: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="LinkedIn URL" dark={dark}>
                <input
                  type="text"
                  value={footer.linkedin || ''}
                  placeholder="#linkedin"
                  onChange={(e) => onFooterChange({ ...footer, linkedin: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Instagram URL" dark={dark}>
                <input
                  type="text"
                  value={footer.instagram || ''}
                  placeholder="#instagram"
                  onChange={(e) => onFooterChange({ ...footer, instagram: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
            </div>
          </div>

          <div className={`${cardCls(dark)} space-y-4`}>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Payments / Pay Now Button
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Column Title" dark={dark}>
                <input
                  type="text"
                  value={footer.payTitle || 'Payments'}
                  onChange={(e) => onFooterChange({ ...footer, payTitle: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <Field label="Button Text" dark={dark}>
                <input
                  type="text"
                  value={footer.payButtonText || 'Pay Now'}
                  onChange={(e) => onFooterChange({ ...footer, payButtonText: e.target.value })}
                  className={inputCls(dark)}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Short Description" dark={dark}>
                  <input
                    type="text"
                    value={footer.payText || ''}
                    onChange={(e) => onFooterChange({ ...footer, payText: e.target.value })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Payment Link / URL (/pay, Razorpay, Stripe, etc.)" dark={dark}>
                  <input
                    type="text"
                    value={footer.payButtonUrl || '/pay'}
                    onChange={(e) => onFooterChange({ ...footer, payButtonUrl: e.target.value })}
                    className={inputCls(dark)}
                  />
                </Field>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Link Columns (3-Column Exact PHP layout) */}
        <div className={`${cardCls(dark)} space-y-5`}>
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Footer Link Columns
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Add, edit, or remove links using the Name and URL fields below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {columns.map((col) => {
              const list: any[] = Array.isArray(footer[col.key]) ? footer[col.key] : [];
              return (
                <div
                  key={col.key}
                  className={`rounded-xl border p-4 space-y-3 ${
                    dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Column Title
                    </label>
                    <input
                      type="text"
                      value={footer[col.titleKey] ?? col.defaultTitle}
                      onChange={(e) => onFooterChange({ ...footer, [col.titleKey]: e.target.value })}
                      className={`${inputCls(dark)} text-xs font-bold ${dark ? 'text-yellow-300' : 'text-blue-600'}`}
                    />
                  </div>

                  <div className="space-y-2.5">
                    {list.map((lnk, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="flex-1 grid grid-cols-1 gap-1.5">
                          <input
                            type="text"
                            value={lnk.label || ''}
                            placeholder="Link Name"
                            onChange={(e) => updateLinkList(col.key, idx, 'label', e.target.value)}
                            className={`${inputCls(dark)} py-1.5 text-xs`}
                          />
                          <input
                            type="text"
                            value={lnk.href || ''}
                            placeholder="URL (e.g. /about or https://...)"
                            onChange={(e) => updateLinkList(col.key, idx, 'href', e.target.value)}
                            className={`${inputCls(dark)} py-1.5 text-[11px] font-mono`}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLink(col.key, idx)}
                          title="Remove link"
                          className="mt-1 w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 hover:bg-rose-500/25 flex items-center justify-center text-xs shrink-0 transition-colors cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => addLink(col.key)}
                    className={`w-full py-2 rounded-lg border border-dashed text-xs font-semibold transition-colors cursor-pointer ${
                      dark
                        ? 'border-white/20 text-slate-300 hover:text-white hover:border-yellow-300/60 hover:bg-white/[0.03]'
                        : 'border-slate-300 text-slate-600 hover:text-blue-600 hover:border-blue-400 hover:bg-blue-50/40'
                    }`}
                  >
                    + Add Link
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Copyright Bar */}
        <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-end justify-between gap-4`}>
          <div className="flex-1">
            <Field label={`Copyright Text (displayed after © ${new Date().getFullYear()})`} dark={dark}>
              <input
                type="text"
                value={footer.copyright || ''}
                onChange={(e) => onFooterChange({ ...footer, copyright: e.target.value })}
                className={inputCls(dark)}
              />
              <TextStyleControl
                label="Copyright"
                value={footer.copyrightStyle}
                onChange={(copyrightStyle) => onFooterChange({ ...footer, copyrightStyle })}
                dark={dark}
              />
            </Field>
          </div>
          <PillSaveBtn label="Save Footer" dark={dark} onClick={onSaveFooter} />
        </div>
      </div>
    );
  }

  // Legal Policy Editor (Privacy Policy / Terms of Service / Refund Policy)
  const doc = legal[sub] || {};
  const sections: any[] = Array.isArray(doc.sections) ? doc.sections : [];
  const titleMap: Record<Exclude<SubTab, 'footer'>, string> = {
    'privacy-policy': 'Privacy Policy',
    'terms-of-service': 'Terms of Service',
    'refund-policy': 'Refund Policy',
  };

  const updatePolicy = (patch: Record<string, any>) => {
    onLegalChange({
      ...legal,
      [sub]: { ...doc, ...patch },
    });
  };

  return (
    <div className="space-y-6 w-full">
      <div className={`${cardCls(dark)} flex flex-wrap items-center justify-between gap-3`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            {titleMap[sub]}
          </h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Edit page heading, effective date, intro text, and policy sections.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`/${sub}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors ${
              dark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Open Page ↗
          </a>
          <PillSaveBtn label="Save Policy" dark={dark} onClick={onSaveLegal} />
        </div>
      </div>

      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Heading" dark={dark}>
            <input
              type="text"
              value={doc.title || titleMap[sub]}
              onChange={(e) => updatePolicy({ title: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Last Updated" dark={dark}>
            <input
              type="text"
              value={doc.lastUpdated || ''}
              placeholder="e.g. December 2026"
              onChange={(e) => updatePolicy({ lastUpdated: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Intro / Summary" dark={dark}>
              <textarea
                rows={3}
                value={doc.intro || ''}
                onChange={(e) => updatePolicy({ intro: e.target.value })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Policy Sections ({sections.length})
          </h3>
          <button
            type="button"
            onClick={() => updatePolicy({ sections: [...sections, { heading: '', body: '' }] })}
            className={`px-4 py-1.5 rounded-full border text-xs font-semibold cursor-pointer ${
              dark ? 'bg-white/10 border-white/15 text-white hover:bg-white/15' : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
            }`}
          >
            + Add Section
          </button>
        </div>

        <div className="space-y-3">
          {sections.map((sec, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-4 space-y-3 ${
                dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>
                  Section #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => updatePolicy({ sections: sections.filter((_, i) => i !== idx) })}
                  className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/25 cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <input
                type="text"
                value={sec.heading || ''}
                placeholder="Section Heading"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...next[idx], heading: e.target.value };
                  updatePolicy({ sections: next });
                }}
                className={`${inputCls(dark)} text-xs font-semibold`}
              />
              <textarea
                rows={3}
                value={sec.body || ''}
                placeholder="Section content..."
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...next[idx], body: e.target.value };
                  updatePolicy({ sections: next });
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
