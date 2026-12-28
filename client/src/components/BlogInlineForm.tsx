'use client';

import { useState } from 'react';
import { API_URL } from '@/lib/api';

const DEFAULT_INTERESTS = [
  'Addymize CRM',
  'Addymize HRMS',
  'Website Design & Development',
  'SEO & Digital Marketing',
  'E-Commerce Solution',
  'Custom Web App',
  'Other',
];

const COUNTRY_CODES = ['+91', '+1', '+44', '+971', '+61'];

export default function BlogInlineForm({
  postTitle,
  category,
}: {
  postTitle?: string;
  category?: string;
}) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [otherInterest, setOtherInterest] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const phoneDigits = phone.replace(/\D+/g, '');

    if (cleanName.length < 2) {
      setErr('Please enter your full name (at least 2 characters).');
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setErr('Please enter a valid phone number (10–15 digits).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErr('Please enter a valid email address.');
      return;
    }
    if (!interest) {
      setErr('Please select a service or product.');
      return;
    }

    setSending(true);
    try {
      const fullPhone = `${countryCode} ${phone.trim()}`;
      const finalInterest =
        interest === 'Other'
          ? otherInterest.trim() || 'Other'
          : interest;
      const res = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: fullPhone,
          email: cleanEmail,
          interest: finalInterest,
          message:
            message.trim() ||
            `Blog Inquiry (${category || 'Article'}): ${postTitle || 'Blog Post'}`,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setDone(true);
        setName('');
        setPhone('');
        setEmail('');
        setInterest('');
        setOtherInterest('');
        setMessage('');
      } else {
        setErr(json.message || 'Could not submit inquiry. Please try again.');
      }
    } catch {
      setErr('Network error. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-blue-200/90 shadow-md">
      {/* Dark Navy Header matching reference card */}
      <div className="bg-gradient-to-r from-[#0b1f4d] via-[#13327b] to-[#1e3a8a] text-white text-center px-5 py-4">
        <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">Request Free Quote</h3>
        <p className="text-[11px] sm:text-xs text-blue-100/90 mt-1 tracking-wide">
          Website &nbsp;|&nbsp; CRM &amp; HRMS &nbsp;|&nbsp; Meta &amp; Google Ads
        </p>
      </div>

      {/* White Form Body */}
      <div className="p-5 sm:p-6">
        {done ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-lg font-bold">
              ✓
            </div>
            <p className="text-sm font-bold text-emerald-800">Thank you! Request Received.</p>
            <p className="text-xs text-slate-600">Our team will reach out to you within 24 hours.</p>
            <button
              type="button"
              onClick={() => setDone(false)}
              className="mt-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            {err && (
              <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
                {err}
              </div>
            )}

            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="YOUR NAME *"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 placeholder:text-xs placeholder:tracking-wide focus:outline-none focus:border-blue-600"
            />

            <div className="flex rounded-lg border border-slate-300 bg-white overflow-hidden focus-within:border-blue-600">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                aria-label="Country code"
                className="bg-slate-50 border-r border-slate-300 px-2.5 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none shrink-0"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c} value={c}>
                    {c === '+91' ? 'IN +91' : c}
                  </option>
                ))}
              </select>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="YOUR PHONE *"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 placeholder:text-xs placeholder:tracking-wide focus:outline-none"
              />
            </div>

            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR EMAIL ID *"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 placeholder:text-xs placeholder:tracking-wide focus:outline-none focus:border-blue-600"
            />

            <select
              required
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className={`w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-blue-600 ${interest ? 'text-slate-900' : 'text-slate-500'
                }`}
            >
              <option value="">SELECT SERVICE / PRODUCT *</option>
              {DEFAULT_INTERESTS.map((opt) => (
                <option key={opt} value={opt} className="text-slate-900">
                  {opt}
                </option>
              ))}
            </select>

            {interest === 'Other' && (
              <input
                type="text"
                value={otherInterest}
                onChange={(e) => setOtherInterest(e.target.value)}
                placeholder="PLEASE SPECIFY SERVICE / REQUIREMENT"
                className="w-full rounded-lg border border-blue-300 bg-blue-50/40 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 placeholder:text-xs placeholder:tracking-wide focus:outline-none focus:border-blue-600"
              />
            )}

            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="PROJECT BRIEF (OPTIONAL)"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 placeholder:text-xs placeholder:tracking-wide focus:outline-none focus:border-blue-600"
            />

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-lg bg-gradient-to-r from-[#13327b] to-[#1e40af] hover:from-[#0f2966] hover:to-[#1d4ed8] text-white py-3 text-sm font-bold tracking-wide shadow-md transition-colors disabled:opacity-60 cursor-pointer"
            >
              {sending ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        )}
      </div>

      {/* Subtle bottom accent strip matching screenshot */}
      <div className="h-2.5 bg-blue-50 border-t border-blue-100" />
    </div>
  );
}

