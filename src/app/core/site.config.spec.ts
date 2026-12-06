import { describe, expect, it } from 'vitest';
import { SITE, withUtm } from './site.config';

describe('withUtm', () => {
  it('tags links to the maintainer GitHub repositories with the landing campaign', () => {
    const url = new URL(withUtm(SITE.repo, 'hero'));
    expect(url.origin + url.pathname).toBe(SITE.repo);
    expect(url.searchParams.get('utm_source')).toBe('shipframe-landing');
    expect(url.searchParams.get('utm_medium')).toBe('referral');
    expect(url.searchParams.get('utm_campaign')).toBe('hero');
  });

  it('keeps fragments after the query string', () => {
    expect(withUtm(SITE.docs, 'cta')).toBe(
      'https://github.com/juanitourquiza/shipframe?utm_source=shipframe-landing&utm_medium=referral&utm_campaign=cta#readme',
    );
  });

  it('is idempotent for already-tagged links', () => {
    const once = withUtm(SITE.releases, 'footer');
    expect(withUtm(once, 'footer')).toBe(once);
  });

  it('leaves other destinations untouched', () => {
    for (const href of [
      '/quickstart/',
      '#install',
      'mailto:j@hackeruna.com',
      SITE.plugin,
      'https://github.com/github/spec-kit',
      'https://raw.githubusercontent.com/juanitourquiza/shipframe/main/install.sh',
    ]) {
      expect(withUtm(href, 'footer')).toBe(href);
    }
  });
});
