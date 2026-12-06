import { describe, expect, it } from 'vitest';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  it('keeps section anchors on the active localized route', () => {
    const service = new I18nService();

    expect(service.sectionPath('install')).toBe('/#install');

    service.setLang('es');

    expect(service.sectionPath('install')).toBe('/es#install');
    expect(service.sectionPath('faq')).toBe('/es#faq');
  });
});

describe('I18nService page paths', () => {
  it('keeps the language toggle on the same guide page', () => {
    const service = new I18nService();
    service.setPage('quickstart');
    expect(service.otherPath()).toBe('/es/quickstart');
    expect(service.pageHref('compare')).toBe('/compare/');

    service.setLang('es');
    expect(service.otherPath()).toBe('/quickstart');
    expect(service.pageHref('compare')).toBe('/es/compare/');
    expect(service.sectionPath('install')).toBe('/es#install');
  });
});
