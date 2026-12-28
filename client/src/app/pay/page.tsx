import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PayCheckoutForm from '@/components/PayCheckoutForm';
import { fetchContent } from '@/lib/api';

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

  return (
    <SiteShell>
      {/* Hero Banner (Exact PHP pay.php) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#6eb2f7] via-[#4a9af5] to-[#2563eb] pt-28 pb-16 sm:pb-20 text-white">
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-white/20 blur-3xl" />
        <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Make a Payment</h1>
          <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto">
            Quick &amp; secure project or invoice payment via UPI, QR Code, Credit/Debit Cards, and Netbanking.
          </p>
        </div>
      </section>

      {/* Overlapping Rounded White Form Section (Exact PHP pay.php) */}
      <section className="relative z-20 -mt-8 sm:-mt-10 w-full bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.10)] py-12 sm:py-16">
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-6">
          <PayCheckoutForm isReady={isReady} businessName={settings?.businessName} />
        </div>
      </section>
    </SiteShell>
  );
}
