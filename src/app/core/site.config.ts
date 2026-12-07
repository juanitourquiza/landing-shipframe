/** Single source of truth for site-wide constants (URLs, contact, commands). */
export const SITE = {
  url: 'https://shipframe.hackeruna.com',
  ogImage: 'https://shipframe.hackeruna.com/og-image.png',
  repo: 'https://github.com/juanitourquiza/shipframe',
  docs: 'https://github.com/juanitourquiza/shipframe#readme',
  releases: 'https://github.com/juanitourquiza/shipframe/releases',
  plugin: 'https://chatgpt.com/plugins/plugins_6a88e6256bb48191a343d39dace5e05c',
  license: 'https://github.com/juanitourquiza/shipframe/blob/main/LICENSE',
  version: '1.4.1',
  installCmd:
    'curl -fsSL https://raw.githubusercontent.com/juanitourquiza/shipframe/main/install.sh | bash',
  author: {
    name: 'hackeruna',
    url: 'https://hackeruna.com',
    email: 'j@hackeruna.com',
  },
} as const;

/** Placement of an outbound link, reported as `utm_campaign`. */
export type UtmCampaign =
  | 'header'
  | 'hero'
  | 'install'
  | 'faq'
  | 'cta'
  | 'footer'
  | 'quickstart'
  | 'compare'
  | 'agents'
  | 'demo-real-run';

const UTM_SOURCE = 'shipframe-landing';
const UTM_MEDIUM = 'referral';
const TRACKED_GITHUB_OWNER = '/juanitourquiza/';

/**
 * Adds landing-page UTM parameters to outbound links that point at the maintainer's GitHub
 * repositories (github.com/juanitourquiza/*) so GitHub traffic can attribute the referral.
 * Every other URL (relative paths, mailto:, third-party sites) is returned unchanged.
 */
export function withUtm(href: string, campaign: UtmCampaign): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== 'github.com' || !url.pathname.startsWith(TRACKED_GITHUB_OWNER)) {
    return href;
  }
  url.searchParams.set('utm_source', UTM_SOURCE);
  url.searchParams.set('utm_medium', UTM_MEDIUM);
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}
