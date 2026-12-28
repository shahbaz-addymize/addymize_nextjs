import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import TechTabs from '@/components/TechTabs';
import FaqAccordion from '@/components/FaqAccordion';
import { fetchContent } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchContent('services_page');
  return {
    title: data.seo?.metaTitle || 'Services — Addymize Web Solutions',
    description:
      data.seo?.metaDescription ||
      'UI/UX design, custom web applications, SEO, e-commerce, CRM/ERP integrations, and cloud speed optimization.',
    keywords: data.seo?.metaKeywords || undefined,
  };
}

export default async function ServicesPage() {
  const data = await fetchContent('services_page');
  const services: any[] = Array.isArray(data.services) ? data.services : [];
  const processSteps: any[] = Array.isArray(data.process) ? data.process : [];
  const technologies = data.technologies || {};
  const faqs: any[] = Array.isArray(data.faqs) ? data.faqs : [];

  return (
    <SiteShell>
      <PageHero hero={data.hero} />

      {/* Overlapping Rounded-Top Services Grid */}
      <section
        style={data.sectionBg ? { backgroundColor: data.sectionBg, backgroundImage: 'none' } : undefined}
        className="relative z-20 -mt-8 sm:-mt-12 w-full bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.10)] pt-10 sm:pt-12 pb-10 sm:pb-12"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
              What We Can Build <span className="text-blue-600">For You</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2.5">
              Modular, scalable, and conversion-focused services tailored to your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, idx) => (
              <div
                key={idx}
                className={`group rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-md ${
                  item.theme || 'bg-slate-50 border-slate-200'
                }`}
              >
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">{item.description}</p>

                  {Array.isArray(item.deliverables) && item.deliverables.length > 0 && (
                    <ul className="space-y-2 mb-6">
                      {item.deliverables.map((point: string, pIdx: number) => (
                        <li key={pIdx} className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.dot || 'bg-blue-600'}`} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <a
                  href={item.ctaUrl || '#get-a-quote'}
                  {...(!item.ctaUrl || item.ctaUrl === '#get-a-quote' ? { 'data-open-popup': item.title } : {})}
                  className="group/btn inline-flex items-center justify-between w-full pl-5 pr-2 py-2 rounded-full bg-white/90 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300"
                >
                  <span>{item.ctaText || 'Enquire Now'}</span>
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-blue-600 group-hover/btn:translate-x-0.5 transition-all duration-300">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M5 12h14m-6-6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process, Dark Technology Showcase & FAQ */}
      {(processSteps.length > 0 || Object.keys(technologies).length > 0 || faqs.length > 0) && (
        <section className="w-full overflow-hidden bg-slate-50 py-10 sm:py-14 border-t border-slate-100">
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
            {processSteps.length > 0 && (
              <div>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                    How We <span className="text-blue-600">Deliver</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <span className="inline-block text-xs font-extrabold tracking-widest text-blue-600 mb-2">
                        STEP {step.step || `0${idx + 1}`}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Object.keys(technologies).length > 0 && <TechTabs technologies={technologies} />}

            {faqs.length > 0 && <FaqAccordion faqs={faqs} />}
          </div>
        </section>
      )}
    </SiteShell>
  );
}
