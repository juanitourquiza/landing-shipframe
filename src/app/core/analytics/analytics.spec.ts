import { outboundClick } from './analytics';

describe('outboundClick', () => {
  const origin = 'https://shipframe.hackeruna.com';

  it('describes GitHub repo links with their campaign', () => {
    expect(
      outboundClick(
        'https://github.com/juanitourquiza/shipframe?utm_source=landing&utm_campaign=hero',
        origin,
      ),
    ).toEqual({
      link_domain: 'github.com',
      link_url: 'https://github.com/juanitourquiza/shipframe',
      link_target: 'juanitourquiza/shipframe',
      utm_campaign: 'hero',
    });
  });

  it('labels npm links as npm', () => {
    expect(outboundClick('https://www.npmjs.com/package/shipframe', origin)?.['link_target']).toBe(
      'npm',
    );
  });

  it('ignores same-site, relative and unrelated links', () => {
    expect(outboundClick('/quickstart/', origin)).toBeNull();
    expect(outboundClick(`${origin}/es/`, origin)).toBeNull();
    expect(outboundClick('https://example.com/', origin)).toBeNull();
  });

  it('ignores malformed hrefs', () => {
    expect(outboundClick('http://[bad', origin)).toBeNull();
  });
});
