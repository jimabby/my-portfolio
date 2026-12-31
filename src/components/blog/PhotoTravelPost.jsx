import Header from "../header/Header";
import Footer from "../footer/Footer";
import BlogProgressBar from "./BlogProgressBar";
import ShareButtons from "../share/ShareButtons";
import BlogPrevNext from "./BlogPrevNext";
import BlogSEO from "./BlogSEO";
import ScrollUp from "../scrollup/ScrollUp";
import { useLanguage } from "../../i18n/LanguageContext";
// Pulls the article prose into this chunk instead of the entry bundle.
import "../../i18n/posts/register";
import "./blog.css";

import Img from '../image/Img';
import LocaleLink from '../../i18n/LocaleLink';
const PhotoTravelPost = ({ postKey, slug, date, city, hero, photos, sections }) => {
  const { t } = useLanguage();
  const copy = key => t(`posts.${postKey}.${key}`);
  const photo = (name, paired) => (
    <figure key={name} className="blog__figure">
      <Img src={photos[name]} alt={copy(name)} className="blog__img" loading="lazy"
        decoding="async" sizes={paired ? 'auto, (max-width: 768px) 100vw, 50vw' : 'auto, 100vw'} />
      <figcaption className="blog__caption">{copy(name)}</figcaption>
    </figure>
  );

  return (
    <>
      <BlogSEO title={copy('title')} description={copy('excerpt')}
        ogImage={`${slug}.jpg`} slug={slug} />
      <Header />
      <BlogProgressBar />
      <main className={`blog blog--single blog--travel blog--photo-story blog--${city} section`} id="main-content">
        <div className="blog__container container">
          <div className="blog__back-wrapper">
            <LocaleLink to="/blog" className="blog__back-button">{t('blog.backToBlog')}</LocaleLink>
          </div>
          <header className="blog__hero card">
            <div className="blog__post-meta">
              <span className="blog__badge">{copy('badge')}</span>
              <span className="blog__meta-dot">|</span>
              <time dateTime={date} className="blog__meta-date">{copy('date')}</time>
              <span className="blog__meta-dot">|</span>
              <span className="blog__meta-readtime">{copy('readTime')}</span>
            </div>
            <h1 className="blog__post-title">{copy('title')}</h1>
            <p className="blog__hero-text">{copy('intro')}</p>
            <figure className="blog__figure blog__figure--hero">
              <Img src={hero} alt={copy('hero')} className="blog__img" fetchPriority="high"
                decoding="async" sizes="(max-width: 1400px) 100vw, 1400px" />
            </figure>
          </header>
          <nav className="blog__toc card">
            <h2 className="blog__toc-title">{t('blog.inThisArticle')}</h2>
            <ol className="blog__toc-list">
              {sections.map(({ id }) => (
                <li key={id}><a href={`#${id}`}>{copy(id + 'Heading')}</a></li>
              ))}
            </ol>
          </nav>
          <div className="blog__content">
            {sections.map(({ id, blocks }) => (
              <section key={id} className="blog__section card" id={id}>
                <h2 className="blog__heading">{copy(id + 'Heading')}</h2>
                {blocks.map(block => {
                  if (typeof block === 'string') return <p key={block}>{copy(block)}</p>;
                  if (block.length === 1) return photo(block[0], false);
                  return (
                    <div key={block[0]} className="blog__examples-grid">
                      {block.map(name => photo(name, true))}
                    </div>
                  );
                })}
              </section>
            ))}
          </div>
          <div className="blog__author card">
            <div className="blog__author-avatar">
              <span>J</span>
            </div>
            <div className="blog__author-info">
              <p className="blog__author-label">{t('blog.writtenBy')}</p>
              <p className="blog__author-name">{t('blog.authorName')}</p>
              <p className="blog__author-bio">
                {t('blog.authorBio')}
              </p>
            </div>
          </div>

          <ShareButtons title={copy("title")} />

          <BlogPrevNext currentSlug={slug} />

          <div className="blog__back-wrapper blog__back-wrapper--bottom">
            <LocaleLink to="/blog" className="blog__back-button">
              {t('blog.backToBlog')}
            </LocaleLink>
          </div>
        </div>
      </main>

      <ScrollUp />
      <Footer />
    </>
  );
};

export default PhotoTravelPost;
