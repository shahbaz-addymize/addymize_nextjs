'use client';

import { useEffect, useState } from 'react';
import { API_URL } from '@/lib/api';

export default function PopupForm({ settings }: { settings?: Record<string, any> }) {
  const popup = settings || {};
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const rawPopupInterests: string[] =
    Array.isArray(popup.interests) && popup.interests.filter((x: string) => x && x.trim()).length > 0
      ? popup.interests.filter((x: string) => x && x.trim())
      : ['Addymize CRM', 'Addymize HRMS', 'Website Design & Development'];
  const interestOptions: string[] = rawPopupInterests.some((x) => x.toLowerCase() === 'other')
    ? rawPopupInterests
    : [...rawPopupInterests, 'Other'];

  const [interest, setInterest] = useState(interestOptions[0] || 'Addymize CRM');
  const [otherInterest, setOtherInterest] = useState('');
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [sending, setSending] = useState(false);

  const closePopup = () => {
    setOpen(false);
    setDone(false);
    setErr('');
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>('[data-open-popup]');
      if (target && popup.enabled !== false) {
        e.preventDefault();
        const preset = target.getAttribute('data-open-popup');
        if (preset && preset !== 'true') setInterest(preset);
        setDone(false);
        setErr('');
        setOpen(true);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [popup.enabled]);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const phoneDigits = phone.replace(/\D+/g, '');

    if (cleanName.length < 2) {
      setErr('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErr('Please enter a valid email address.');
      return;
    }
    if (phone.trim() && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
      setErr('Please enter a valid phone number (10–15 digits).');
      return;
    }

    setSending(true);
    try {
      const finalInterest = interest === 'Other' ? otherInterest.trim() || 'Other' : interest;
      const res = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: phone.trim(),
          interest: finalInterest,
          message: message.trim(),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setDone(true);
        setName('');
        setEmail('');
        setPhone('');
        setOtherInterest('');
        setMessage('');
      } else {
        setErr(json.message || 'Submission failed.');
      }
    } catch {
      setErr('Network error.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && closePopup()}
    >
      <div className="relative w-full max-w-3xl rounded-2xl md:rounded-3xl overflow-hidden bg-white shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close popup"
          className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/25 hover:bg-white/35 text-white md:bg-slate-100 md:hover:bg-slate-200 md:text-slate-600 flex items-center justify-center text-sm font-semibold transition-colors cursor-pointer"
        >
          ✕
        </button>

        <div className="md:col-span-5 bg-gradient-to-br from-[#6eb2f7] via-[#3b82f6] to-[#1d4ed8] text-white p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
              {popup.badge || 'Free Consultation'}
            </span>
            <h3 className="text-xl md:text-[26px] font-extrabold leading-tight tracking-tight">
              {popup.heading || "Let's Build Something Amazing"}
            </h3>
            <p className="text-xs md:text-sm text-white/90 leading-relaxed">
              {popup.description || 'Share your requirements and our team will reach out within 24 hours.'}
            </p>

            {Array.isArray(popup.highlights) &&
              popup.highlights.filter((h: string) => h && h.trim()).length > 0 && (
                <ul className="hidden md:block space-y-2 pt-2">
                  {popup.highlights
                    .filter((h: string) => h && h.trim())
                    .map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-white/95">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px] shrink-0">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                </ul>
              )}
          </div>

          {(popup.email?.trim() || popup.phone?.trim()) && (
            <div className="hidden md:block pt-4 border-t border-white/15 space-y-1.5 text-xs text-white/95 font-medium">
              {popup.email?.trim() && <p>{popup.email.trim()}</p>}
              {popup.phone?.trim() && <p>{popup.phone.trim()}</p>}
            </div>
          )}
        </div>

        <div className="md:col-span-7 p-6 pt-10 md:px-8 md:pt-12 md:pb-8 flex flex-col justify-center">
          {done ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-xl font-bold">
                ✓
              </div>
              <h4 className="text-lg font-extrabold text-slate-900">Request Received!</h4>
              <p className="text-sm text-slate-600">Our team will get back to you shortly.</p>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="px-5 py-2 rounded-full bg-blue-600 text-white text-xs font-bold"
              >
                Submit Another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              {err && <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">{err}</div>}
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name *"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {interestOptions.map((opt: string) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {interest === 'Other' && (
                <input
                  type="text"
                  value={otherInterest}
                  onChange={(e) => setOtherInterest(e.target.value)}
                  placeholder="Please specify your requirement"
                  className="w-full rounded-xl border border-blue-300 bg-blue-50/40 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              )}
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Project Brief (optional)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-60 cursor-pointer"
              >
                {sending ? 'Sending...' : popup.ctaText || 'Send Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
