import type { Page } from '@playwright/test';

export type LinkRef = { href: string; text?: string; tag: 'a' | 'area' | 'link'; isSvg?: boolean };

export type LinkCheckResult = {
  href: string;
  finalUrl?: string;
  status?: number;
  ok: boolean;
  redirected?: boolean;
  error?: string;
};

export async function extractLinks(page: Page): Promise<LinkRef[]> {
  return page.evaluate(() => {
    const out: LinkRef[] = [];
    const anchors = Array.from(document.querySelectorAll('a[href], area[href]')) as Array<HTMLAnchorElement | HTMLAreaElement>;
    for (const el of anchors) {
      const href = el.getAttribute('href') || '';
      if (!href) continue;
      out.push({ href, text: (el.textContent || '').trim(), tag: el.tagName.toLowerCase() as any });
    }
    const canon = document.querySelector('link[rel="canonical"][href]') as HTMLLinkElement | null;
    if (canon?.href) out.push({ href: canon.getAttribute('href') || canon.href, tag: 'link' });

    const svgAnchors = Array.from(document.querySelectorAll('svg a[href]')) as Array<SVGElement>;
    for (const el of svgAnchors) {
      const href = el.getAttribute('href') || '';
      if (!href) continue;
      out.push({ href, text: (el.textContent || '').trim(), tag: 'a', isSvg: true });
    }
    return out;
  });
}

export function isSkippableHref(href: string): boolean {
  const h = href.trim();
  return h === '' || h.startsWith('#') || h.startsWith('javascript:') || h.startsWith('mailto:') || h.startsWith('tel:');
}

export function toAbsoluteUrl(baseUrl: string, href: string): string {
  if (href.startsWith('//')) return new URL('https:' + href).toString();
  return new URL(href, baseUrl).toString();
}

export async function checkUrl(fetchFn: (url: string) => Promise<Response>, url: string): Promise<LinkCheckResult> {
  try {
    const res = await fetchFn(url);
    const status = res.status;
    const finalUrl = res.url;
    const ok = status >= 200 && status < 400;
    const redirected = finalUrl !== url;
    return { href: url, status, finalUrl, ok, redirected };
  } catch (e: any) {
    return { href: url, ok: false, error: e?.message ?? String(e) };
  }
}
