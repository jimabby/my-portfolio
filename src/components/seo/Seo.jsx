import { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../i18n/LanguageContext';
import { manifestPath } from '../../i18n/manifest.mjs';
import { HREFLANG, LOCALE_CODES, OG_LOCALE, localizedPath } from '../../i18n/routes';

export const SITE_URL = 'https://jimkong-portfolio.vercel.app';
export const AUTHOR = 'Jim Kong';
const DEFAULT_IMAGE = '/og/site.jpg';

// React 19 adds its own head elements when the app mounts. Capture just the
// build's route-specific tags before that happens, leaving RSS, JSON-LD,
// theme and icons alone. Keep them until the first route is ready.
const staticTags = typeof document === 'undefined' ? [] : Array.from(
  document.head.querySelectorAll(
    'title, meta[name="description"], meta[name="robots"], link[rel="canonical"], ' +
    'link[hreflang], link[rel="manifest"], meta[property^="og:"], ' +
    'meta[property^="article:"], meta[name^="twitter:"]'
  )
);

// Open Graph requires an absolute URL; callers pass a site-relative path.
const absolute = (image) => (/^https?:\/\//.test(image) ? image : `${SITE_URL}${image}`);

// Per-page document head. `path` is the canonical, language-independent path
// ("/blog") — the language prefix is applied here, and every translation is
// declared as an alternate so search engines can discover all four and treat
// them as the same page rather than as duplicates.
const Seo = ({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  // Matches what the prerendered <head> writes for this route. Case studies are
  // articles; leaving this hardcoded to "website" meant React overwrote the
  // static markup with a different type on hydration.
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
  children,
}) => {
  const { lang } = useLanguage();
  const url = `${SITE_URL}${localizedPath(lang, path)}`;
  const imageUrl = absolute(image);

  useLayoutEffect(() => {
    for (const tag of staticTags.splice(0)) tag.remove();
  }, []);

  return (
    <Helmet>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="manifest" href={manifestPath(lang)} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />

      {/* Alternates are pointless on a page we are asking not to be indexed. */}
      {!noindex &&
        LOCALE_CODES.map((code) => (
          <link
            key={code}
            rel="alternate"
            hrefLang={HREFLANG[code]}
            href={`${SITE_URL}${localizedPath(code, path)}`}
          />
        ))}
      {!noindex && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`${SITE_URL}${localizedPath('en', path)}`}
        />
      )}

      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={OG_LOCALE[lang]} />
      {LOCALE_CODES.filter((code) => code !== lang).map((code) => (
        <meta key={code} property="og:locale:alternate" content={OG_LOCALE[code]} />
      ))}

      {/* Dates let LinkedIn and Facebook show when an article was written;
          without them a two-year-old post looks as current as today's. */}
      {type === 'article' && <meta property="article:author" content={AUTHOR} />}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {children}
    </Helmet>
  );
};

export default Seo;
