import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import PageHero from '@/components/PageHero';
import { fetchContent, resolveAssetUrl } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchContent('about_page');
  return {
    title: data.seo?.metaTitle || 'About — Addymize Web Solutions',
    description:
      data.seo?.metaDescription ||
      'Learn about Addymize Web Solutions, our engineering philosophy, flagship CRM/HRMS products, and Noida studio.',
    keywords: data.seo?.metaKeywords || undefined,
  };
}

export default async function AboutPage() {
  const data = await fetchContent('about_page');
  const intro = data.intro || {};
  const blocks: any[] = Array.isArray(data.blocks) ? data.blocks : [];
  const whyChoose = data.whyChoose || null;
  const story = data.story || {};
  const values: any[] = Array.isArray(data.values) ? data.values : [];
  const stats: any[] = Array.isArray(data.stats) ? data.stats : [];
  const office = data.office || {};

  const hasIntro = Array.isArray(intro.paragraphs) && intro.paragraphs.length > 0;
  const hasBlocks = blocks.length > 0;

  return (
    <SiteShell>
      <PageHero hero={data.hero} />

      {/* Overlapping Rounded-Top About Content Sheet */}
      <section
        style={data.sectionBg ? { backgroundColor: data.sectionBg, backgroundImage: 'none' } : undefined}
        className="relative z-20 -mt-8 sm:-mt-12 w-full bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.10)] pt-10 sm:pt-14 pb-10 sm:pb-14"
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
          {/* Intro Paragraph (single justified paragraph) */}
          {hasIntro && (
            <div className="w-full space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 text-center">
                About <span className="text-blue-600">Us</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.85] text-justify hyphens-auto pt-2 max-w-[1280px] mx-auto">
                {intro.paragraphs
                  .map((p: string) => String(p || '').trim())
                  .filter(Boolean)
                  .join(' ')}
              </p>
            </div>
          )}

          {/* Alternating Blocks (What We Stand For / Mission / Vision) */}
          {hasBlocks ? (
            blocks.map((block, idx) => {
              const reverse = idx % 2 === 1;
              const points: string[] = Array.isArray(block.points) ? block.points : [];
              return (
                <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''} space-y-4`}>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                      {block.title}
                    </h3>
                    {(block.paragraphs || []).map((bp: string, pIdx: number) => (
                      <p key={pIdx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {bp}
                      </p>
                    ))}
                    {points.length > 0 && (
                      <ul className="space-y-2.5 pt-2">
                        {points.map((pt, ptIdx) => (
                          <li key={ptIdx} className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                            <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-xl">
                      <img
                        src={resolveAssetUrl(block.image)}
                        alt={block.title || ''}
                        className="w-full h-[260px] sm:h-[360px] object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            /* Fallback: story/stats/values layout from about-page.json */
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    {story.heading || 'Engineering Simplicity for Modern Businesses'}
                  </h2>
                  {story.paragraph1 && (
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{story.paragraph1}</p>
                  )}
                  {story.paragraph2 && (
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{story.paragraph2}</p>
                  )}
                </div>

                <div className="lg:col-span-6 relative">
                  <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900">
                    {story.image && (
                      <img
                        src={resolveAssetUrl(story.image)}
                        alt={story.heading || ''}
                        className="w-full h-[280px] sm:h-[380px] object-cover"
                      />
                    )}
                  </div>
                  {(story.badgeTitle || story.badgeText) && (
                    <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 bg-white/95 backdrop-blur-md text-slate-900 px-5 py-3.5 rounded-2xl shadow-lg border border-slate-200/80">
                      {story.badgeTitle && (
                        <div className="text-lg font-extrabold text-blue-600">{story.badgeTitle}</div>
                      )}
                      {story.badgeText && <div className="text-xs text-slate-600 mt-0.5">{story.badgeText}</div>}
                    </div>
                  )}
                </div>
              </div>

              {stats.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                  {stats.map((s, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 text-center shadow-sm"
                    >
                      <div className="text-3xl sm:text-4xl font-extrabold text-blue-600">{s.value}</div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {values.length > 0 && (
                <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-12">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                      Why Choose <span className="text-blue-600">Addymize</span>
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {values.map((v, i) => (
                      <div key={i} className={`rounded-2xl border p-5 shadow-sm ${v.theme || 'bg-white border-slate-200/80'}`}>
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 mb-1">{v.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Why Choose Addymize (2 Left + Center Image + 2 Right) */}
          {whyChoose && (
            <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-12">
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  Why Choose <span className="text-blue-600">Addymize</span>
                </h2>
                {whyChoose.subheading && (
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600">{whyChoose.subheading}</p>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-5">
                  {(whyChoose.left || []).map((item: any, i: number) => (
                    <div key={i} className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm">
                      <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-4">
                  <div className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-lg">
                    <img
                      src={resolveAssetUrl(whyChoose.image)}
                      alt="Why Choose Addymize"
                      className="w-full h-[240px] sm:h-[300px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="lg:col-span-4 space-y-5">
                  {(whyChoose.right || []).map((item: any, i: number) => (
                    <div key={i} className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm">
                      <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Registered Office Card */}
          {office.address && (
            <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  {office.title || 'Office'}
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm sm:text-base font-semibold text-slate-900 hover:text-blue-600 transition-colors leading-relaxed"
                >
                  {office.address}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {office.email && (
                  <a
                    href={`mailto:${office.email}`}
                    className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
                  >
                    {office.email}
                  </a>
                )}
                {office.phone && (
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, '')}`}
                    className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
                  >
                    {office.phone}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
