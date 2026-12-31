import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { caseStudyRoutesFrom, parseProjects } from '../../scripts/site-routes.mjs';
import { buildFeed } from '../../scripts/feeds.mjs';
import { postTranslations } from '../i18n/posts';
import {
  DEFAULT_LANG,
  LOCALE_CODES,
  PREFIXED_LOCALES,
  localizedPath,
  splitLocalePath,
} from '../i18n/routes';
import { projectsData, projectPath } from '../components/portfolio/Data';
import { posts } from '../components/blog/postsData';

describe('locale paths', () => {
  it('leaves English on the bare path', () => {
    expect(localizedPath('en', '/blog/hermes')).toBe('/blog/hermes');
    expect(localizedPath('en', '/')).toBe('/');
  });

  it('prefixes every other language', () => {
    expect(localizedPath('ja', '/blog/hermes')).toBe('/ja/blog/hermes');
    expect(localizedPath('zh-Hans', '/')).toBe('/zh-Hans');
    expect(localizedPath('zh-Hant', '/work/pockyt')).toBe('/zh-Hant/work/pockyt');
  });

  it('round-trips every language and path', () => {
    const paths = ['/', '/blog', '/blog/hermes', '/work/oncora'];
    for (const lang of LOCALE_CODES) {
      for (const path of paths) {
        expect(splitLocalePath(localizedPath(lang, path))).toEqual({ lang, path });
      }
    }
  });

  it('treats an unprefixed path as the default language', () => {
    expect(splitLocalePath('/blog')).toEqual({ lang: DEFAULT_LANG, path: '/blog' });
  });

  it('normalizes trailing slashes consistently for work links in all languages', () => {
    for (const lang of LOCALE_CODES) {
      expect(splitLocalePath(localizedPath(lang, '/work/'))).toEqual({ lang, path: '/work' });
    }
  });

  // A project or post slug colliding with a locale segment would make that
  // page unreachable, since the router would read it as a language.
  it('has no content slug that collides with a locale prefix', () => {
    const firstSegments = [
      ...projectsData.map((p) => p.slug),
      ...posts.map((p) => p.slug),
      'blog',
      'work',
    ];
    for (const segment of firstSegments) {
      expect(PREFIXED_LOCALES).not.toContain(segment);
    }
  });
});

// The sitemap, RSS feed and prerendered HTML are built from the routes derived
// from this text, so a parse that drifts from the real data is invisible until
// something is missing from search.
describe('project data parsed for the sitemap', () => {
  // Relative to the project root, where vitest runs.
  const source = readFileSync('src/components/portfolio/Data.jsx', 'utf8');

  it('reads back exactly what the app renders', () => {
    // `image` is asserted separately below; it holds a build-time file path
    // rather than the resolved URL the app imports.
    expect(
      parseProjects(source).map((project) => ({
        id: project.id,
        title: project.title,
        slug: project.slug,
        summary: project.summary,
        article: project.article,
        category: project.category,
      }))
    ).toEqual(
      projectsData.map((project) => ({
        id: project.id,
        title: project.title,
        slug: project.slug,
        summary: project.summary,
        article: project.article,
        category: project.category,
      }))
    );
  });

  // The Open Graph generator composes each card from the screenshot resolved
  // here. Reading the wrong identifier would put another project's artwork on
  // the card without anything failing.
  it('resolves each project screenshot to the file the app imports', () => {
    const parsed = parseProjects(source);
    expect(parsed.every((project) => project.image)).toBe(true);

    const filename = (path) => path.split('/').pop();
    for (const project of parsed) {
      const app = projectsData.find((p) => p.id === project.id);
      expect(filename(project.image), `${project.slug} resolved the wrong screenshot`).toBe(
        filename(app.image)
      );
    }
  });

  // The generated HTML looks the project up by id to write its translated
  // summary and captions into the page body; a route without one silently
  // falls back to an empty shell.
  it('carries the project reference the static HTML needs', () => {
    for (const route of caseStudyRoutesFrom(source)) {
      const project = projectsData.find((p) => p.id === route.project?.id);
      expect(project, `${route.path} has no usable project reference`).toBeDefined();
      expect(route.path).toBe(`/work/${project.slug}`);
      expect(route.project.title).toBe(project.title);
    }
  });
});

describe('project data', () => {
  it('gives every project a unique slug', () => {
    const slugs = projectsData.map((p) => p.slug);
    expect(slugs.every(Boolean)).toBe(true);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  // A project either has a case study page or points at a blog post, never
  // both: two URLs for one project split the ranking and duplicate content.
  it('points every project at exactly one write-up that exists', () => {
    const postPaths = new Set(posts.map((post) => `/blog/${post.slug}`));
    for (const project of projectsData) {
      if (project.article) {
        expect(postPaths, `${project.slug} links to a missing post`).toContain(project.article);
        expect(projectPath(project)).toBe(project.article);
      } else {
        expect(projectPath(project)).toBe(`/work/${project.slug}`);
      }
    }
  });

  // The article path replaced a `link` back to the blog on the same origin,
  // which opened the site in a new tab and dropped the language prefix.
  it('keeps project links pointing off-site', () => {
    for (const project of projectsData) {
      if (!project.link || project.link === '#') continue;
      expect(project.link, `${project.slug} links to itself`).not.toMatch(
        /jimkong-portfolio\.vercel\.app/
      );
    }
  });

  it('gives every post a machine-readable date for JSON-LD and RSS', () => {
    for (const post of posts) {
      expect(post.isoDate, `${post.slug} is missing isoDate`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('uses the published English title and excerpt for each RSS item', () => {
    const feed = new DOMParser().parseFromString(buildFeed(), 'application/xml');
    const items = [...feed.querySelectorAll('item')];
    expect(items).toHaveLength(posts.length);
    for (const { key, slug } of posts) {
      const item = items.find((node) => node.querySelector('link').textContent.endsWith('/blog/' + slug));
      const { title, excerpt } = postTranslations[key].en;
      expect(item?.querySelector('title').textContent).toBe(title);
      expect(item?.querySelector('description').textContent).toBe(excerpt);
    }
  });
});
