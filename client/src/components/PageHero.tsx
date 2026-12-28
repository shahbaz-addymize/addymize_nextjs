import { getBannerTheme } from '@/lib/themes';
import { resolveAssetUrl } from '@/lib/api';
import { buildGoogleFontsUrl, toInlineTextStyle } from '@/lib/textStyle';

export default function PageHero({ hero }: { hero?: Record<string, any> }) {
  const h = hero || {};
  if (h.enabled === false) return <div className="pt-20 bg-white" />;

  const theme = getBannerTheme(h.bgTheme);
  const bgImage = resolveAssetUrl(h.bgImage);
  const isLight = !bgImage && theme.light;
  const fontUrl = buildGoogleFontsUrl([h.headingStyle, h.subheadingStyle]);
  const headingStyle = toInlineTextStyle(h.headingStyle);
  const subheadingStyle = toInlineTextStyle(h.subheadingStyle);

  return (
    <section
      data-light-hero={isLight ? 'true' : undefined}
      style={!bgImage && theme.inlineBg ? { backgroundImage: theme.inlineBg } : undefined}
      className={`relative overflow-hidden ${bgImage ? 'bg-slate-950' : theme.className} pt-28 pb-16 sm:pb-24`}
    >
      {fontUrl && <link rel="stylesheet" href={fontUrl} />}
      {bgImage ? (
        <>
          <img src={bgImage} alt="" className="pointer-events-none absolute inset-0 w-full h-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-slate-950/55" />
        </>
      ) : (
        !isLight && (
          <div className="pointer-events-none absolute -top-24 left-1/3 w-[480px] h-[480px] rounded-full bg-white/25 blur-3xl" />
        )
      )}

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h1
            style={headingStyle}
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight ${
              isLight ? 'text-slate-900' : 'text-white drop-shadow-sm'
            }`}
          >
            {h.heading || 'Digital Solutions Built to Grow Your Business'}
          </h1>
          {h.subheading && (
            <p
              style={subheadingStyle}
              className={`text-sm sm:text-base leading-relaxed max-w-2xl mx-auto ${isLight ? 'text-slate-600' : 'text-white/95'}`}
            >
              {h.subheading}
            </p>
          )}
          {h.ctaText && (
            <div className="pt-2">
              <a
                href={h.ctaUrl || '#get-a-quote'}
                className={`group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-colors ${
                  isLight ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>{h.ctaText}</span>
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-[translate,transform] duration-300">
                  →
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
