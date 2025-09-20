const { chromium } = require('playwright');

module.exports = async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 700 }); // for debugging
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://staging.erpz.in/login');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox', { name: 'Email' }).fill('srinivas@yopmail.com');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox', { name: 'Password' }).fill('password');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForURL('https://staging.erpz.in/dashboard', { timeout: 30000 });

  // Save storage state into the file.
  await context.storageState({ path: 'storageState.json' });
};
