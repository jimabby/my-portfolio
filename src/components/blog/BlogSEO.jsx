import Seo, { AUTHOR, SITE_URL } from '../seo/Seo';
import { useLanguage } from '../../i18n/LanguageContext';
import { HREFLANG, localizedPath } from '../../i18n/routes';
import { posts } from './postsData';

const BlogSEO = ({ slug }) => {
  const { lang, t } = useLanguage();
  const post = posts.find((item) => item.slug === slug);
  const title = t(`posts.${post.key}.title`, post.title);
  const description = t(`posts.${post.key}.excerpt`, post.excerpt);
  const datePublished = post.isoDate;
  const path = `/blog/${slug}`;
  const url = `${SITE_URL}${localizedPath(lang, path)}`;
  const imageUrl = `${SITE_URL}/og/${slug}.jpg`;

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
