import { Injectable, computed, signal } from '@angular/core';
import { Content } from './content.model';
import { EN } from './content.en';
import { ES } from './content.es';
import { Lang } from './content.model';
import { PageId, publicPath, routerPath } from '../pages';

const DICTIONARIES: Record<Lang, Content> = { en: EN, es: ES };

export const SUPPORTED_LANGS: Lang[] = ['en', 'es'];
export const DEFAULT_LANG: Lang = 'en';

export function isLang(value: string | null | undefined): value is Lang {
  return value === 'en' || value === 'es';
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(DEFAULT_LANG);
  /** The prerendered page currently shown (home or one of the guide pages). */
  readonly page = signal<PageId>('home');
  readonly content = computed<Content>(() => DICTIONARIES[this.lang()]);

  /** The "other" language, for the language toggle. */
  readonly otherLang = computed<Lang>(() => (this.lang() === 'en' ? 'es' : 'en'));

  /** Router path for a locale page. English is served at the root; Spanish at /es. */
  static pathFor(lang: Lang, page: PageId = 'home'): string {
    return routerPath(lang, page);
  }

  /** Router path for the current language's home. */
  readonly homePath = computed<string>(() => I18nService.pathFor(this.lang()));

  /** Router path for the same page in the other language (language toggle target). */
  readonly otherPath = computed<string>(() => I18nService.pathFor(this.otherLang(), this.page()));

  /** Public, trailing-slash href of a page in the current language (e.g. `/es/quickstart/`). */
  pageHref(page: PageId): string {
    return publicPath(this.lang(), page);
  }

  /** Same-page section href for the current localized route. */
  sectionPath(sectionId: string): string {
    return `${this.homePath()}#${sectionId}`;
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  setPage(page: PageId): void {
    this.page.set(page);
  }
}
