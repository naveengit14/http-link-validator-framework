import type { Page } from '@playwright/test';
import { env } from './env';

export type Soft404Signal = { isSoft404: boolean; reason?: string };

export async function detectSoft404(page: Page): Promise<Soft404Signal> {
  const title = (await page.title()).trim();
  if (env.SOFT404_TITLE_REGEX.test(title)) return { isSoft404: true, reason: `title matched: "${title}"` };

  const bodyText = await page.locator('body').innerText().catch(() => '');
  if (env.SOFT404_BODY_REGEX.test(bodyText)) return { isSoft404: true, reason: 'body matched soft404 pattern' };

  const h1 = (await page.locator('h1').first().innerText().catch(() => '')).trim();
  if (/not found|404/i.test(h1)) return { isSoft404: true, reason: `h1 matched: "${h1}"` };

  return { isSoft404: false };
}
