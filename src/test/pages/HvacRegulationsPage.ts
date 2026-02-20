import { expect, type Locator, type Page } from '@playwright/test';

export class HvacRegulationsPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/ns/hvac-regulations', { waitUntil: 'domcontentloaded' });
  }

  faqsSection(): Locator {
    return this.page
      .getByRole('heading', { name: /^FAQs$/i })
      .locator('xpath=ancestor::section[1] | xpath=ancestor::div[1]');
  }

  faqButtonByPrefix(prefix: string): Locator {
    return this.faqsSection()
      .getByRole('button', { name: new RegExp('^' + escapeRegExp(prefix), 'i') })
      .first();
  }

  async clickFaqByPrefix(prefix: string) {
    await expect(this.faqButtonByPrefix(prefix)).toBeVisible();
    try {
      const btn = this.faqButtonByPrefix(prefix);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
    } catch {
      const btn2 = this.faqButtonByPrefix(prefix);
      await expect(btn2).toBeVisible();
      await btn2.scrollIntoViewIfNeeded();
      await btn2.click();
    }
  }
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\]/g, '\$&');
}
