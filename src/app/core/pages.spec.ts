import { describe, expect, it } from 'vitest';
import { routes } from '../app.routes';
import { serverRoutes } from '../app.routes.server';
import { EN } from './i18n/content.en';
import { ES } from './i18n/content.es';
import { GUIDE_PAGE_IDS, PAGE_IDS, publicPath, routerPath } from './pages';

const SITE_URL = 'https://shipframe.hackeruna.com';

describe('page registry', () => {
  it('maps every page to router and public paths in both locales', () => {
    expect(routerPath('en')).toBe('/');
    expect(routerPath('es')).toBe('/es');
    expect(routerPath('en', 'quickstart')).toBe('/quickstart');
    expect(routerPath('es', 'compare')).toBe('/es/compare');
    expect(publicPath('en')).toBe('/');
    expect(publicPath('es')).toBe('/es/');
    expect(publicPath('en', 'agents')).toBe('/agents/');
    expect(publicPath('es', 'quickstart')).toBe('/es/quickstart/');
  });

  it('declares an English and a Spanish prerendered route for every page', () => {
    for (const page of PAGE_IDS) {
      for (const lang of ['en', 'es'] as const) {
        const path = routerPath(lang, page).replace(/^\//, '');
        const route = routes.find((r) => r.path === path);
        expect(route, `route ${path}`).toBeTruthy();
        expect(route?.data).toEqual({ lang, page });
        expect(serverRoutes.some((r) => r.path === path)).toBe(true);
      }
    }
  });

  it('lists every localized page with hreflang alternates in the sitemap', async () => {
    const fs = await import('node:fs/promises');
    const sitemap = await fs.readFile('public/sitemap.xml', 'utf8');
    for (const page of PAGE_IDS) {
      const en = `${SITE_URL}${publicPath('en', page)}`;
      const es = `${SITE_URL}${publicPath('es', page)}`;
      expect(sitemap).toContain(`<loc>${en}</loc>`);
      expect(sitemap).toContain(`<loc>${es}</loc>`);
      expect(sitemap).toContain(`hreflang="es" href="${es}"`);
      expect(sitemap).toContain(`hreflang="en" href="${en}"`);
    }
  });

  it('describes the guide pages for crawlers without changing the version line', async () => {
    const fs = await import('node:fs/promises');
    for (const path of ['public/llms.txt', 'public/llm.txt']) {
      const summary = await fs.readFile(path, 'utf8');
      for (const page of GUIDE_PAGE_IDS) {
        expect(summary).toContain(`${SITE_URL}${publicPath('en', page)}`);
        expect(summary).toContain(`${SITE_URL}${publicPath('es', page)}`);
      }
      expect(summary).toContain('shipframe install --agents');
      expect(summary).toContain('npx shipframe install');
      expect(summary).toContain('shipframe upgrade');
      expect(summary).toContain('GitHub Issues');
    }
  });

  it('links the guide pages from the footer in each locale', () => {
    for (const [lang, content] of [
      ['en', EN],
      ['es', ES],
    ] as const) {
      const hrefs = content.footer.columns.flatMap((col) => col.links.map((link) => link.href));
      for (const page of GUIDE_PAGE_IDS) {
        expect(hrefs).toContain(publicPath(lang, page));
      }
    }
  });

  it('keeps guide page content complete and localized', () => {
    for (const [lang, content] of [
      ['en', EN],
      ['es', ES],
    ] as const) {
      const { quickstart, agents, compare } = content.pages;
      expect(quickstart.prompts).toHaveLength(3);
      expect(quickstart.steps.map((s) => s.code).join('\n')).toContain('--agents');
      expect(quickstart.trackersDesc).toContain('GitHub Issues');
      expect(agents.hosts.map((h) => h.id)).toEqual([
        'claude',
        'codex',
        'opencode',
        'hermes',
        'herdr',
        'chatgpt',
      ]);
      expect(agents.agentsMd.code).toContain('shipframe install --agents');
      expect(agents.agentsMd.tools).toEqual([
        'Cursor',
        'Gemini CLI',
        'GitHub Copilot',
        'Windsurf',
        'Cline',
      ]);
      expect(compare.tools.map((t) => t.name).slice(0, 3)).toEqual([
        'ShipFrame',
        'GitHub Spec Kit',
        'OpenSpec',
      ]);
      for (const row of compare.rows) {
        expect(row.values).toHaveLength(compare.tools.length);
      }
      for (const page of [quickstart, agents, compare]) {
        expect(page.seo.title.length).toBeGreaterThan(20);
        expect(page.seo.description.length).toBeGreaterThan(80);
        for (const link of page.next.links) {
          expect(link.href.startsWith(lang === 'es' ? '/es/' : '/')).toBe(true);
          if (lang === 'en') expect(link.href.startsWith('/es/')).toBe(false);
        }
      }
    }
    expect(ES.pages.quickstart.title).not.toBe(EN.pages.quickstart.title);
  });
});
