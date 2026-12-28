import Link from 'next/link';
import { toInlineTextStyle } from '@/lib/textStyle';

function mapLegacyHref(href?: string): string {
  if (!href) return '#';
  const h = href.trim();
  if (h === '?page=home') return '/';
  if (h === '?page=products') return '/products';
  if (h === '?page=products#crm') return '/products#crm';
  if (h === '?page=products#hrms') return '/products#hrms';
  if (h === '?page=services') return '/services';
  if (h === '?page=about') return '/about';
  if (h === '?page=blog' || h === 'blog') return '/blog';
  if (h === '?page=home#case-studies') return '/#case-studies';
  if (h === 'pay' || h === '?page=pay' || h === '#get-a-quote') return '/pay';
  return h;
}

export default function Footer({ footer, logoUrl }: { footer?: Record<string, any>; logoUrl?: string }) {
  const f = footer || {};
  const hasKey = (k: string) => Object.prototype.hasOwnProperty.call(f, k);

  const productsLinks: any[] = Array.isArray(f.productsLinks)
    ? f.productsLinks
    : hasKey('productsLinks')
      ? []
      : [
          { label: 'Addymize CRM', href: '/products#crm' },
          { label: 'Addymize HRMS', href: '/products#hrms' },
          { label: 'All Products', href: '/products' },
        ];
  const servicesLinks: any[] = Array.isArray(f.servicesLinks)
    ? f.servicesLinks
    : hasKey('servicesLinks')
      ? []
      : [
          { label: 'UI/UX & Brand Design', href: '/services' },
          { label: 'Web Development', href: '/services' },
          { label: 'SEO & Digital Marketing', href: '/services' },
          { label: 'E-Commerce Solutions', href: '/services' },
          { label: 'CRM & ERP Integration', href: '/services' },
        ];
  const companyLinks: any[] = Array.isArray(f.companyLinks)
    ? f.companyLinks
    : hasKey('companyLinks')
      ? []
      : [
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Blog', href: '/blog' },
          { label: 'Case Studies', href: '/#case-studies' },
          { label: 'Contact', href: '#get-a-quote' },
        ];

  const description = hasKey('description')
    ? String(f.description || '').trim()
    : 'At Addymize, we create brands, drive engagement, and transform clicks into profitable business outcomes.';
  const address = hasKey('address')
    ? String(f.address || '').trim()
    : '425, 4th Floor Tower B, Logix Technova, Sector 132, Noida';
  const phone = hasKey('phone') ? String(f.phone || '').trim() : '+91 8789414340';
  const phoneTel = phone.replace(/[^0-9+]/g, '');
  const email = hasKey('email') ? String(f.email || '').trim() : 'info@addymize.in';
  const mapsUrl = String(
    f.mapsUrl ||
      'https://www.google.com/maps/search/?api=1&query=425,+4th+Floor+Tower+B,+Logix+Technova,+Sector+132,+Noida'
  ).trim();

  const payTitle = hasKey('payTitle') ? String(f.payTitle || '').trim() : 'Payments';
  const payText = hasKey('payText')
    ? String(f.payText || '').trim()
    : 'Quick & secure project or invoice payment.';
  const payButtonText = hasKey('payButtonText') ? String(f.payButtonText || '').trim() : 'Pay Now';
  const payUrl = mapLegacyHref(f.payButtonUrl || 'pay');
  const copyright = hasKey('copyright')
    ? String(f.copyright || '').trim()
    : 'Addymize Web Solutions. All rights reserved.';

  const showFacebook = Boolean(f.facebook && String(f.facebook).trim() && String(f.facebook).trim() !== '#');
  const showLinkedin = Boolean(f.linkedin && String(f.linkedin).trim() && String(f.linkedin).trim() !== '#');
  const showInstagram = Boolean(f.instagram && String(f.instagram).trim() && String(f.instagram).trim() !== '#');

  return (
    <footer
      style={f.bgColor ? { backgroundColor: f.bgColor, backgroundImage: 'none' } : undefined}
      className="bg-slate-950 text-slate-400 border-t border-white/10 mt-auto"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 lg:gap-10">
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <img
                src={logoUrl || '/images/addymize-logo.svg'}
                alt="Addymize Web Solutions"
                className="h-9 sm:h-10 w-auto object-contain rounded-lg"
              />
            </Link>
            {description && (
              <p
                style={toInlineTextStyle(f.descriptionStyle)}
                className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs"
              >
                {description}
              </p>
            )}
            {(address || phone || email) && (
              <div className="space-y-1.5 text-xs text-slate-400">
                {address && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={toInlineTextStyle(f.addressStyle)}
                    className="block hover:text-white transition-colors"
                  >
                    {address}
                  </a>
                )}
                {phone && (
                  <a
                    href={`tel:${phoneTel}`}
                    style={toInlineTextStyle(f.phoneStyle)}
                    className="block hover:text-white transition-colors"
                  >
                    {phone}
                  </a>
                )}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    style={toInlineTextStyle(f.emailStyle)}
                    className="block hover:text-white transition-colors"
                  >
                    {email}
                  </a>
                )}
              </div>
            )}

            {(showFacebook || showLinkedin || showInstagram) && (
              <div className="flex items-center gap-3 pt-1">
                {showFacebook && (
                  <a href={f.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                  </a>
                )}
                {showLinkedin && (
                  <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
                  </a>
                )}
                {showInstagram && (
                  <a href={f.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white tracking-wide">{f.productsTitle ?? 'Products'}</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {productsLinks.map((lnk: any, i: number) => (
                <li key={i}>
                  <Link href={mapLegacyHref(lnk.href)} className="hover:text-white transition-colors">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white tracking-wide">{f.servicesTitle ?? 'Services'}</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {servicesLinks.map((lnk: any, i: number) => (
                <li key={i}>
                  <Link href={mapLegacyHref(lnk.href)} className="hover:text-white transition-colors">
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white tracking-wide">{f.companyTitle ?? 'Company'}</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {companyLinks.map((lnk: any, i: number) => (
                <li key={i}>
                  <Link
                    href={lnk.href === '#get-a-quote' ? '#get-a-quote' : mapLegacyHref(lnk.href)}
                    className="hover:text-white transition-colors"
                  >
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {(payTitle || payText || payButtonText) && (
            <div className="lg:col-span-2 space-y-4">
              {payTitle && <h3 className="text-sm font-bold text-white tracking-wide">{payTitle}</h3>}
              {payText && <p className="text-xs text-slate-400 leading-relaxed">{payText}</p>}
              {payButtonText && (
                <Link
                  href={payUrl}
                  className="inline-flex items-center justify-center w-full py-2.5 px-5 rounded-lg bg-amber-500 hover:bg-amber-400 text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                >
                  {payButtonText}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
            <p style={toInlineTextStyle(f.copyrightStyle)}>
              &copy; {new Date().getFullYear()} {copyright}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/refund-policy" className="hover:text-white transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
