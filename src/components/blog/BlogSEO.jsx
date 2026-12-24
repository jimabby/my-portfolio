import Seo, { AUTHOR, SITE_URL } from '../seo/Seo';
import { useLanguage } from '../../i18n/LanguageContext';
import { HREFLANG, localizedPath } from '../../i18n/routes';
import { posts } from './postsData';

const BlogSEO = ({ title, description, ogImage, slug }) => {
  const { lang } = useLanguage();
  const path = `/blog/${slug}`;
  const url = `${SITE_URL}${localizedPath(lang, path)}`;
  const imageUrl = `${SITE_URL}/og/${ogImage}`;
  const datePublished = posts.find((post) => post.slug === slug)?.isoDate;

  // Article pages used to inherit the site-wide Person schema from index.html,
  // which told search engines every post was Jim's profile page. This describes
  // what the page actually is.
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: [imageUrl],
    inLanguage: HREFLANG[lang],
    ...(datePublished ? { datePublished } : {}),
    author: { '@type': 'Person', name: AUTHOR, url: `${SITE_URL}/` },
    publisher: { '@type': 'Person', name: AUTHOR, url: `${SITE_URL}/` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return (
    <Seo
      title={title}
      description={description}
      path={path}
      image={imageUrl}
      type="article"
      publishedTime={datePublished && `${datePublished}T00:00:00Z`}
    >
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Seo>
  );
};

export default BlogSEO;
