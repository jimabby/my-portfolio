import Header from "../header/Header";
import Footer from "../footer/Footer";
import BlogProgressBar from "./BlogProgressBar";
import ShareButtons from "../share/ShareButtons";
import BlogPrevNext from "./BlogPrevNext";
import BlogSEO from "./BlogSEO";
import ScrollUp from "../scrollup/ScrollUp";
import VideoEmbed from "./VideoEmbed";
import { useLanguage } from "../../i18n/LanguageContext";
// Pulls the article prose into this chunk instead of the entry bundle.
import "../../i18n/posts/register";
import "./blog.css";

// Screenshots of the live demo graveyard; every company in them is fictional.
import poster from "../../assets/graveyard-shift/graveyard-shift-graveyard.webp";
import autopsyShot from "../../assets/graveyard-shift/graveyard-shift-autopsy.webp";
import premonitionShot from "../../assets/graveyard-shift/graveyard-shift-premonition.webp";
import lightningShot from "../../assets/graveyard-shift/graveyard-shift-lightning.webp";
import dawnShot from "../../assets/graveyard-shift/graveyard-shift-dawn.webp";
import tourShot from "../../assets/graveyard-shift/graveyard-shift-tour.webp";
import Img from '../image/Img';
import LocaleLink from "../../i18n/LocaleLink";

const TITLE = 'Graveyard Shift - A Graveyard for Job Rejections, Built with Kiro';
const DESCRIPTION =
  "Every rejected job application becomes a tombstone, and an AI coroner performs its autopsy: what killed it, and three steps so the next one doesn't die the same way. Built with Kiro for the Kiroween 2026 hackathon.";

const DEMO_URL = 'https://graveyard-shift-psi.vercel.app';
const REPO_URL = 'https://github.com/jimabby/graveyard-shift';
const YOUTUBE_ID = 'IfpvdbqobmA';
const VIDEO_FALLBACK = `https://www.youtube.com/watch?v=${YOUTUBE_ID}`;
// The longer write-up on AWS Builder Center. Left empty, the link is not shown.
const BUILDER_CENTER_URL =
  'https://builder.aws.com/content/3MzRlW9g4kjRZucezIm1fXKYmfR/i-built-a-graveyard-for-my-job-rejections-and-kiro-dug-it';

const Shot = ({ src, alt, caption }) => (
  <figure className="blog__figure blog__figure--full">
    <Img src={src} alt={alt} className="blog__img" loading="lazy" decoding="async" sizes="(max-width: 820px) 100vw, 780px" />
    <figcaption className="blog__caption">{caption}</figcaption>
  </figure>
);

const GraveyardShift = () => {
  const { t } = useLanguage();
  const k = (key) => t(`posts.graveyardShift.${key}`);

  return (
    <>
      <BlogSEO
        title={TITLE}
        description={DESCRIPTION}
        ogImage="graveyard-shift.jpg"
        slug="graveyard-shift"
      />
      <Header />
      <BlogProgressBar />

      <main className="blog blog--single section" id="main-content">
        <div className="blog__container container">

          <div className="blog__back-wrapper">
            <LocaleLink to="/blog" className="blog__back-button">
              {t('blog.backToBlog')}
            </LocaleLink>
          </div>

          {/* HERO */}
          <header className="blog__hero card">
            <div className="blog__post-meta">
              <span className="blog__badge">{k('badge')}</span>
              <span className="blog__meta-dot">|</span>
              <time className="blog__meta-date">{k('date')}</time>
              <span className="blog__meta-dot">|</span>
              <span className="blog__meta-readtime">{k('readTime')}</span>
            </div>

            <h1 className="blog__post-title">{k('title')}</h1>

            <p className="blog__hero-text">{k('heroP1')}</p>
            <p className="blog__hero-text">{k('heroP2')}</p>

            <figure className="blog__figure blog__figure--hero">
              <VideoEmbed
                videoId={YOUTUBE_ID}
                poster={poster}
                title={k('videoTitle')}
                playLabel={k('videoPlay')}
                fallbackHref={VIDEO_FALLBACK}
              />
              <figcaption className="blog__caption">{k('videoCaption')}</figcaption>
            </figure>
          </header>

          {/* TABLE OF CONTENTS */}
          <nav className="blog__toc card">
            <h2 className="blog__toc-title">{t('blog.inThisArticle')}</h2>
            <ol className="blog__toc-list">
              <li><a href="#what">{k('tocWhat')}</a></li>
              <li><a href="#omens">{k('tocOmens')}</a></li>
              <li><a href="#kiro">{k('tocKiro')}</a></li>
              <li><a href="#hooks">{k('tocHooks')}</a></li>
              <li><a href="#lessons">{k('tocLessons')}</a></li>
              <li><a href="#try-it">{k('tocTryIt')}</a></li>
            </ol>
          </nav>

          <div className="blog__content">

            {/* WHAT IT DOES */}
            <section className="blog__section card" id="what">
              <h2 className="blog__heading">{k('whatHeading')}</h2>

              <p>{k('whatP1')}</p>

              <ul className="blog__list blog__list--spaced">
                <li><strong>{k('whatItem1Label')}</strong>{k('whatItem1Desc')}</li>
                <li><strong>{k('whatItem2Label')}</strong>{k('whatItem2Desc')}</li>
                <li><strong>{k('whatItem3Label')}</strong>{k('whatItem3Desc')}</li>
                <li><strong>{k('whatItem4Label')}</strong>{k('whatItem4Desc')}</li>
                <li><strong>{k('whatItem5Label')}</strong>{k('whatItem5Desc')}</li>
              </ul>

              <Shot src={autopsyShot} alt={k('autopsyAlt')} caption={k('autopsyCaption')} />
              <Shot src={premonitionShot} alt={k('premonitionAlt')} caption={k('premonitionCaption')} />

              <p>{k('whatP2')}</p>
            </section>

            {/* OMENS */}
            <section className="blog__section card" id="omens">
              <h2 className="blog__heading">{k('omensHeading')}</h2>

              <p>{k('omensP1')}</p>

              <ul className="blog__list blog__list--spaced">
                <li>{k('omensItem1')}</li>
                <li>{k('omensItem2')}</li>
                <li>{k('omensItem3')}</li>
                <li>{k('omensItem4')}</li>
                <li>{k('omensItem5')}</li>
              </ul>

              <Shot src={lightningShot} alt={k('lightningAlt')} caption={k('lightningCaption')} />
              <Shot src={dawnShot} alt={k('dawnAlt')} caption={k('dawnCaption')} />

              <div className="blog__tip">
                <h3 className="blog__tip-title">{k('omensTipTitle')}</h3>
                <p className="blog__tip-text">{k('omensTipText')}</p>
              </div>
            </section>

            {/* HOW KIRO BUILT IT */}
            <section className="blog__section card" id="kiro">
              <h2 className="blog__heading">{k('kiroHeading')}</h2>

              <p>{k('kiroP1')}</p>

              <ul className="blog__list blog__list--spaced">
                <li><strong>{k('kiroItem1Label')}</strong>{k('kiroItem1Desc')}</li>
                <li><strong>{k('kiroItem2Label')}</strong>{k('kiroItem2Desc')}</li>
                <li><strong>{k('kiroItem3Label')}</strong>{k('kiroItem3Desc')}</li>
                <li><strong>{k('kiroItem4Label')}</strong>{k('kiroItem4Desc')}</li>
              </ul>

              <p>{k('kiroP2')}</p>

              <Shot src={tourShot} alt={k('tourAlt')} caption={k('tourCaption')} />
            </section>

            {/* HOOKS */}
            <section className="blog__section card" id="hooks">
              <h2 className="blog__heading">{k('hooksHeading')}</h2>

              <p>{k('hooksP1')}</p>
              <p>{k('hooksP2')}</p>

              <div className="blog__tip">
                <h3 className="blog__tip-title">{k('hooksTipTitle')}</h3>
                <p className="blog__tip-text">{k('hooksTipText')}</p>
              </div>
            </section>

            {/* LESSONS */}
            <section className="blog__section card" id="lessons">
              <h2 className="blog__heading">{k('lessonsHeading')}</h2>

              <p>{k('lessonsP1')}</p>
              <p>{k('lessonsP2')}</p>
            </section>

            {/* TRY IT */}
            <section className="blog__section card" id="try-it">
              <h2 className="blog__heading">{k('tryItHeading')}</h2>

              <p>{k('tryItP1')}</p>
              <p>
                <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                  {k('tryItDemoLabel')}
                </a>
              </p>
              <p>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                  {k('tryItRepoLabel')}
                </a>
              </p>
              {BUILDER_CENTER_URL && (
                <p>
                  <a href={BUILDER_CENTER_URL} target="_blank" rel="noopener noreferrer">
                    {k('tryItBuilderLabel')}
                  </a>
                </p>
              )}

              <div className="blog__tip">
                <h3 className="blog__tip-title">{k('tryItTipTitle')}</h3>
                <p className="blog__tip-text">{k('tryItTipText')}</p>
              </div>
            </section>

          </div>

          {/* AUTHOR BIO */}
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

          <ShareButtons title={TITLE} />

          <BlogPrevNext currentSlug="graveyard-shift" />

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

export default GraveyardShift;
