import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Content, Lang } from '../i18n/content.model';
import { SITE } from '../site.config';
import { PageId, publicPath } from '../pages';

export const SITE_URL = SITE.url;
const OG_IMAGE = SITE.ogImage;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  /** English is served at the root; Spanish at /es/. Guide pages live below each locale. */
  private urlFor(lang: Lang, page: PageId = 'home'): string {
    return `${SITE_URL}${publicPath(lang, page)}`;
  }

  update(lang: Lang, content: Content, page: PageId = 'home'): void {
    const seo = page === 'home' ? content.seo : content.pages[page].seo;
    const url = this.urlFor(lang, page);

    this.title.setTitle(seo.title);
    this.document.documentElement.setAttribute('lang', lang);

    this.setName('description', seo.description);
    this.setName('keywords', seo.keywords);
    this.setName('author', 'hackeruna');
    this.setName('robots', 'index, follow, max-image-preview:large');

    // Open Graph
    this.setProperty('og:type', page === 'home' ? 'website' : 'article');
    this.setProperty('og:site_name', 'ShipFrame');
    this.setProperty('og:title', seo.title);
    this.setProperty('og:description', seo.description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', OG_IMAGE);
    this.setProperty('og:image:alt', seo.ogAlt);
    this.setProperty('og:locale', lang === 'es' ? 'es_ES' : 'en_US');
    this.setProperty('og:locale:alternate', lang === 'es' ? 'en_US' : 'es_ES');

    // Twitter
    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', seo.title);
    this.setName('twitter:description', seo.description);
    this.setName('twitter:image', OG_IMAGE);
    this.setName('twitter:image:alt', seo.ogAlt);

    this.setCanonical(url);
    this.setAlternates(page);
    this.setJsonLd(lang, content, page);
  }

  private setName(name: string, contentValue: string): void {
    this.meta.updateTag({ name, content: contentValue });
  }

  private setProperty(property: string, contentValue: string): void {
    this.meta.updateTag({ property, content: contentValue });
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setAlternates(page: PageId): void {
    this.document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());

    const alternates: { hreflang: string; href: string }[] = [
      { hreflang: 'en', href: this.urlFor('en', page) },
      { hreflang: 'es', href: this.urlFor('es', page) },
      { hreflang: 'x-default', href: this.urlFor('en', page) },
    ];

    for (const alt of alternates) {
      const link = this.document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', alt.hreflang);
      link.setAttribute('href', alt.href);
      this.document.head.appendChild(link);
    }
  }

  private setJsonLd(lang: Lang, content: Content, page: PageId): void {
    const url = this.urlFor(lang, 'home');

    const softwareApp = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'ShipFrame',
      description: content.seo.description,
      url,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux',
      softwareVersion: SITE.version,
      license: 'https://opensource.org/licenses/MIT',
      author: {
        '@type': 'Organization',
        name: SITE.author.name,
        url: SITE.author.url,
        email: SITE.author.email,
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      codeRepository: SITE.repo,
    };

    const faqPage = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: content.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };

    this.writeJsonLd('ld-app', softwareApp);

    if (page === 'home') {
      this.removeJsonLd('ld-page');
      this.writeJsonLd('ld-faq', faqPage);
      return;
    }

    // Guide pages describe themselves as a WebPage of the site; the FAQ lives on the home page.
    const pageSeo = content.pages[page].seo;
    this.removeJsonLd('ld-faq');
    this.writeJsonLd('ld-page', {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageSeo.title,
      description: pageSeo.description,
      url: this.urlFor(lang, page),
      inLanguage: lang,
      isPartOf: { '@type': 'WebSite', name: 'ShipFrame', url },
      about: { '@type': 'SoftwareApplication', name: 'ShipFrame', url },
    });
  }

  private removeJsonLd(id: string): void {
    this.document.getElementById(id)?.remove();
  }

  private writeJsonLd(id: string, data: unknown): void {
    let script = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
