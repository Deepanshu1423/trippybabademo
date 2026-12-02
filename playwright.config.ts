import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3000';
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000,
  fullyParallel: false,
  workers: 1,
  use: { baseURL, launchOptions: { channel: 'chrome' }, screenshot: 'only-on-failure', trace: 'retain-on-failure', storageState: { cookies: [], origins: [{ origin: new URL(baseURL).origin, localStorage: [{ name: 'trippybaba-welcome-seen', value: 'true' }] }] } },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile', use: { ...devices['iPhone 13'], browserName: 'chromium', defaultBrowserType: 'chromium' } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : { command: `${process.platform === 'win32' ? 'npm.cmd' : 'npm'} run dev`, url: baseURL, reuseExistingServer: true, timeout: 120000 },
});
