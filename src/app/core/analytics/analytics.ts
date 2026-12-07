import { DOCUMENT, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type AnalyticsParams = Record<string, string | number | boolean>;

type DataLayerWindow = Window & { dataLayer?: unknown[] };

/** Hosts whose clicks count as adoption signals (repo, package, tap, demo). */
const OUTBOUND_HOSTS = ['github.com', 'www.npmjs.com', 'npmjs.com'];

/**
 * Describes a click on a link as an `outbound_click` event, or returns null for
 * same-site and unrelated links. Pure so it can be unit-tested without a DOM.
 */
export function outboundClick(href: string, origin: string): AnalyticsParams | null {
  let url: URL;
  try {
    url = new URL(href, origin);
  } catch {
    return null;
  }
  if (url.origin === origin || !OUTBOUND_HOSTS.includes(url.hostname)) return null;
  const [owner = '', repo = ''] = url.pathname.split('/').filter(Boolean);
  return {
    link_domain: url.hostname,
    link_url: `${url.origin}${url.pathname}`,
    link_target: url.hostname.endsWith('npmjs.com') ? 'npm' : repo ? `${owner}/${repo}` : owner,
    utm_campaign: url.searchParams.get('utm_campaign') ?? '',
  };
}

/**
 * Pushes anonymous, aggregate events to Google Tag Manager's `dataLayer`. Nothing is
 * pushed during prerendering or when GTM is blocked (no `dataLayer`).
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private listening = false;
  private readonly playedVideos = new WeakSet<HTMLMediaElement>();

  track(event: string, params: AnalyticsParams = {}): void {
    if (!this.isBrowser) return;
    const win = this.document.defaultView as DataLayerWindow | null;
    if (!win || !Array.isArray(win.dataLayer)) return;
    win.dataLayer.push({ event, ...params });
  }

  /** Delegated listeners: outbound link clicks and the first play of each demo video. */
  listen(): void {
    if (!this.isBrowser || this.listening) return;
    this.listening = true;
    const win = this.document.defaultView;
    if (!win) return;

    this.document.addEventListener(
      'click',
      (e) => {
        const anchor = (e.target as Element | null)?.closest?.('a[href]');
        if (!anchor) return;
        const params = outboundClick(anchor.getAttribute('href') ?? '', win.location.origin);
        if (params) this.track('outbound_click', params);
      },
      { capture: true },
    );

    this.document.addEventListener(
      'play',
      (e) => {
        const video = e.target;
        if (!(video instanceof HTMLMediaElement) || this.playedVideos.has(video)) return;
        this.playedVideos.add(video);
        const src = video.currentSrc || video.querySelector('source')?.getAttribute('src') || '';
        this.track('demo_play', { video: src.split('/').pop() ?? src });
      },
      { capture: true },
    );
  }
}
