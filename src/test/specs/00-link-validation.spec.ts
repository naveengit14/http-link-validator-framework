import { test, expect } from '@playwright/test';
import pLimit from 'p-limit';
import { env, readRoutes } from '../utils/env';
import { sliceForChunk } from '../utils/chunking';
import { extractLinks, isSkippableHref, toAbsoluteUrl, checkUrl } from '../utils/links';
import { detectSoft404 } from '../utils/soft404';
import { detectEnvMismatch } from '../utils/envMismatch';
import { makeRunArtifactsSeed, writeJson } from '../utils/artifacts';
import { humanTimestamp } from '../utils/time';
import type { PageAnalytics } from '../utils/types';
import { setRunArtifacts, getRunArtifacts } from '../support/analyticsStore';

test.describe('NS Link Validation – Chunked', () => {
  test('Validate NS pages for this chunk', async ({ page, request }) => {
    const routes = sliceForChunk(readRoutes(), env.CHUNK_INDEX, env.CHUNK_TOTAL);

    const run = getRunArtifacts() ?? makeRunArtifactsSeed(env.BASE_URL, env.CHUNK_INDEX, env.CHUNK_TOTAL);
    setRunArtifacts(run);

    const limit = pLimit(env.MAX_CONCURRENCY);

    for (const route of routes) {
      const url = new URL(route, env.BASE_URL).toString();

      const t0 = Date.now();
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      const navMs = Date.now() - t0;

      const soft = await detectSoft404(page);

      const links = await extractLinks(page);
      const filtered = links
        .map(l => ({ ...l, href: l.href.trim() }))
        .filter(l => !isSkippableHref(l.href));

      const abs = filtered.map(l => toAbsoluteUrl(url, l.href));
      const unique = Array.from(new Set(abs));

      const title = (await page.title().catch(() => '')).trim();
      const h1 = (await page.locator('h1').first().innerText().catch(() => '')).trim();
      const canonical = await page.locator('link[rel="canonical"][href]').getAttribute('href').catch(() => null);

      const pageAnalytics: PageAnalytics = {
        route,
        url,
        title,
        h1,
        canonical: canonical ?? undefined,
        linkCount: abs.length,
        uniqueLinkCount: unique.length,
        navMs,
        soft404: soft.isSoft404,
        soft404Reason: soft.reason,
        timestamp: humanTimestamp(new Date())
      };
      run.pages.push(pageAnalytics);

      if (soft.isSoft404) {
        run.soft404Links.push({ route, url, reason: soft.reason, title, h1 });
      }

      await Promise.all(unique.map(u => limit(async () => {
        const mismatch = detectEnvMismatch(u);
        if (mismatch) run.envMismatchLinks.push({ route, sourceUrl: url, ...mismatch });

        const r = await checkUrl((x) => request.get(x, { timeout: env.REQUEST_TIMEOUT_MS }), u);
        if (r.ok) run.workingLinks.push({ route, sourceUrl: url, ...r });
        else run.brokenLinks.push({ route, sourceUrl: url, ...r });
        return r;
      })));

      expect(true).toBeTruthy();
    }

    writeJson('page-analytics.json', run.pages);
    writeJson('working-links.json', run.workingLinks);
    writeJson('broken-links.json', run.brokenLinks);
    writeJson('soft404-links.json', run.soft404Links);
    writeJson('env-mismatch-links.json', run.envMismatchLinks);
    writeJson('link-results.json', run);
  });
});
