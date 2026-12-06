import { Type } from '@angular/core';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nService } from '../core/i18n/i18n.service';
import { Agents } from '../pages/agents/agents';
import { Compare } from '../pages/compare/compare';
import { Quickstart } from '../pages/quickstart/quickstart';
import { CtaComponent } from '../sections/cta';
import { FaqComponent } from '../sections/faq';
import { HeroComponent } from '../sections/hero';
import { InstallComponent } from '../sections/install';
import { FooterComponent } from './footer';
import { HeaderComponent } from './header';

const COMPONENTS: Type<unknown>[] = [
  HeaderComponent,
  FooterComponent,
  HeroComponent,
  InstallComponent,
  FaqComponent,
  CtaComponent,
  Quickstart,
  Agents,
  Compare,
];

describe('outbound GitHub links', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe(): void {
          return;
        }
        disconnect(): void {
          return;
        }
        unobserve(): void {
          return;
        }
      },
    );
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.unstubAllGlobals();
  });

  for (const lang of ['en', 'es'] as const) {
    it(`carry landing UTM parameters on every rendered component (${lang})`, () => {
      TestBed.inject(I18nService).setLang(lang);
      let tracked = 0;
      for (const component of COMPONENTS) {
        const fixture = TestBed.createComponent(component);
        fixture.detectChanges();
        const anchors = fixture.nativeElement.querySelectorAll(
          'a[href*="github.com/juanitourquiza"]',
        ) as NodeListOf<HTMLAnchorElement>;
        for (const anchor of anchors) {
          const url = new URL(anchor.href);
          expect(url.searchParams.get('utm_source'), anchor.href).toBe('shipframe-landing');
          expect(url.searchParams.get('utm_medium')).toBe('referral');
          expect(url.searchParams.get('utm_campaign')).toBeTruthy();
          tracked++;
        }
        fixture.destroy();
      }
      expect(tracked).toBeGreaterThan(8);
    });
  }

  it('links the guide pages from the header in the active language', () => {
    const i18n = TestBed.inject(I18nService);
    i18n.setLang('es');
    i18n.setPage('agents');
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    const nav = fixture.nativeElement.querySelector('nav') as HTMLElement;
    const current = nav.querySelector('[aria-current="page"]') as HTMLAnchorElement;
    expect(current.getAttribute('href')).toBe('/es/agents/');
    expect(nav.querySelector('a[href="/es/quickstart/"]')).toBeTruthy();
    expect(nav.querySelector('a[href="/es/compare/"]')).toBeTruthy();
  });
});
