import { test } from '@playwright/test';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { env } from '../utils/env';
import { toPageAnalyticsHtml } from '../utils/pageAnalyticsHtml';
import { getRunArtifacts } from '../support/analyticsStore';
import { ensureArtifactsDir } from '../utils/artifacts';

test('📊 Page Analytics HTML Attachment', async ({}, testInfo) => {
  const run = getRunArtifacts();

  if (!run || run.pages.length === 0) {
    await testInfo.attach('page-analytics-report.html (skipped)', {
      body: 'page-analytics.json not found, skipping HTML',
      contentType: 'text/plain'
    });
    return;
  }

  ensureArtifactsDir();
  const html = toPageAnalyticsHtml(run.pages, {
    baseUrl: env.BASE_URL,
    generatedAt: run.generatedAt,
    chunkIndex: run.chunkIndex,
    chunkTotal: run.chunkTotal
  });

  const outPath = path.join(process.cwd(), 'artifacts', 'page-analytics-report.html');
  fs.writeFileSync(outPath, html, 'utf-8');

  await testInfo.attach('page-analytics-report.html', {
    path: outPath,
    contentType: 'text/html'
  });
});
