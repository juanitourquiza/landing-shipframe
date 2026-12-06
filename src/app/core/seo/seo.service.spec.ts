import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { EN } from '../i18n/content.en';
import { ES } from '../i18n/content.es';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  afterEach(() => TestBed.resetTestingModule());

  const head = () => TestBed.inject(DOCUMENT).head;
  const attr = (selector: string, name = 'href') =>
    head().querySelector(selector)?.getAttribute(name);

  it('publishes page-specific canonical, hreflang and Open Graph tags for guide pages', () => {
    const seo = TestBed.inject(SeoService);
    seo.update('es', ES, 'quickstart');

    expect(TestBed.inject(DOCUMENT).title).toBe(ES.pages.quickstart.seo.title);
    expect(attr('link[rel="canonical"]')).toBe('https://shipframe.hackeruna.com/es/quickstart/');
    expect(attr('link[hreflang="en"]')).toBe('https://shipframe.hackeruna.com/quickstart/');
    expect(attr('link[hreflang="es"]')).toBe('https://shipframe.hackeruna.com/es/quickstart/');
    expect(attr('link[hreflang="x-default"]')).toBe('https://shipframe.hackeruna.com/quickstart/');
    expect(attr('meta[property="og:url"]', 'content')).toBe(
      'https://shipframe.hackeruna.com/es/quickstart/',
    );
    expect(attr('meta[name="description"]', 'content')).toBe(ES.pages.quickstart.seo.description);
    expect(head().querySelector('#ld-faq')).toBeNull();
    expect(head().querySelector('#ld-page')?.textContent).toContain('/es/quickstart/');
  });

  it('restores the home metadata and FAQ structured data on the home page', () => {
    const seo = TestBed.inject(SeoService);
    seo.update('en', EN, 'compare');
    seo.update('en', EN);

    expect(attr('link[rel="canonical"]')).toBe('https://shipframe.hackeruna.com/');
    expect(head().querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3);
    expect(head().querySelector('#ld-faq')).toBeTruthy();
    expect(head().querySelector('#ld-page')).toBeNull();
  });
});
