import SiteShell from '@/components/SiteShell';
import HomeHero from '@/components/HomeHero';
import IndustriesSection from '@/components/IndustriesSection';
import WorksSection from '@/components/WorksSection';
import ServiceCard from '@/components/ServiceCard';
import { fetchContent, resolveAssetUrl } from '@/lib/api';
import { toInlineTextStyle } from '@/lib/textStyle';

export const dynamic = 'force-dynamic';

function PillarIcon({ icon }: { icon?: string }) {
  switch (icon) {
    case 'code':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case 'chart':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      );
    case 'users':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      );
    case 'brush':
    default:
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
          />
        </svg>
      );
  }
}

export default async function HomePage() {
  const site = await fetchContent('home2_content');
  const sections = site.sectionsEnabled || {};
  const stats: any[] = site.stats || [];
  const about = site.about || {};
  const pillars: any[] = about.pillars || [];
  const products: any[] = Array.isArray(site.products) ? site.products : site.products?.items || [];
  const services: any[] = Array.isArray(site.services) ? site.services : site.services?.items || [];

  return (
    <SiteShell>
      {sections.banner !== false && <HomeHero hero={site.hero} />}

      {/* Overlapping Trust Stats Strip */}
      {sections.stats !== false && stats.length > 0 && (
        <section
          style={site.statsBg ? { backgroundColor: site.statsBg, backgroundImage: 'none' } : undefined}
          className="relative z-20 -mt-8 sm:-mt-12 w-full bg-slate-50 rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-12px_36px_-8px_rgba(15,23,42,0.12)] pt-12 sm:pt-16 pb-10"
        >
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  style={
                    stat.customBg
                      ? { backgroundImage: `linear-gradient(to bottom, ${stat.customBg}, #ffffff)` }
                      : undefined
                  }
                  className={`rounded-xl bg-gradient-to-b ${stat.customBg ? '' : stat.bg || 'from-slate-100 to-slate-50'} px-5 py-6 text-center`}
                >
                  <p
                    style={stat.customValueColor ? { color: stat.customValueColor } : undefined}
                    className={`text-3xl sm:text-4xl font-bold tracking-tight ${stat.customValueColor ? '' : stat.valueColor || 'text-slate-900'}`}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={stat.customLabelColor ? { color: stat.customLabelColor } : undefined}
                    className={`text-xs sm:text-sm font-semibold mt-1.5 ${stat.customLabelColor ? '' : 'text-slate-800'}`}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Us ("What We Do") Section */}
      {sections.about !== false && (
        <section
          id="about"
          style={about.bgColor ? { backgroundColor: about.bgColor, backgroundImage: 'none' } : undefined}
          className="w-full bg-gradient-to-b from-white to-slate-50/60 py-7 sm:py-9 border-t border-slate-100"
        >
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Content */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                    <span style={toInlineTextStyle(about.headingPrefixStyle)}>
                      {about.headingPrefix || 'Who We Are &'}
                    </span>{' '}
                    <span
                      style={toInlineTextStyle(about.headingHighlightStyle)}
                      className="block text-blue-600"
                    >
                      {about.headingHighlight || 'What We Do'}
                    </span>
                  </h2>
                  {/* Subtle Blue Brush Underline */}
                  <svg className="w-56 h-3 mt-1.5 text-blue-500" viewBox="0 0 220 12" fill="none" aria-hidden="true">
                    <path d="M2 8.5C58 3.5 148 2.5 218 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>

                {about.description && (
                  <p
                    style={toInlineTextStyle(about.descriptionStyle)}
                    className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl"
                  >
                    {about.description}
                  </p>
                )}

                {/* 2x2 Capability Cards */}
                {pillars.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    {pillars.map((pillar, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
                      >
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1">{pillar.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{pillar.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {about.ctaText && (
                  <div className="pt-2">
                    <a
                      href={about.ctaUrl || '#services'}
                      className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-colors"
                    >
                      <span>{about.ctaText}</span>
                      <span className="w-7 h-7 rounded-full bg-white text-blue-600 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M5 12h14m-6-6l6 6-6 6" />
                        </svg>
                      </span>
                    </a>
                  </div>
                )}
              </div>

              {/* Right Visual Card */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900">
                  <img
                    src={resolveAssetUrl(
                      about.image ||
                        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'
                    )}
                    alt="Addymize Web Solutions Team"
                    className="w-full h-[360px] sm:h-[460px] object-cover opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                  {(about.badgeTitle || about.badgeText) && (
                    <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm rounded-xl bg-white/95 backdrop-blur-md p-4 sm:p-5 text-slate-900 shadow-lg">
                      {about.badgeTitle && (
                        <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                          {about.badgeTitle}
                        </p>
                      )}
                      {about.badgeText && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{about.badgeText}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Products & Services Hover-Reveal Orb Bento Grid */}
      {(sections.products !== false || sections.services !== false) && (
        <section
          id="services"
          style={
            site.productsBg || site.servicesBg
              ? { backgroundColor: site.productsBg || site.servicesBg, backgroundImage: 'none' }
              : undefined
          }
          className="w-full bg-slate-50 py-7 sm:py-9"
        >
          <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
            {sections.products !== false && products.length > 0 && (
              <div id="product" className={sections.services !== false ? 'mb-6 sm:mb-7' : ''}>
                <div className="mb-4">
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-tight">
                    <span style={toInlineTextStyle(site.productsHeadingPrefixStyle)}>
                      {site.productsHeadingPrefix || 'Our'}
                    </span>{' '}
                    <span
                      style={toInlineTextStyle(site.productsHeadingHighlightStyle)}
                      className={
                        site.productsHeadingHighlightStyle?.color
                          ? ''
                          : 'bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent'
                      }
                    >
                      {site.productsHeadingHighlight || 'Digital Products'}
                    </span>
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {products.map((prod, idx) => (
                    <ServiceCard
                      key={idx}
                      service={prod}
                      btnBg={site.productsBtnBg}
                      btnText={site.productsBtnText}
                    />
                  ))}
                </div>
              </div>
            )}

            {sections.services !== false && services.length > 0 && (
              <div>
                <div className="mb-4">
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-tight">
                    <span style={toInlineTextStyle(site.servicesHeadingPrefixStyle)}>
                      {site.servicesHeadingPrefix || 'Everything You Need to'}
                    </span>{' '}
                    <span
                      style={toInlineTextStyle(site.servicesHeadingHighlightStyle)}
                      className={
                        site.servicesHeadingHighlightStyle?.color
                          ? ''
                          : 'bg-gradient-to-r from-rose-600 to-amber-500 bg-clip-text text-transparent'
                      }
                    >
                      {site.servicesHeadingHighlight || 'Launch & Scale'}
                    </span>
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {services.map((srv, idx) => (
                    <ServiceCard
                      key={idx}
                      service={srv}
                      btnBg={site.servicesBtnBg}
                      btnText={site.servicesBtnText}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <WorksSection works={site.works} />
      <IndustriesSection data={site.industries} />
    </SiteShell>
  );
}
