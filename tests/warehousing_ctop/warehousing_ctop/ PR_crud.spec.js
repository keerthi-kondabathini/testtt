const { test, expect } = require('@playwright/test');
const { PurchaseRequestPage } = require('/Users/techpranee/Desktop/erp/pages/PRpage.js');

// PR-001: Create Purchase Request
test('PR-001: Create Purchase Request', async ({ page }) => {
  const pr = new PurchaseRequestPage(page);
  await page.goto('https://staging.erpz.in/prs');
  await pr.createPurchaseRequest();
});

// PR-002: Edit Purchase Request
test('PR-002: Edit Purchase Request', async ({ page }) => {
  const pr = new PurchaseRequestPage(page);
  await page.goto('https://staging.erpz.in/prs');
  await pr.editPurchaseRequest();
});

// PR-003: Delete Purchase Request in All States
test('PR-003: Delete Purchase Request in All States', async ({ page }) => {
  const pr = new PurchaseRequestPage(page);
  await page.goto('https://staging.erpz.in/prs');
  const result = await pr.deletePurchaseRequestInAllStates();
  expect(result).toBeTruthy();
});