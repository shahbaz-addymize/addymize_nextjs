import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PayCheckoutForm from '@/components/PayCheckoutForm';
import { fetchContent } from '@/lib/api';
import { getBannerTheme } from '@/lib/themes';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Pay Online — Addymize Web Solutions',
  description: 'Fast and secure online payment via UPI, QR, Cards, and Netbanking.',
};

export default async function PayPage() {
  const settings = await fetchContent('payment_settings');
  const activeGateway = String(settings?.activeGateway || 'razorpay');
  const hasGatewayCreds =
    (activeGateway === 'razorpay' && Boolean(settings?.razorpayKeyId && settings?.hasKeySecret)) ||
    (activeGateway === 'phonepe' && Boolean(settings?.phonepeMerchantId && settings?.hasPhonepeSalt)) ||
    (activeGateway === 'cashfree' && Boolean(settings?.cashfreeAppId && settings?.hasCashfreeSecret)) ||
    (activeGateway === 'payu' && Boolean(settings?.payuMerchantKey && settings?.hasPayuSalt)) ||
    (activeGateway === 'paytm' && Boolean(settings?.paytmMerchantId && settings?.hasPaytmKey));
  const isReady = Boolean(settings?.razorpayEnabled && hasGatewayCreds);

  const theme = getBannerTheme(settings?.payBannerTheme || 'royal');
  const isLight = Boolean(theme.light);
  const heading = String(settings?.payHeading || '').trim() || 'Make a Payment';
  const subheading =
    String(settings?.paySubheading || '').trim() ||
    'Quick & secure project or invoice payment via UPI, QR Code, Credit/Debit Cards, and Netbanking.';

  return (
    <SiteShell>
      {/* Hero Banner (Controlled from Admin → Payments → /pay Page UI Controls) */}
      <section
        data-light-hero={isLight ? 'true' : undefined}
        style={theme.inlineBg ? { backgroundImage: theme.inlineBg } : undefined}
        className={`relative overflow-hidden ${theme.className} pt-28 pb-16 sm:pb-20 ${
          isLight ? 'text-slate-900' : 'text-white'
        }`}
      >
        {!isLight && (
          <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-white/20 blur-3xl" />
        )}
        <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{heading}</h1>
          <p className={`text-sm sm:text-base max-w-xl mx-auto ${isLight ? 'text-slate-600' : 'text-white/90'}`}>
            {subheading}
          </p>
        </div>
      </section>

      {/* Overlapping Rounded White Form Section */}
      <section className="relative z-20 -mt-8 sm:-mt-10 w-full bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.10)] py-12 sm:py-16">
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-6">
          <PayCheckoutForm
            isReady={isReady}
            businessName={settings?.businessName}
            btnText={settings?.payBtnText}
            btnBg={settings?.payBtnBg}
            btnTextColor={settings?.payBtnTextColor}
            footerNote={settings?.payFooterNote}
          />
        </div>
      </section>
    </SiteShell>
  );
}
