'use client';

import { useMemo, useState } from 'react';
import { BtnColorControl, Field, ImageUploadInput, ThemeSwatches, cardCls, inputCls } from './AdminUI';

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

/* =========================================================================
 * 1. POPUP FORM (Exact port of tab-popup-form.php)
 * ========================================================================= */
const POPUP_PAGE_LABELS: [string, string][] = [
  ['home', 'Home Page'],
  ['products', 'Products Page'],
  ['services', 'Services Page'],
  ['about', 'About Page'],
  ['blog', 'Blog Listing Page'],
  ['blog-post', 'Blog Article Page'],
  ['privacy-policy', 'Privacy Policy Page'],
  ['terms-of-service', 'Terms of Service Page'],
  ['refund-policy', 'Refund Policy Page'],
];

const POPUP_BTN_LABELS: [string, string][] = [
  ['navbarContact', 'Navbar "Contact" Button'],
  ['heroCta', 'Hero Banner CTA Buttons'],
  ['cardCta', 'Product / Service Card Buttons'],
  ['footerCta', 'Footer Contact & Pay Now'],
];

export function PopupFormTab({
  popup,
  setPopup,
  dark,
  onSave,
}: {
  popup: Record<string, any>;
  setPopup: (next: Record<string, any>) => void;
  dark: boolean;
  onSave: () => void;
}) {
  const enabled = popup.enabled !== false;
  const enabledPages: Record<string, boolean> = popup.enabledPages || {
    home: true,
    products: true,
    services: true,
    about: true,
    blog: true,
    'blog-post': true,
  };
  const enabledButtons: Record<string, boolean> = popup.enabledButtons || {
    navbarContact: true,
    heroCta: true,
    cardCta: true,
    footerCta: true,
  };
  const highlightsText = Array.isArray(popup.highlights) ? popup.highlights.join('\n') : popup.highlights || '';
  const interestsText = Array.isArray(popup.interests) ? popup.interests.join('\n') : popup.interests || '';

  return (
    <div className="space-y-6 w-full">
      {/* Header & ON/OFF Toggle Card */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Popup Inquiry Form Controls
          </h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Toggle the 2-column popup form ON/OFF and customize its content.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <label
            className={`inline-flex items-center gap-3 cursor-pointer px-4 py-2 rounded-full border ${
              dark ? 'bg-neutral-950 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className={`text-xs font-semibold ${enabled ? 'text-emerald-500' : dark ? 'text-slate-400' : 'text-slate-500'}`}>
              {enabled ? 'Popup ON' : 'Popup OFF'}
            </span>
            <span className="relative inline-flex items-center">
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => setPopup({ ...popup, enabled: e.target.checked })}
                className="sr-only peer"
              />
              <span className="w-11 h-6 bg-slate-600 rounded-full peer peer-checked:bg-emerald-500 transition-colors" />
              <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-[translate,transform] peer-checked:translate-x-5" />
            </span>
          </label>
          <PillSaveBtn label="Save Popup Settings" dark={dark} onClick={onSave} />
        </div>
      </div>

      {/* Left Panel Content & Timing */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
          Left Panel Content &amp; Timing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Badge Label" dark={dark}>
            <input
              type="text"
              value={popup.badge || ''}
              onChange={(e) => setPopup({ ...popup, badge: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Auto-Open Delay (seconds, 0 = only on button click)" dark={dark}>
            <input
              type="number"
              min={0}
              max={120}
              value={popup.autoOpenDelay ?? 5}
              onChange={(e) => setPopup({ ...popup, autoOpenDelay: Number(e.target.value) })}
              className={inputCls(dark)}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Heading" dark={dark}>
              <input
                type="text"
                value={popup.heading || ''}
                onChange={(e) => setPopup({ ...popup, heading: e.target.value })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Description" dark={dark}>
              <textarea
                rows={2}
                value={popup.description || ''}
                onChange={(e) => setPopup({ ...popup, description: e.target.value })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
          <Field label="Contact Email" dark={dark}>
            <input
              type="email"
              value={popup.email || ''}
              onChange={(e) => setPopup({ ...popup, email: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Contact Phone / WhatsApp" dark={dark}>
            <input
              type="text"
              value={popup.phone || ''}
              onChange={(e) => setPopup({ ...popup, phone: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Submit Button Text" dark={dark}>
            <input
              type="text"
              value={popup.ctaText || 'Send Request'}
              onChange={(e) => setPopup({ ...popup, ctaText: e.target.value })}
              className={inputCls(dark)}
            />
          </Field>
        </div>
      </div>

      {/* Page & Button Trigger Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${cardCls(dark)} space-y-3`}>
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Auto-Open On Pages</h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Choose which pages can auto-open the popup after the delay.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {POPUP_PAGE_LABELS.map(([pKey, pLabel]) => (
              <label
                key={pKey}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 cursor-pointer ${
                  dark
                    ? 'bg-neutral-950/70 border-white/10 hover:border-white/25'
                    : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                }`}
              >
                <span className={`text-xs font-semibold ${dark ? 'text-white' : 'text-slate-800'}`}>{pLabel}</span>
                <input
                  type="checkbox"
                  checked={Boolean(enabledPages[pKey])}
                  onChange={(e) =>
                    setPopup({ ...popup, enabledPages: { ...enabledPages, [pKey]: e.target.checked } })
                  }
                  className={`w-4 h-4 shrink-0 cursor-pointer ${dark ? 'accent-yellow-300' : 'accent-blue-600'}`}
                />
              </label>
            ))}
          </div>
        </div>

        <div className={`${cardCls(dark)} space-y-3`}>
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Buttons That Open Popup</h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Uncheck any button group to scroll to the quote section instead of opening the popup.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {POPUP_BTN_LABELS.map(([bKey, bLabel]) => (
              <label
                key={bKey}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 cursor-pointer ${
                  dark
                    ? 'bg-neutral-950/70 border-white/10 hover:border-white/25'
                    : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                }`}
              >
                <span className={`text-xs font-semibold ${dark ? 'text-white' : 'text-slate-800'}`}>{bLabel}</span>
                <input
                  type="checkbox"
                  checked={Boolean(enabledButtons[bKey])}
                  onChange={(e) =>
                    setPopup({ ...popup, enabledButtons: { ...enabledButtons, [bKey]: e.target.checked } })
                  }
                  className={`w-4 h-4 shrink-0 cursor-pointer ${dark ? 'accent-yellow-300' : 'accent-blue-600'}`}
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Highlights & Dropdown Options */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${cardCls(dark)} space-y-3`}>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Trust Highlights (one per line)
          </h3>
          <textarea
            rows={5}
            value={highlightsText}
            onChange={(e) =>
              setPopup({
                ...popup,
                highlights: e.target.value.split('\n').map((s) => s.trimEnd()),
              })
            }
            className={inputCls(dark)}
          />
        </div>
        <div className={`${cardCls(dark)} space-y-3`}>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Service / Product Dropdown Options (one per line)
          </h3>
          <textarea
            rows={5}
            value={interestsText}
            onChange={(e) =>
              setPopup({
                ...popup,
                interests: e.target.value.split('\n').map((s) => s.trimEnd()),
              })
            }
            className={inputCls(dark)}
          />
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. LEADS CRM (Exact port of tab-leads.php)
 * ========================================================================= */
const STATUS_OPTIONS = [
  ['new', 'New'],
  ['contacted', 'Contacted'],
  ['qualified', 'Qualified'],
  ['converted', 'Converted'],
  ['closed', 'Closed'],
];

const ASSIGNEE_OPTIONS = ['', 'Aniket', 'Sales Team', 'Tech Team', 'Support'];

const STATUS_BADGE_MAP: Record<string, string> = {
  new: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  contacted: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  qualified: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
  converted: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  closed: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
};

export function LeadsTab({
  leads,
  dark,
  onUpdateLead,
  onDeleteLead,
}: {
  leads: any[];
  dark: boolean;
  onUpdateLead: (id: string, patch: { status?: string; assigned_to?: string }) => void;
  onDeleteLead: (id: string) => void;
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [interestFilter, setInterestFilter] = useState('');

  const { counts, unassigned, interests } = useMemo(() => {
    const c: Record<string, number> = { new: 0, contacted: 0, qualified: 0, converted: 0, closed: 0 };
    let u = 0;
    const set = new Set<string>();
    leads.forEach((l) => {
      const st = l.status || 'new';
      if (st in c) c[st]++;
      if (!l.assigned_to) u++;
      if (l.interest) set.add(l.interest);
    });
    return { counts: c, unassigned: u, interests: Array.from(set) };
  }, [leads]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      const blob = `${l.name || ''} ${l.email || ''} ${l.phone || ''} ${l.interest || ''} ${l.message || ''}`.toLowerCase();
      if (q && !blob.includes(q)) return false;
      if (statusFilter && (l.status || 'new') !== statusFilter) return false;
      if (assigneeFilter === '__unassigned__' && l.assigned_to) return false;
      if (assigneeFilter && assigneeFilter !== '__unassigned__' && l.assigned_to !== assigneeFilter) return false;
      if (interestFilter && l.interest !== interestFilter) return false;
      return true;
    });
  }, [leads, search, statusFilter, assigneeFilter, interestFilter]);

  return (
    <div className={`${cardCls(dark)} space-y-4 sm:space-y-5 w-full`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className={`text-base sm:text-lg font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Leads &amp; Quote Inquiries ({filtered.length}/{leads.length})
          </h2>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Filter inquiries, assign team members, and track lead status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
          <span className="px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400">
            New: {counts.new}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400">
            Contacted: {counts.contacted}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            Converted: {counts.converted}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400">
            Unassigned: {unassigned}
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      {leads.length > 0 && (
        <div
          className={`flex flex-wrap items-center gap-2 p-3 rounded-xl border ${
            dark ? 'bg-neutral-950/70 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, email..."
            className={`flex-1 min-w-[180px] rounded-lg border px-3 py-1.5 text-xs outline-none ${
              dark ? 'bg-neutral-900 border-white/10 text-white placeholder-slate-500 focus:border-yellow-300' : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
            }`}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs ${
              dark ? 'bg-neutral-900 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'
            }`}
          >
            <option value="">Status: All</option>
            {STATUS_OPTIONS.map(([k, lbl]) => (
              <option key={k} value={k}>
                {lbl}
              </option>
            ))}
          </select>
          <select
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs ${
              dark ? 'bg-neutral-900 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'
            }`}
          >
            <option value="">Assignee: All</option>
            <option value="__unassigned__">Unassigned</option>
            {ASSIGNEE_OPTIONS.filter(Boolean).map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <select
            value={interestFilter}
            onChange={(e) => setInterestFilter(e.target.value)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs ${
              dark ? 'bg-neutral-900 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'
            }`}
          >
            <option value="">Product: All</option>
            {interests.map((it) => (
              <option key={it} value={it}>
                {it}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setStatusFilter('');
              setAssigneeFilter('');
              setInterestFilter('');
            }}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
              dark ? 'bg-white/10 hover:bg-white/15 text-slate-200' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            Reset
          </button>
        </div>
      )}

      {/* Card List (Exact PHP tab-leads.php) */}
      {leads.length === 0 ? (
        <div
          className={`rounded-xl border p-8 text-center text-sm text-slate-400 ${
            dark ? 'bg-neutral-800/40 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          No leads or quote inquiries received yet.
        </div>
      ) : filtered.length === 0 ? (
        <div
          className={`rounded-xl border p-6 text-center text-xs text-slate-400 ${
            dark ? 'bg-neutral-800/40 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          No leads match the selected filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => {
            const st = lead.status || 'new';
            const assignee = lead.assigned_to || '';
            const phone = lead.phone || '';
            const waDigits = phone.replace(/\D+/g, '');
            const badgeCls = STATUS_BADGE_MAP[st] || STATUS_BADGE_MAP.new;

            return (
              <div
                key={lead.id}
                className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                  dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className={`text-sm sm:text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                      {lead.name}
                    </h3>
                    {lead.interest && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          dark ? 'bg-yellow-300 text-neutral-950' : 'bg-blue-600 text-white'
                        }`}
                      >
                        {lead.interest}
                      </span>
                    )}
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${badgeCls}`}>
                      {st}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[10px] font-medium ${
                        dark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      {assignee ? `Assigned: ${assignee}` : 'Unassigned'}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">{lead.created_at || ''}</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    {lead.email && (
                      <a href={`mailto:${lead.email}`} className="text-sky-500 hover:underline break-all">
                        {lead.email}
                      </a>
                    )}
                    {phone && (
                      <a href={`tel:${phone}`} className={`font-medium hover:underline ${dark ? 'text-slate-200' : 'text-slate-700'}`}>
                        {phone}
                      </a>
                    )}
                  </div>
                  {lead.message && (
                    <p className={`text-xs sm:text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {lead.message}
                    </p>
                  )}
                </div>

                <div
                  className={`pt-2.5 border-t flex flex-col md:flex-row md:items-center justify-between gap-2.5 ${
                    dark ? 'border-white/10' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {phone && (
                      <a
                        href={`tel:${phone}`}
                        className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold ${
                          dark ? 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Call
                      </a>
                    )}
                    {waDigits && (
                      <a
                        href={`https://wa.me/${waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-emerald-500 hover:bg-emerald-500/25"
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={st}
                      onChange={(e) => onUpdateLead(lead.id, { status: e.target.value })}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                        dark ? 'bg-neutral-900 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      {STATUS_OPTIONS.map(([k, lbl]) => (
                        <option key={k} value={k}>
                          {lbl}
                        </option>
                      ))}
                    </select>
                    <select
                      value={assignee}
                      onChange={(e) => onUpdateLead(lead.id, { assigned_to: e.target.value })}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                        dark ? 'bg-neutral-900 border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      {ASSIGNEE_OPTIONS.map((a) => (
                        <option key={a || 'none'} value={a}>
                          {a || 'Unassigned'}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => onDeleteLead(lead.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/30 text-xs font-semibold text-red-400 hover:bg-red-500/25 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 3. PAYMENTS (Exact port of tab-payments.php)
 * ========================================================================= */
export function PaymentsTab({
  paySettings,
  setPaySettings,
  payments,
  dark,
  onSaveSettings,
  onDeletePayment,
}: {
  paySettings: Record<string, any>;
  setPaySettings: (next: Record<string, any>) => void;
  payments: any[];
  dark: boolean;
  onSaveSettings: () => void;
  onDeletePayment: (id: string) => void;
}) {
  const [search, setSearch] = useState('');
  const [unlockSecret, setUnlockSecret] = useState(false);

  const isEnabled = Boolean(paySettings.razorpayEnabled);
  const hasSecret = Boolean(paySettings.hasKeySecret);

  let totalPaid = 0;
  let paidCount = 0;
  let otherCount = 0;
  payments.forEach((p) => {
    if ((p.status || '').toLowerCase() === 'paid') {
      totalPaid += Number(p.amount_inr || p.amount || 0);
      paidCount++;
    } else {
      otherCount++;
    }
  });

  const filteredPayments = payments.filter((row) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const hay = `${row.name || ''} ${row.email || ''} ${row.order_id || ''} ${row.payment_id || ''}`.toLowerCase();
    return hay.includes(q);
  });

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Payments &amp; Razorpay Gateway
            </h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                isEnabled
                  ? 'bg-blue-500/20 text-blue-500 border border-blue-500/30'
                  : dark
                    ? 'bg-white/10 text-slate-400'
                    : 'bg-slate-100 text-slate-500'
              }`}
            >
              {isEnabled ? `${String(paySettings.mode || 'test').toUpperCase()} MODE` : 'Disabled'}
            </span>
          </div>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Configure Razorpay keys and track all client transactions from <code>/pay</code>.
          </p>
        </div>
        <a
          href="/pay"
          target="_blank"
          rel="noopener noreferrer"
          className={`px-4 py-2 rounded-full border text-xs font-semibold shrink-0 transition-colors ${
            dark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          Open /pay Page ↗
        </a>
      </div>

      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={cardCls(dark)}>
          <p className="text-xs uppercase tracking-wider text-slate-400">Total Collected</p>
          <p className="text-3xl font-bold text-emerald-500 mt-2">
            ₹{totalPaid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className={cardCls(dark)}>
          <p className="text-xs uppercase tracking-wider text-slate-400">Paid Transactions</p>
          <p className={`text-3xl font-bold mt-2 ${dark ? 'text-white' : 'text-slate-900'}`}>{paidCount}</p>
        </div>
        <div className={cardCls(dark)}>
          <p className="text-xs uppercase tracking-wider text-slate-400">Pending / Failed</p>
          <p className="text-3xl font-bold text-amber-500 mt-2">{otherCount}</p>
        </div>
      </div>

      {/* Razorpay API Configuration */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Razorpay API Configuration
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Add your Key ID &amp; Key Secret from Razorpay Dashboard → Settings → API Keys.
          </p>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
            dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div>
            <p className={`text-xs font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Enable Online Payments (/pay)
            </p>
            <p className="text-[11px] text-slate-400">
              When OFF, visitors see a setup pending notice instead of checkout.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={isEnabled}
              onChange={(e) => setPaySettings({ ...paySettings, razorpayEnabled: e.target.checked })}
              className="sr-only peer"
            />
            <span className="w-11 h-6 bg-slate-600 rounded-full peer peer-checked:bg-emerald-500 transition-colors" />
            <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-[translate,transform] peer-checked:translate-x-5" />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Field label="Select Active Payment Gateway" dark={dark}>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {(
                  [
                    { key: 'razorpay', name: 'Razorpay', desc: 'UPI / Cards / Net' },
                    { key: 'phonepe', name: 'PhonePe', desc: 'PG / UPI Intent' },
                    { key: 'cashfree', name: 'Cashfree', desc: 'Payments / UPI' },
                    { key: 'payu', name: 'PayU', desc: 'Cards / Wallets' },
                    { key: 'paytm', name: 'Paytm', desc: 'UPI / Wallet' },
                  ] as const
                ).map((gw) => {
                  const active = (paySettings.activeGateway || 'razorpay') === gw.key;
                  return (
                    <button
                      key={gw.key}
                      type="button"
                      onClick={() => setPaySettings({ ...paySettings, activeGateway: gw.key })}
                      className={`text-left rounded-xl border p-3 transition-all cursor-pointer ${
                        active
                          ? dark
                            ? 'border-yellow-300 ring-2 ring-yellow-300/30 bg-yellow-300/10'
                            : 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50'
                          : dark
                            ? 'border-white/10 bg-neutral-950/60 hover:border-white/25'
                            : 'border-slate-200 bg-slate-50 hover:border-slate-400'
                      }`}
                    >
                      <p className={`text-xs font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{gw.name}</p>
                      <p className={`text-[10px] mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{gw.desc}</p>
                    </button>
                  );
                })}
              </div>
            </Field>
          </div>

          <Field label="Mode" dark={dark}>
            <select
              value={paySettings.mode || 'test'}
              onChange={(e) => setPaySettings({ ...paySettings, mode: e.target.value })}
              className={inputCls(dark)}
            >
              <option value="test">Test / Sandbox Mode</option>
              <option value="live">Live / Production Mode</option>
            </select>
          </Field>
          <Field label="Business Name on Checkout" dark={dark}>
            <input
              type="text"
              value={paySettings.businessName || ''}
              onChange={(e) => setPaySettings({ ...paySettings, businessName: e.target.value })}
              placeholder="Addymize Web Solutions"
              className={inputCls(dark)}
            />
          </Field>

          {(paySettings.activeGateway || 'razorpay') === 'razorpay' && (
            <>
              <Field label="Razorpay Key ID" dark={dark}>
                <input
                  type="text"
                  value={paySettings.razorpayKeyId || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, razorpayKeyId: e.target.value })}
                  placeholder="rzp_test_xxxxxxxxxxxx"
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
              <Field label={hasSecret ? 'Razorpay Key Secret (Locked)' : 'Razorpay Key Secret'} dark={dark}>
                {hasSecret && !unlockSecret ? (
                  <div className="flex items-center gap-2">
                    <input type="password" value="••••••••••••••••" disabled className={`${inputCls(dark)} opacity-60`} />
                    <button
                      type="button"
                      onClick={() => setUnlockSecret(true)}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                        dark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <input
                    type="password"
                    value={paySettings.razorpayKeySecret || ''}
                    onChange={(e) => setPaySettings({ ...paySettings, razorpayKeySecret: e.target.value })}
                    placeholder="Paste your Razorpay Key Secret"
                    className={`${inputCls(dark)} font-mono`}
                  />
                )}
              </Field>
            </>
          )}

          {paySettings.activeGateway === 'phonepe' && (
            <>
              <Field label="PhonePe Merchant ID" dark={dark}>
                <input
                  type="text"
                  value={paySettings.phonepeMerchantId || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, phonepeMerchantId: e.target.value })}
                  placeholder="PGTESTPAYUAT"
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
              <Field label="PhonePe Salt Index" dark={dark}>
                <input
                  type="text"
                  value={paySettings.phonepeSaltIndex || '1'}
                  onChange={(e) => setPaySettings({ ...paySettings, phonepeSaltIndex: e.target.value })}
                  placeholder="1"
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
              <div className="md:col-span-2">
                <Field label={paySettings.hasPhonepeSalt ? 'PhonePe Salt Key (Saved & Locked)' : 'PhonePe Salt Key'} dark={dark}>
                  <input
                    type="password"
                    value={paySettings.phonepeSaltKey || ''}
                    onChange={(e) => setPaySettings({ ...paySettings, phonepeSaltKey: e.target.value })}
                    placeholder={paySettings.hasPhonepeSalt ? 'Leave blank to keep saved key' : 'Paste PhonePe Salt Key'}
                    className={`${inputCls(dark)} font-mono`}
                  />
                </Field>
              </div>
            </>
          )}

          {paySettings.activeGateway === 'cashfree' && (
            <>
              <Field label="Cashfree App ID" dark={dark}>
                <input
                  type="text"
                  value={paySettings.cashfreeAppId || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, cashfreeAppId: e.target.value })}
                  placeholder="TEST123456..."
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
              <Field label={paySettings.hasCashfreeSecret ? 'Cashfree Secret Key (Saved & Locked)' : 'Cashfree Secret Key'} dark={dark}>
                <input
                  type="password"
                  value={paySettings.cashfreeSecretKey || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, cashfreeSecretKey: e.target.value })}
                  placeholder={paySettings.hasCashfreeSecret ? 'Leave blank to keep saved key' : 'Paste Cashfree Secret Key'}
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
            </>
          )}

          {paySettings.activeGateway === 'payu' && (
            <>
              <Field label="PayU Merchant Key" dark={dark}>
                <input
                  type="text"
                  value={paySettings.payuMerchantKey || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, payuMerchantKey: e.target.value })}
                  placeholder="gtKFFx"
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
              <Field label={paySettings.hasPayuSalt ? 'PayU Merchant Salt (Saved & Locked)' : 'PayU Merchant Salt'} dark={dark}>
                <input
                  type="password"
                  value={paySettings.payuMerchantSalt || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, payuMerchantSalt: e.target.value })}
                  placeholder={paySettings.hasPayuSalt ? 'Leave blank to keep saved salt' : 'Paste PayU Merchant Salt'}
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
            </>
          )}

          {paySettings.activeGateway === 'paytm' && (
            <>
              <Field label="Paytm Merchant ID (MID)" dark={dark}>
                <input
                  type="text"
                  value={paySettings.paytmMerchantId || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, paytmMerchantId: e.target.value })}
                  placeholder="DIY12386817555501617"
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
              <Field label={paySettings.hasPaytmKey ? 'Paytm Merchant Key (Saved & Locked)' : 'Paytm Merchant Key'} dark={dark}>
                <input
                  type="password"
                  value={paySettings.paytmMerchantKey || ''}
                  onChange={(e) => setPaySettings({ ...paySettings, paytmMerchantKey: e.target.value })}
                  placeholder={paySettings.hasPaytmKey ? 'Leave blank to keep saved key' : 'Paste Paytm Merchant Key'}
                  className={`${inputCls(dark)} font-mono`}
                />
              </Field>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-[11px] text-slate-400">
            Tip: In <strong>Footer → Payments</strong>, set Button URL to <code>/pay</code>.
          </p>
          <PillSaveBtn label="Save Payment Settings" dark={dark} onClick={onSaveSettings} />
        </div>
      </div>

      {/* /pay Page UI Controller */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            /pay Page UI Controls
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Customize the Payment page banner, colors, button text, and checkout note.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Banner Heading" dark={dark}>
            <input
              type="text"
              value={paySettings.payHeading ?? 'Make a Payment'}
              onChange={(e) => setPaySettings({ ...paySettings, payHeading: e.target.value })}
              placeholder="Make a Payment"
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Pay Button Text" dark={dark}>
            <input
              type="text"
              value={paySettings.payBtnText ?? 'Pay Securely'}
              onChange={(e) => setPaySettings({ ...paySettings, payBtnText: e.target.value })}
              placeholder="Pay Securely"
              className={inputCls(dark)}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Banner Subheading" dark={dark}>
              <input
                type="text"
                value={
                  paySettings.paySubheading ??
                  'Quick & secure project or invoice payment via UPI, QR Code, Credit/Debit Cards, and Netbanking.'
                }
                onChange={(e) => setPaySettings({ ...paySettings, paySubheading: e.target.value })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Footer Security Note (below button)" dark={dark}>
              <input
                type="text"
                value={
                  paySettings.payFooterNote ??
                  '256-bit SSL encrypted checkout · UPI · Cards · Netbanking · Wallets'
                }
                onChange={(e) => setPaySettings({ ...paySettings, payFooterNote: e.target.value })}
                className={inputCls(dark)}
              />
            </Field>
          </div>
          <div className="md:col-span-2">
            <BtnColorControl
              label="Pay Button Colors"
              bgValue={paySettings.payBtnBg}
              textValue={paySettings.payBtnTextColor}
              onBgChange={(payBtnBg) => setPaySettings({ ...paySettings, payBtnBg })}
              onTextChange={(payBtnTextColor) => setPaySettings({ ...paySettings, payBtnTextColor })}
              dark={dark}
              defaultBg="#f59e0b"
              defaultText="#ffffff"
            />
          </div>
          <div className="md:col-span-2">
            <Field label="Banner Color / Gradient Theme" dark={dark}>
              <ThemeSwatches
                value={paySettings.payBannerTheme || 'royal'}
                onChange={(payBannerTheme) => setPaySettings({ ...paySettings, payBannerTheme })}
                dark={dark}
              />
            </Field>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <PillSaveBtn label="Save Payment UI" dark={dark} onClick={onSaveSettings} />
        </div>
      </div>

      {/* Transaction History */}
      <div className={`${cardCls(dark)} p-0 overflow-hidden`}>
        <div
          className={`px-5 sm:px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            dark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Transaction History ({payments.length})
          </h3>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, order ID..."
            className={`w-full sm:w-64 rounded-full border px-4 py-1.5 text-xs outline-none ${
              dark ? 'bg-neutral-950 border-white/10 text-white placeholder-slate-500 focus:border-yellow-300' : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
            }`}
          />
        </div>
        {filteredPayments.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">No payments recorded yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className={`uppercase tracking-wider text-[10px] ${dark ? 'bg-neutral-950/60 text-slate-400' : 'bg-slate-50 text-slate-500'}`}>
                <tr>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Order / Payment ID</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${dark ? 'divide-white/10' : 'divide-slate-200'}`}>
                {filteredPayments.map((row) => (
                  <tr key={row.id}>
                    <td className="px-5 py-3.5">
                      <p className={`font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{row.name || 'Customer'}</p>
                      <p className="text-slate-400">{row.email || ''}</p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px]">{row.order_id || row.id}</td>
                    <td className="px-5 py-3.5 font-bold">₹{Number(row.amount_inr || row.amount || 0).toFixed(2)}</td>
                    <td className="px-5 py-3.5 uppercase text-[10px] font-bold">{row.status || 'pending'}</td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onDeletePayment(row.id)}
                        className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/25 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
 * 4. SETTINGS (Exact port of tab-settings.php)
 * ========================================================================= */
export function SettingsTab({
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
  const [unlockPass, setUnlockPass] = useState(false);
  const notifyOn = Boolean(settings.leadNotifyEnabled);
  const hasAppPass = Boolean(settings.hasAppPassword);

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className={`${cardCls(dark)} flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <div>
          <h2 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            SEO, Search Console &amp; Analytics Settings
          </h2>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Configure Google Search Console verification, Analytics header code, and SEO meta tags.
          </p>
        </div>
        <PillSaveBtn label="Save Settings" dark={dark} onClick={onSave} />
      </div>

      {/* Branding: Logo & Favicon */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Branding — Site Logo &amp; Favicon
          </h3>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Upload a new Logo (Navbar &amp; Footer) or custom Favicon (browser tab). Leave blank to keep default Addymize branding.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Site Logo (Navbar & Footer)" dark={dark}>
            <ImageUploadInput
              value={settings.siteLogo}
              onChange={(siteLogo) => setSettings({ ...settings, siteLogo })}
              dark={dark}
              placeholder="/images/addymize-logo.svg"
            />
          </Field>
          <Field label="Custom Favicon (Browser Tab Icon)" dark={dark}>
            <ImageUploadInput
              value={settings.siteFavicon}
              onChange={(siteFavicon) => setSettings({ ...settings, siteFavicon })}
              dark={dark}
              placeholder="/icon.svg (Default A mark)"
            />
          </Field>
        </div>
      </div>

      {/* Header / Navbar Design Switcher (4 Responsive Designs) */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Header / Navbar Design (Desktop &amp; Mobile)
          </h3>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Switch your website header style anytime — every design is responsive for both desktop and mobile views.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(
            [
              {
                key: 'pill',
                title: 'Dark Pill (Default)',
                desc: 'Center dark pill + lime Contact + mobile scrollable pill',
                preview: (
                  <div className="h-9 rounded-lg bg-gradient-to-r from-emerald-700 to-sky-700 px-2 flex items-center justify-between">
                    <span className="w-6 h-2 rounded bg-amber-300" />
                    <span className="w-16 h-4 rounded-full bg-neutral-900/90" />
                    <span className="w-7 h-4 rounded-full bg-[#e2ff3d]" />
                  </div>
                ),
              },
              {
                key: 'glass',
                title: 'Full-Width Glass',
                desc: 'Frosted full bar + underline active + mobile drawer',
                preview: (
                  <div className="h-9 rounded-lg bg-white/90 border border-slate-200 px-2 flex items-center justify-between">
                    <span className="w-6 h-2 rounded bg-slate-800" />
                    <span className="flex gap-1">
                      <span className="w-3 h-1.5 rounded bg-blue-600" />
                      <span className="w-3 h-1.5 rounded bg-slate-300" />
                      <span className="w-3 h-1.5 rounded bg-slate-300" />
                    </span>
                    <span className="w-7 h-4 rounded-full bg-blue-600" />
                  </div>
                ),
              },
              {
                key: 'minimal',
                title: 'Minimal Right Nav',
                desc: 'Clean right-aligned links + crisp button + mobile drawer',
                preview: (
                  <div className="h-9 rounded-lg bg-slate-900 px-2 flex items-center justify-between">
                    <span className="w-6 h-2 rounded bg-amber-300" />
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-1.5 rounded bg-white/70" />
                      <span className="w-3 h-1.5 rounded bg-white/40" />
                      <span className="w-6 h-4 rounded bg-[#e2ff3d]" />
                    </span>
                  </div>
                ),
              },
              {
                key: 'floating',
                title: 'Floating Capsule',
                desc: 'Detached rounded glass bar + card mobile menu',
                preview: (
                  <div className="h-9 rounded-lg bg-gradient-to-r from-indigo-700 to-cyan-600 p-1.5 flex items-center">
                    <div className="w-full h-full rounded-md bg-slate-950/80 border border-white/20 px-1.5 flex items-center justify-between">
                      <span className="w-5 h-1.5 rounded bg-amber-300" />
                      <span className="w-10 h-2 rounded bg-white/25" />
                      <span className="w-5 h-2.5 rounded bg-[#e2ff3d]" />
                    </div>
                  </div>
                ),
              },
            ] as const
          ).map((opt) => {
            const active = (settings.navbarStyle || 'pill') === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSettings({ ...settings, navbarStyle: opt.key })}
                className={`text-left rounded-xl border p-3 space-y-2.5 transition-all cursor-pointer ${
                  active
                    ? dark
                      ? 'border-yellow-300 ring-2 ring-yellow-300/30 bg-yellow-300/10'
                      : 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50'
                    : dark
                      ? 'border-white/10 bg-neutral-950/60 hover:border-white/25'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-400'
                }`}
              >
                {opt.preview}
                <div>
                  <p className={`text-xs font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                    {opt.title}
                  </p>
                  <p className={`text-[10px] mt-0.5 leading-snug ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {opt.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        <div className="pt-2 max-w-sm">
          <Field label="Navbar Contact Button Text (All 4 Header Designs)" dark={dark}>
            <input
              type="text"
              value={settings.navCtaText ?? 'Contact'}
              onChange={(e) => setSettings({ ...settings, navCtaText: e.target.value })}
              placeholder="Contact"
              className={inputCls(dark)}
            />
          </Field>
        </div>
      </div>

      {/* Global Button Colors */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div>
          <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
            Global Button Colors
          </h3>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Customize button background &amp; text colors across the entire website. Leave blank to keep default colors.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(
            [
              { key: 'primaryBtnBg', label: 'Primary / Lime Button BG', fallback: '#e2ff3d' },
              { key: 'primaryBtnText', label: 'Primary / Lime Button Text', fallback: '#000000' },
              { key: 'secondaryBtnBg', label: 'Blue Button BG', fallback: '#2563eb' },
              { key: 'secondaryBtnText', label: 'Blue Button Text', fallback: '#ffffff' },
              { key: 'accentBtnBg', label: 'Case Study Demo Button BG', fallback: '#ff7315' },
              { key: 'accentBtnText', label: 'Case Study Demo Button Text', fallback: '#0f172a' },
            ] as const
          ).map((item) => {
            const val = String(settings[item.key] || '');
            return (
              <div
                key={item.key}
                className={`rounded-xl border p-3 space-y-2 ${
                  dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <label className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {item.label}
                  </label>
                  {val && (
                    <button
                      type="button"
                      onClick={() => setSettings({ ...settings, [item.key]: '' })}
                      className="text-[10px] font-bold text-rose-400 hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={val || item.fallback}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.value })}
                    className="w-10 h-9 rounded-lg border border-slate-500/30 bg-transparent cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={val}
                    placeholder={item.fallback}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.value })}
                    className={`${inputCls(dark)} font-mono text-xs py-2`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating WhatsApp Button Control */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Floating WhatsApp Button
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Show or hide a floating WhatsApp chat button on the bottom-right of every page.
            </p>
          </div>
          <label
            className={`inline-flex items-center gap-3 cursor-pointer px-3.5 py-1.5 rounded-full border self-start sm:self-auto ${
              dark ? 'bg-neutral-950 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <span className={`text-xs font-semibold ${settings.whatsappEnabled ? 'text-emerald-500' : 'text-slate-400'}`}>
              {settings.whatsappEnabled ? 'WhatsApp ON' : 'WhatsApp OFF'}
            </span>
            <span className="relative inline-flex items-center">
              <input
                type="checkbox"
                checked={Boolean(settings.whatsappEnabled)}
                onChange={(e) => setSettings({ ...settings, whatsappEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <span className="w-10 h-5 bg-slate-600 rounded-full peer peer-checked:bg-emerald-500 transition-colors" />
              <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-[translate,transform] peer-checked:translate-x-5" />
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="WhatsApp Number (with country code, e.g. 918789414340)" dark={dark}>
            <input
              type="text"
              value={settings.whatsappNumber || ''}
              onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              placeholder="918789414340"
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Default Pre-filled Message" dark={dark}>
            <input
              type="text"
              value={settings.whatsappMessage || ''}
              onChange={(e) => setSettings({ ...settings, whatsappMessage: e.target.value })}
              placeholder="Hi! I would like to discuss a project with Addymize."
              className={inputCls(dark)}
            />
          </Field>
        </div>
      </div>

      {/* Auto-Generated SEO Files */}
      <div className={`${cardCls(dark)} space-y-3`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Auto-Generated SEO Files</h3>
        <p className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          These files update automatically with your website pages, products, and services:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            { title: 'XML Sitemap', path: '/sitemap.xml' },
            { title: 'RSS Feed', path: '/rss.xml' },
            { title: 'Robots.txt', path: '/robots.txt' },
          ].map((f) => (
            <a
              key={f.path}
              href={f.path}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                dark
                  ? 'bg-neutral-950 border-white/10 hover:border-yellow-300/40'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div>
                <p className={`text-xs font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{f.title}</p>
                <p className="text-[11px] text-slate-400">{f.path}</p>
              </div>
              <span className={`text-xs font-semibold ${dark ? 'text-yellow-300' : 'text-blue-600'}`}>Open ↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Email, Sender & Notifications (Leads + Payments + OTP) */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Email Sender &amp; Notifications (Leads, Payments &amp; OTP)
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Configure your outgoing sender (Hostinger SMTP / Gmail / custom) and choose where Lead &amp; Payment emails are delivered.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <label
              className={`inline-flex items-center gap-2.5 cursor-pointer px-3 py-1.5 rounded-full border ${
                dark ? 'bg-neutral-950 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-[11px] font-semibold ${notifyOn ? 'text-emerald-500' : 'text-slate-400'}`}>
                {notifyOn ? 'Lead Mail ON' : 'Lead Mail OFF'}
              </span>
              <span className="relative inline-flex items-center">
                <input
                  type="checkbox"
                  checked={notifyOn}
                  onChange={(e) => setSettings({ ...settings, leadNotifyEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <span className="w-9 h-5 bg-slate-600 rounded-full peer peer-checked:bg-emerald-500 transition-colors" />
                <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-[translate,transform] peer-checked:translate-x-4" />
              </span>
            </label>
            <label
              className={`inline-flex items-center gap-2.5 cursor-pointer px-3 py-1.5 rounded-full border ${
                dark ? 'bg-neutral-950 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-[11px] font-semibold ${settings.paymentNotifyEnabled !== false ? 'text-emerald-500' : 'text-slate-400'}`}>
                {settings.paymentNotifyEnabled !== false ? 'Pay Mail ON' : 'Pay Mail OFF'}
              </span>
              <span className="relative inline-flex items-center">
                <input
                  type="checkbox"
                  checked={settings.paymentNotifyEnabled !== false}
                  onChange={(e) => setSettings({ ...settings, paymentNotifyEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <span className="w-9 h-5 bg-slate-600 rounded-full peer peer-checked:bg-emerald-500 transition-colors" />
                <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-[translate,transform] peer-checked:translate-x-4" />
              </span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Field label={settings.hasResendKey ? 'Resend API Key (Saved & Locked — Recommended)' : 'Resend API Key (Recommended — e.g. re_xxxxxxxx)'} dark={dark}>
              <input
                type="password"
                value={settings.resendApiKey || ''}
                onChange={(e) => setSettings({ ...settings, resendApiKey: e.target.value })}
                placeholder={settings.hasResendKey ? 'Leave blank to keep saved Resend API Key' : 'Paste your Resend API Key (re_...)'}
                className={`${inputCls(dark)} font-mono`}
              />
            </Field>
          </div>
          <Field label="SMTP Host (e.g. smtp.hostinger.com)" dark={dark}>
            <input
              type="text"
              value={settings.smtpHost || ''}
              onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
              placeholder="smtp.hostinger.com (leave blank for Gmail)"
              className={inputCls(dark)}
            />
          </Field>
          <Field label="SMTP Port" dark={dark}>
            <input
              type="number"
              value={settings.smtpPort ?? '465'}
              onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
              placeholder="465"
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Sender Email / Username (SMTP Login)" dark={dark}>
            <input
              type="email"
              value={settings.smtpEmail || ''}
              onChange={(e) => setSettings({ ...settings, smtpEmail: e.target.value })}
              placeholder="noreply@addymize.in"
              className={inputCls(dark)}
            />
          </Field>
          <Field label="From Email Address (Display Sender)" dark={dark}>
            <input
              type="email"
              value={settings.smtpFrom || ''}
              onChange={(e) => setSettings({ ...settings, smtpFrom: e.target.value })}
              placeholder="noreply@addymize.in"
              className={inputCls(dark)}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label={hasAppPass ? 'SMTP / App Password (Saved & Locked)' : 'SMTP / App Password'} dark={dark}>
              {hasAppPass && !unlockPass ? (
                <div className="flex items-center gap-2">
                  <input type="password" value="••••••••••••••••" disabled className={`${inputCls(dark)} opacity-60`} />
                  <button
                    type="button"
                    onClick={() => setUnlockPass(true)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      dark ? 'bg-white/10 hover:bg-white/15 text-slate-200' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                    }`}
                  >
                    Change
                  </button>
                </div>
              ) : (
                <input
                  type="password"
                  value={settings.smtpAppPassword || ''}
                  onChange={(e) => setSettings({ ...settings, smtpAppPassword: e.target.value })}
                  placeholder="Mailbox password or 16-digit Gmail App Password"
                  className={inputCls(dark)}
                />
              )}
            </Field>
          </div>
          <Field label="Receive Leads On Emails (comma separated)" dark={dark}>
            <input
              type="text"
              value={settings.leadNotifyToEmail || ''}
              onChange={(e) => setSettings({ ...settings, leadNotifyToEmail: e.target.value })}
              placeholder="leads@addymize.in"
              className={inputCls(dark)}
            />
          </Field>
          <Field label="Receive Payment Alerts On Emails (comma separated)" dark={dark}>
            <input
              type="text"
              value={settings.paymentNotifyToEmail || ''}
              onChange={(e) => setSettings({ ...settings, paymentNotifyToEmail: e.target.value })}
              placeholder="billing@addymize.in (optional fallback to Leads email)"
              className={inputCls(dark)}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Forgot Password Recovery Emails (comma separated)" dark={dark}>
              <input
                type="text"
                value={settings.forgotPasswordEmails || ''}
                onChange={(e) => setSettings({ ...settings, forgotPasswordEmails: e.target.value })}
                placeholder="owner@addymize.in"
                className={inputCls(dark)}
              />
            </Field>
          </div>
        </div>
      </div>

      {/* Google Search Console & Analytics */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
          Google Search Console &amp; Analytics
        </h3>
        <Field label='Google Search Console Verification (<meta name="google-site-verification" ...>)' dark={dark}>
          <input
            type="text"
            value={settings.searchConsoleMeta || ''}
            onChange={(e) => setSettings({ ...settings, searchConsoleMeta: e.target.value })}
            placeholder='<meta name="google-site-verification" content="your-code-here" />'
            className={`${inputCls(dark)} font-mono text-xs`}
          />
        </Field>
        <Field label="Google Analytics / Tag Manager / Meta Pixel Code (injected into <head>)" dark={dark}>
          <textarea
            rows={5}
            value={settings.analyticsHeadCode || ''}
            onChange={(e) => setSettings({ ...settings, analyticsHeadCode: e.target.value })}
            placeholder="<!-- Paste GA4 / GTM / Pixel script here -->"
            className={`${inputCls(dark)} font-mono text-xs`}
          />
        </Field>
        <Field label="Optional Body End Scripts (injected before </body>)" dark={dark}>
          <textarea
            rows={3}
            value={settings.customBodyCode || ''}
            onChange={(e) => setSettings({ ...settings, customBodyCode: e.target.value })}
            placeholder="<!-- Optional script before </body> -->"
            className={`${inputCls(dark)} font-mono text-xs`}
          />
        </Field>
      </div>

      {/* Typography & Text Colors Control */}
      <div className={`${cardCls(dark)} space-y-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
              Typography &amp; Text Colors
            </h3>
            <p className={`text-xs mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Control fonts and colors across the entire public website (leave color blank to keep default).
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                headingFont: 'Inter',
                bodyFont: 'Inter',
                headingColor: '',
                bodyColor: '',
                accentColor: '',
                linkColor: '',
              })
            }
            className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold cursor-pointer ${
              dark
                ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Reset All to Default
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Heading Font Family" dark={dark}>
            <select
              value={settings.headingFont || 'Inter'}
              onChange={(e) => setSettings({ ...settings, headingFont: e.target.value })}
              className={inputCls(dark)}
            >
              {[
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
              ].map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Body Text Font Family" dark={dark}>
            <select
              value={settings.bodyFont || 'Inter'}
              onChange={(e) => setSettings({ ...settings, bodyFont: e.target.value })}
              className={inputCls(dark)}
            >
              {[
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
              ].map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(
            [
              { key: 'headingColor', label: 'Heading Color', fallback: '#0f172a' },
              { key: 'bodyColor', label: 'Body Text Color', fallback: '#334155' },
              { key: 'accentColor', label: 'Accent Color', fallback: '#2563eb' },
              { key: 'linkColor', label: 'Link Color', fallback: '#0284c7' },
            ] as const
          ).map(({ key, label, fallback }) => (
            <div
              key={key}
              className={`rounded-xl border p-3.5 space-y-2.5 ${
                dark ? 'bg-neutral-950/60 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {label}
                </span>
                {settings[key] && (
                  <button
                    type="button"
                    onClick={() => setSettings({ ...settings, [key]: '' })}
                    className="text-[10px] font-semibold text-rose-400 hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings[key] || fallback}
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  className="w-10 h-9 rounded-lg border border-white/15 bg-transparent cursor-pointer shrink-0"
                />
                <input
                  type="text"
                  value={settings[key] || ''}
                  placeholder="Default"
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  className={`${inputCls(dark)} py-1.5 text-xs font-mono`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Live Preview */}
        <div
          className={`rounded-xl border p-5 space-y-2 ${
            dark ? 'bg-white text-slate-900 border-white/20' : 'bg-slate-50 border-slate-200'
          }`}
          style={{ fontFamily: `"${settings.bodyFont || 'Inter'}", sans-serif` }}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Live Preview</p>
          <h4
            className="text-xl font-extrabold"
            style={{
              fontFamily: `"${settings.headingFont || 'Inter'}", sans-serif`,
              color: settings.headingColor || '#0f172a',
            }}
          >
            Addymize Web Solutions{' '}
            <span style={{ color: settings.accentColor || '#2563eb' }}>Digital Future</span>
          </h4>
          <p className="text-sm" style={{ color: settings.bodyColor || '#334155' }}>
            Preview your chosen heading font, body text font, and color palette in real time.{' '}
            <a
              href="#preview"
              onClick={(e) => e.preventDefault()}
              className="underline font-semibold"
              style={{ color: settings.linkColor || '#0284c7' }}
            >
              Sample Link
            </a>
          </p>
        </div>
      </div>

      {/* Default SEO Meta Tags */}
      <div className={`${cardCls(dark)} space-y-4`}>
        <h3 className={`text-sm font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>Default SEO Meta Tags</h3>
        <Field label="Meta Description" dark={dark}>
          <textarea
            rows={2}
            value={settings.metaDescription || ''}
            onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
            className={inputCls(dark)}
          />
        </Field>
        <Field label="Meta Keywords (comma separated)" dark={dark}>
          <input
            type="text"
            value={settings.metaKeywords || ''}
            onChange={(e) => setSettings({ ...settings, metaKeywords: e.target.value })}
            className={inputCls(dark)}
          />
        </Field>
      </div>
    </div>
  );
}
