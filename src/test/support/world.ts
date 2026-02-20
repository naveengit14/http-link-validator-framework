import { setWorldConstructor, Before, After } from '@cucumber/cucumber';
import { chromium, type Browser, type Page } from '@playwright/test';
import { env } from '../utils/env';

class WorldImpl {
  browser?: Browser;
  page?: Page;
  currentPage?: any;
}

setWorldConstructor(WorldImpl);

export function getWorld(that: any): { page: Page } & any {
  if (!that.page) throw new Error('Playwright page not initialized for this scenario.');
  return that as any;
}

Before(async function () {
  this.browser = await chromium.launch();
  const ctx = await this.browser.newContext({ baseURL: env.BASE_URL });
  this.page = await ctx.newPage();
});

After(async function () {
  await this.page?.close().catch(() => {});
  await this.browser?.close().catch(() => {});
});
