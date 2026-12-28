import Navbar, { type NavbarVariant } from './Navbar';
import ContactSection from './ContactSection';
import Footer from './Footer';
import PopupForm from './PopupForm';
import FloatingWhatsApp from './FloatingWhatsApp';
import { fetchContent, resolveAssetUrl } from '@/lib/api';
import { buildSectionBgCss, buildTypographyCss } from '@/lib/textStyle';

function buildGoogleFontsHref(fonts: string[]) {
  const unique = Array.from(
    new Set(
      fonts
        .map((f) => String(f || '').trim())
        .filter((f) => f && f.toLowerCase() !== 'default' && f.toLowerCase() !== 'inter')
    )
  );
  if (!unique.length) return '';
  const families = unique
    .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;500;600;700;800`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export default async function SiteShell({
  children,
  showContact = true,
}: {
  children: React.ReactNode;
  showContact?: boolean;
}) {
  const [footer, popup, settings, homeData] = await Promise.all([
    fetchContent('site_footer'),
    fetchContent('popup_form'),
    fetchContent('site_settings'),
    fetchContent('home2_content'),
  ]);

  const headingFont = String(settings?.headingFont || '').trim();
  const bodyFont = String(settings?.bodyFont || '').trim();
  const headingColor = String(settings?.headingColor || '').trim();
  const bodyColor = String(settings?.bodyColor || '').trim();
  const accentColor = String(settings?.accentColor || '').trim();
  const linkColor = String(settings?.linkColor || '').trim();

  const fontHref = buildGoogleFontsHref([headingFont, bodyFont]);
  const typo = buildTypographyCss(settings?.typographyMap);
  const bgCss = buildSectionBgCss(settings?.sectionBgMap);
  const logoUrl = settings?.siteLogo ? resolveAssetUrl(settings.siteLogo) : undefined;
  const faviconUrl = settings?.siteFavicon ? resolveAssetUrl(settings.siteFavicon) : undefined;
  const navbarStyle: NavbarVariant = ['pill', 'glass', 'minimal', 'floating'].includes(settings?.navbarStyle)
    ? settings.navbarStyle
    : 'pill';

  const cssRules: string[] = [];
  if (bodyFont && bodyFont !== 'default') {
    cssRules.push(`.site-typography-root { font-family: "${bodyFont}", var(--font-inter), sans-serif; }`);
  }
  if (headingFont && headingFont !== 'default') {
    cssRules.push(
      `.site-typography-root h1, .site-typography-root h2, .site-typography-root h3, .site-typography-root h4, .site-typography-root h5, .site-typography-root h6 { font-family: "${headingFont}", var(--font-inter), sans-serif; }`
    );
  }
  if (headingColor) {
    cssRules.push(
      `.site-typography-root h1, .site-typography-root h2, .site-typography-root h3, .site-typography-root h4 { color: ${headingColor} !important; }`
    );
  }
  if (bodyColor) {
    cssRules.push(
      `.site-typography-root p, .site-typography-root li { color: ${bodyColor} !important; }`
    );
  }
  if (accentColor) {
    cssRules.push(
      `.site-typography-root .text-blue-600, .site-typography-root .text-sky-600 { color: ${accentColor} !important; }`
    );
  }
  if (linkColor) {
    cssRules.push(
      `.site-typography-root a:not([class*="bg-"]) { color: ${linkColor}; }`
    );
  }
  const primaryBtnBg = String(settings?.primaryBtnBg || '').trim();
  const primaryBtnText = String(settings?.primaryBtnText || '').trim();
  const secondaryBtnBg = String(settings?.secondaryBtnBg || '').trim();
  const secondaryBtnText = String(settings?.secondaryBtnText || '').trim();
  const accentBtnBg = String(settings?.accentBtnBg || '').trim();
  const accentBtnText = String(settings?.accentBtnText || '').trim();

  if (primaryBtnBg || primaryBtnText) {
    const props = [
      primaryBtnBg ? `background-color: ${primaryBtnBg} !important; background-image: none !important;` : '',
      primaryBtnText ? `color: ${primaryBtnText} !important;` : '',
    ]
      .filter(Boolean)
      .join(' ');
    cssRules.push(
      `.site-typography-root :is(a, button, span)[class*="bg-[#e2ff3d]"] { ${props} }`
    );
  }
  if (secondaryBtnBg || secondaryBtnText) {
    const props = [
      secondaryBtnBg ? `background-color: ${secondaryBtnBg} !important; background-image: none !important;` : '',
      secondaryBtnText ? `color: ${secondaryBtnText} !important;` : '',
    ]
      .filter(Boolean)
      .join(' ');
    cssRules.push(
      `.site-typography-root :is(a, button, span)[class*="bg-blue-600"], .site-typography-root :is(a, button)[class*="from-blue-600"] { ${props} }`
    );
  }
  if (accentBtnBg || accentBtnText) {
    const props = [
      accentBtnBg ? `background-color: ${accentBtnBg} !important; background-image: none !important;` : '',
      accentBtnText ? `color: ${accentBtnText} !important;` : '',
    ]
      .filter(Boolean)
      .join(' ');
    cssRules.push(
      `.site-typography-root :is(a, button, span)[class*="bg-[#ff7315]"] { ${props} }`
    );
  }
  if (typo.css) {
    cssRules.push(typo.css);
  }
  if (bgCss) {
    cssRules.push(bgCss);
  }

  return (
    <div className="site-typography-root flex flex-col min-h-screen w-full">
      {faviconUrl && <link rel="icon" href={faviconUrl} />}
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      {typo.fontUrl && <link rel="stylesheet" href={typo.fontUrl} />}
      {cssRules.length > 0 && <style dangerouslySetInnerHTML={{ __html: cssRules.join('\n') }} />}
      <Navbar logoUrl={logoUrl} variant={navbarStyle} ctaText={settings?.navCtaText} />
      <main className="flex-1 w-full">{children}</main>
      {showContact && <ContactSection data={homeData?.contact} />}
      <Footer footer={footer} logoUrl={logoUrl} />
      <PopupForm settings={popup} />
      <FloatingWhatsApp
        enabled={Boolean(settings?.whatsappEnabled)}
        phone={settings?.whatsappNumber}
        message={settings?.whatsappMessage}
      />
    </div>
  );
}
