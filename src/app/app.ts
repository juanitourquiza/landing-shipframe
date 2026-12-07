import { Component, DOCUMENT, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import { I18nService, isLang } from './core/i18n/i18n.service';
import { SeoService } from './core/seo/seo.service';
import { ThemeService } from './core/theme/theme.service';
import { AnalyticsService } from './core/analytics/analytics';
import { isPageId } from './core/pages';
import { HeaderComponent } from './layout/header';
import { FooterComponent } from './layout/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly i18n = inject(I18nService);
  private readonly seo = inject(SeoService);
  private readonly theme = inject(ThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly analytics = inject(AnalyticsService);

  constructor() {
    this.theme.init();
    this.analytics.listen();

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.syncFromRoute();
        this.trackPageView(event.urlAfterRedirects);
      });
  }

  private syncFromRoute(): void {
    let route = this.route;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const lang = route.snapshot.data['lang'];
    const pageData = route.snapshot.data['page'];
    const page = isPageId(pageData) ? pageData : 'home';
    if (isLang(lang)) {
      this.i18n.setLang(lang);
      this.i18n.setPage(page);
      this.seo.update(lang, this.i18n.content(), page);
    }
  }

  private firstNavigation = true;

  /**
   * Google Tag Manager records the first page load itself. In-app navigations (EN/ES
   * pages, guides) push a `virtual_page_view` so a GTM trigger can count them too.
   * Runs only in the browser: prerendering has no `window.dataLayer`.
   */
  private trackPageView(path: string): void {
    if (this.firstNavigation) {
      this.firstNavigation = false;
      return;
    }
    this.analytics.track('virtual_page_view', {
      page_path: path,
      page_location: this.document.defaultView?.location.href ?? path,
      page_title: this.document.title,
    });
  }

  /**
   * The skip link points at `#main` on the current page. Handle it in-page so guide pages
   * (served at `/quickstart/` etc.) never navigate away; the href remains the no-JS fallback.
   */
  protected skipToMain(event: Event): void {
    const main = this.document.getElementById('main');
    if (!main) return;
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  }
}
