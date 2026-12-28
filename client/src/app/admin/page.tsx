'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { API_URL } from '@/lib/api';
import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Forgot Password 2-step OTP Modal
  const [fpOpen, setFpOpen] = useState(false);
  const [fpStep, setFpStep] = useState<1 | 2>(1);
  const [fpEmail, setFpEmail] = useState('');
  const [fpOtp, setFpOtp] = useState('');
  const [fpNewPass, setFpNewPass] = useState('');
  const [fpConfirmPass, setFpConfirmPass] = useState('');
  const [fpAlert, setFpAlert] = useState<{ msg: string; ok: boolean } | null>(null);
  const [fpLoading, setFpLoading] = useState(false);

  const openForgotModal = () => {
    setFpAlert(null);
    setFpStep(1);
    setFpOtp('');
    setFpNewPass('');
    setFpConfirmPass('');
    setFpOpen(true);
  };

  const handleRequestOtp = async () => {
    setFpLoading(true);
    setFpAlert(null);
    try {
      const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'request_otp', email: fpEmail.trim() }),
      });
      const json = await res.json();
      setFpAlert({ msg: json.message || 'Done', ok: Boolean(json.success) });
      if (json.success) setFpStep(2);
    } catch {
      setFpAlert({ msg: 'Network error while requesting OTP.', ok: false });
    } finally {
      setFpLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setFpLoading(true);
    setFpAlert(null);
    try {
      const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reset_password',
          otp: fpOtp.trim(),
          new_password: fpNewPass,
          confirm_password: fpConfirmPass,
        }),
      });
      const json = await res.json();
      setFpAlert({ msg: json.message || 'Done', ok: Boolean(json.success) });
      if (json.success) {
        setTimeout(() => setFpOpen(false), 1400);
      }
    } catch {
      setFpAlert({ msg: 'Network error while resetting password.', ok: false });
    } finally {
      setFpLoading(false);
    }
  };

  useEffect(() => {
    fetch(`${API_URL}/api/auth/me`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.authenticated && data.user) setUser(data.user);
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || 'Invalid email or password.');
        setSubmitting(false);
        return;
      }
      setVerified(true);
      setTimeout(() => {
        setUser(json.user);
        setPassword('');
        setVerified(false);
        setSubmitting(false);
      }, 650);
    } catch {
      setError(`Cannot connect to API server (${API_URL}). Please verify the backend is live and NEXT_PUBLIC_API_URL is set.`);
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch(`${API_URL}/api/auth/logout`, { method: 'POST', credentials: 'include' });
    setUser(null);
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center text-sm font-medium">
        Checking session...
      </div>
    );
  }

  if (user) {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden antialiased">
      {/* Ambient Background Glows (Exact PHP admin-login.php) */}
      <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-[#e2ff3d]/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
            <span className="flex items-center gap-0.5" aria-hidden="true">
              <span className="w-1.5 h-3.5 rounded-full bg-white/80" />
              <span className="w-3.5 h-3.5 rounded-full bg-white" />
              <span className="w-1.5 h-3.5 rounded-full bg-white/80" />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">Addymize</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Admin Panel Login
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
            Sign in to manage products, services, and leads.
          </p>
        </div>

        {/* Login Card */}
        <div
          className={`rounded-2xl bg-neutral-900/90 backdrop-blur-md border p-6 sm:p-8 shadow-2xl transition-colors duration-300 ${
            verified
              ? 'border-emerald-400/50'
              : error
                ? 'border-red-500/40'
                : 'border-white/10'
          }`}
        >
          {error && (
            <div className="mb-5 rounded-xl bg-red-500/15 border border-red-500/30 px-4 py-3 text-xs sm:text-sm text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors border ${
                  verified
                    ? 'border-emerald-400 bg-emerald-500/10'
                    : error
                      ? 'bg-neutral-800/90 border-red-500/60 focus:border-[#e2ff3d]'
                      : 'bg-neutral-800/90 border-white/10 focus:border-[#e2ff3d] focus:ring-1 focus:ring-[#e2ff3d]'
                }`}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={openForgotModal}
                  className="text-[11px] font-semibold text-[#e2ff3d] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  id="password"
                  name="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full rounded-xl px-4 py-3 pr-12 text-sm placeholder-slate-500 focus:outline-none transition-colors border ${
                    verified
                      ? 'border-emerald-400 bg-emerald-500/10 text-transparent'
                      : 'bg-neutral-800/90 border-white/10 text-white focus:border-[#e2ff3d] focus:ring-1 focus:ring-[#e2ff3d]'
                  }`}
                />

                {verified && (
                  <span className="flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-emerald-500 text-black items-center justify-center shadow-lg">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.8" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 transition-colors cursor-pointer"
                >
                  {showPwd ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {verified && (
                <p className="mt-2.5 text-xs text-emerald-400 font-medium">
                  Verified! Logging you in...
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="group w-full flex items-center justify-between pl-6 pr-2 py-2.5 rounded-full bg-[#e2ff3d] text-black text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#d8f52e] disabled:opacity-70 transition-colors shadow-lg cursor-pointer"
              >
                <span>
                  {verified
                    ? 'Verified! Redirecting...'
                    : submitting
                      ? 'Signing In...'
                      : 'Sign In to Dashboard'}
                </span>
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-0.5 transition-[translate,transform] duration-300">
                  →
                </span>
              </button>
            </div>
          </form>

          {/* Security Info */}
          <div className="mt-6 pt-5 border-t border-white/10 text-center text-[11px] text-slate-500">
            <p>Protected Admin Session · Auto-expires after 2 hours of inactivity.</p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/" className="text-xs font-medium text-slate-400 hover:text-white transition-colors">
            ← Back to Website
          </Link>
        </div>
      </div>

      {/* Forgot Password Modal (Exact PHP admin-login.php 2-Step OTP Reset) */}
      {fpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setFpOpen(false)}
        >
          <div className="w-full max-w-sm rounded-2xl bg-neutral-900 border border-white/15 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Reset Admin Password</h2>
              <button
                type="button"
                onClick={() => setFpOpen(false)}
                aria-label="Close modal"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            {fpAlert && (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
                  fpAlert.ok
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200'
                    : 'bg-red-500/15 border-red-500/30 text-red-200'
                }`}
              >
                {fpAlert.msg}
              </div>
            )}

            {fpStep === 1 ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  Enter your authorized admin email to receive a 6-digit OTP to reset your password.
                </p>
                <input
                  type="email"
                  value={fpEmail}
                  onChange={(e) => setFpEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl bg-neutral-950 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#e2ff3d] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={fpLoading}
                  onClick={handleRequestOtp}
                  className="w-full py-2.5 rounded-full bg-[#e2ff3d] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#d8f52e] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {fpLoading ? 'Sending OTP...' : 'Send OTP'}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  type="text"
                  maxLength={6}
                  value={fpOtp}
                  onChange={(e) => setFpOtp(e.target.value)}
                  placeholder="6-digit OTP"
                  className="w-full rounded-xl bg-neutral-950 border border-white/10 px-3.5 py-2.5 text-sm text-center font-mono tracking-[0.4em] text-[#e2ff3d] placeholder-slate-500 focus:border-[#e2ff3d] focus:outline-none"
                />
                <input
                  type="password"
                  value={fpNewPass}
                  onChange={(e) => setFpNewPass(e.target.value)}
                  placeholder="New password (min 6 chars)"
                  className="w-full rounded-xl bg-neutral-950 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#e2ff3d] focus:outline-none"
                />
                <input
                  type="password"
                  value={fpConfirmPass}
                  onChange={(e) => setFpConfirmPass(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full rounded-xl bg-neutral-950 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#e2ff3d] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={fpLoading}
                  onClick={handleResetPassword}
                  className="w-full py-2.5 rounded-full bg-[#e2ff3d] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#d8f52e] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {fpLoading ? 'Updating...' : 'Verify & Reset Password'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
