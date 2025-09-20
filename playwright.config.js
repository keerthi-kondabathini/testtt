// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',                  // Folder where your tests are
  fullyParallel: true,                 // Run tests in parallel
  retries: 3,                         // Retry failed tests once
  reporter: [['html', { open: 'never' }], ['list']],  // HTML and list reporters
  globalSetup: require.resolve('/Users/techpranee/Desktop/erp/setup/global-setup.js'),  // Global setup script path
  globalTeardown: require.resolve('/Users/techpranee/Desktop/erp/setup/global-teardown .js'),  // Global teardown script path
  use: {
    baseURL: 'https://staging.erpz.in/login',   // Replace with your ERP app URL
    storageState: 'storageState.json',     // Reuse logged-in session saved by global-setup
    browserName: 'chromium',
    headless: true,   
    slowMo:700,                    // Set to true to run without UI
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
        trace: 'retain-on-failure',

  },
  projects: [
    { name: 'chromium', use: ['Desktop Chrome' ]},
    // Add these if you want cross-browser too:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    // Mobile responsiveness:
    // { name: 'mobile-safari', use: { ...devices['iPhone 14 Pro'] } },
  ],
});
