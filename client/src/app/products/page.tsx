import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { fetchContent, resolveAssetUrl } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchContent('products_page');
  return {
    title: data.seo?.metaTitle || 'Products — Addymize CRM & HRMS',
    description:
      data.seo?.metaDescription ||
      'Explore Addymize CRM and Addymize HRMS—two customizable platforms built for growing teams.',
    keywords: data.seo?.metaKeywords || undefined,
  };
}

export default async function ProductsPage() {
  const data = await fetchContent('products_page');
  const products = Array.isArray(data.products) ? data.products : [];
  const benefits = Array.isArray(data.benefits) ? data.benefits : [];

  return (
    <SiteShell>
      <PageHero hero={data.hero} />

      {/* Overlapping Rounded-Top Products Content Sheet */}
      <section
        style={data.sectionBg ? { backgroundColor: data.sectionBg, backgroundImage: 'none' } : undefined}
        className="relative z-20 -mt-8 sm:-mt-12 w-full bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.10)] pt-12 sm:pt-16 pb-16 sm:pb-24"
      >
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
          {products.map((prod: any, idx: number) => {
            const reversed = idx % 2 === 1;
            const img = resolveAssetUrl(prod.image);
            return (
              <div
                key={prod.id || idx}
                id={prod.id || `product-${idx}`}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center scroll-mt-24`}
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.18)] bg-gradient-to-br from-[#eff6ff] via-[#f8fafc] to-[#e0f2fe] p-3 sm:p-5">
                    {/* Sleek Browser / App Mockup Frame */}
                    <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-lg">
                      <div className="h-7 sm:h-8 px-3 bg-slate-100/90 border-b border-slate-200/80 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[10px] font-medium text-slate-500 bg-white border border-slate-200/70 rounded-full px-3 py-0.5 truncate max-w-[60%]">
                          {prod.title || 'Addymize Dashboard'}
                        </span>
                        <span className="w-10" />
                      </div>
                      {img ? (
                        <div className="w-full bg-white flex items-center justify-center">
                          <img
                            src={img}
                            alt={prod.title || ''}
                            className="w-full h-auto block object-contain"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[16/10] w-full flex items-center justify-center text-slate-400 text-sm">
                          Product Preview
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-1' : ''}`}>
                  {prod.badge && (
                    <span
                      className={`inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${prod.accent || 'text-blue-600 bg-blue-50 border-blue-100'
                        }`}
                    >
                      {prod.badge}
                    </span>
                  )}
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {prod.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{prod.description}</p>

                  {Array.isArray(prod.modules) && prod.modules.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {prod.modules.map((mod: any, mIdx: number) => (
                        <div
                          key={mIdx}
                          className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-200 transition-colors"
                        >
                          <h3 className="text-sm font-bold text-slate-900">{mod.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed mt-1">{mod.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2">
                    <a
                      href={prod.ctaUrl || '#get-a-quote'}
                      {...(!prod.ctaUrl || prod.ctaUrl === '#get-a-quote' ? { 'data-open-popup': prod.title || 'true' } : {})}
                      className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-colors cursor-pointer ${prod.btnClass || 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                    >
                      <span>{prod.ctaText || 'Request Demo'}</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {benefits.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/70">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Why Choose Addymize Software
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((b: any, i: number) => (
                <div
                  key={i}
                  className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="text-2xl font-black text-blue-600 mb-3">{b.step || `0${i + 1}`}</div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
