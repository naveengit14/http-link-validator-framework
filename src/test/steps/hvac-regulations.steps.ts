import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { HvacRegulationsPage } from '../pages/HvacRegulationsPage';
import { getWorld } from '../support/world';

Given('I open the {string} page', async function (name: string) {
  const { page } = getWorld(this);
  if (name.toLowerCase().includes('hvac')) {
    const p = new HvacRegulationsPage(page);
    await p.goto();
    this.currentPage = p;
    return;
  }
  throw new Error(`Unknown page: ${name}`);
});

When('I expand FAQ items:', async function (dataTable) {
  const p: HvacRegulationsPage = this.currentPage;
  for (const row of dataTable.hashes()) {
    await p.clickFaqByPrefix(row.prefix);
  }
});

Then('I should see the FAQs section', async function () {
  const p: HvacRegulationsPage = this.currentPage;
  await expect(p.faqsSection()).toBeVisible();
});
