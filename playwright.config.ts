import { defineConfig } from '@playwright/test';
import * as path from 'path';
import { env } from './src/test/utils/env';

export default defineConfig({
  testDir: path.join(__dirname, 'src/test/specs'),
  timeout: 60_000,
  expect: { timeout: 15_000 },
  retries: 0,
  workers: 2,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: env.BASE_URL,
    actionTimeout: 15_000,
    navigationTimeout: env.REQUEST_TIMEOUT_MS,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  outputDir: 'test-results'
});
