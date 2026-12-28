'use client';

import { useState } from 'react';
import { API_URL } from '@/lib/api';
import { toInlineTextStyle } from '@/lib/textStyle';

const DEFAULT_INTERESTS = [
  'Addymize CRM',
  'Addymize HRMS',
  'Website Design & Development',
  'SEO & Digital Marketing',
  'E-Commerce Solution',
  'Custom Web App',
  'Other',
];

export default function ContactSection({ data }: { data?: Record<string, any> }) {
  const d = data || {};
  const rawInterests: string[] =
    Array.isArray(d.interests) && d.interests.filter((x: string) => x.trim()).length > 0
      ? d.interests.filter((x: string) => x.trim())
      : DEFAULT_INTERESTS;
  const interestsList: string[] = rawInterests.some((x) => x.toLowerCase() === 'other')
    ? rawInterests
    : [...rawInterests, 'Other'];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(interestsList[0] || 'Addymize CRM');
  const [otherInterest, setOtherInterest] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [sending, setSending] = useState(false);

  const hasKey = (k: string) => Object.prototype.hasOwnProperty.call(d, k);
  const officeAddress = hasKey('officeAddress')
    ? String(d.officeAddress || '').trim()
    : '425, 4th Floor Tower B, Logix Technova, Sector 132, Noida';
  const mapsUrl =
    d.mapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=425,+4th+Floor+Tower+B,+Logix+Technova,+Sector+132,+Noida';
  const contactEmail = hasKey('email') ? String(d.email || '').trim() : 'info@addymize.in';
  const badgeText = hasKey('badge') ? String(d.badge || '').trim() : 'Get A Free Quote';

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const phoneDigits = phone.replace(/\D+/g, '');

    if (cleanName.length < 2) {
      setStatus({ ok: false, msg: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setStatus({ ok: false, msg: 'Please enter a valid email address.' });
      return;
    }
    if (phone.trim() && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
      setStatus({ ok: false, msg: 'Please enter a valid phone number (10–15 digits).' });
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
      const resData = await res.json();
      setStatus({ ok: Boolean(resData.success), msg: resData.message || 'Submitted!' });
      if (resData.success) {
        setName('');
        setEmail('');
        setPhone('');
        setOtherInterest('');
        setMessage('');
      }
    } catch {
      setStatus({ ok: false, msg: 'Could not reach server. Please ensure the Express server is running on port 5000.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="get-a-quote"
      style={d.bgColor ? { backgroundColor: d.bgColor, backgroundImage: 'none' } : undefined}
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white py-10 sm:py-14"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          {badgeText && (
            <span className="inline-flex px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider">
              {badgeText}
            </span>
          )}
          <h2
            style={toInlineTextStyle(d.headingStyle)}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
          >
            {d.heading || 'Ready to Scale Your Digital Presence?'}
          </h2>
          <p
            style={toInlineTextStyle(d.descriptionStyle)}
            className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md"
          >
            {d.description || 'Whether you have a question, feedback, or a new project idea, our team is ready to help.'}
          </p>

          {(officeAddress || contactEmail) && (
            <div className="space-y-4 pt-2">
              {officeAddress && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 hover:opacity-95 transition-opacity"
                >
                  <span className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Office</p>
                    <p className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {officeAddress}
                    </p>
                  </div>
                </a>
              )}

              {contactEmail && (
                <a href={`mailto:${contactEmail}`} className="group flex items-center gap-3.5 hover:opacity-95 transition-opacity">
                  <span className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {contactEmail}
                    </p>
                  </div>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-slate-900/75 backdrop-blur-md border border-white/10 p-6 sm:p-8 shadow-2xl">
            {status && (
              <div
                className={`mb-5 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium ${
                  status.ok
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-500/15 border border-rose-500/30 text-rose-200'
                }`}
              >
                {status.msg}
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">Your Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full rounded-xl bg-slate-950/70 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-slate-950/70 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">Phone Number</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full rounded-xl bg-slate-950/70 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">Service / Product</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/70 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                  >
                    {interestsList.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {interest === 'Other' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Specify Service / Requirement
                  </label>
                  <input
                    type="text"
                    value={otherInterest}
                    onChange={(e) => setOtherInterest(e.target.value)}
                    placeholder="Tell us what you need..."
                    className="w-full rounded-xl bg-slate-950/70 border border-sky-400/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">Project Brief</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us briefly about your project..."
                  className="w-full rounded-xl bg-slate-950/70 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                style={{
                  ...(d.btnBg ? { backgroundColor: d.btnBg } : {}),
                  ...(d.btnText ? { color: d.btnText } : {}),
                }}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3 rounded-full bg-[#e2ff3d] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#d8f52e] transition-colors disabled:opacity-60 cursor-pointer"
              >
                <span>{sending ? 'Sending...' : d.buttonText || 'Send Inquiry'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
