const { test, expect } = require('@playwright/test');
const { ProductionReceiptsPage } = require('/Users/techpranee/Desktop/erp/pages/ProReceipts_page.js');
const receiptDetails = {
  warehouse: 'sa',
  product: 'pa',
  plannedQty: '3',
  producedQty: '2',
  acceptedQty: '5',
  receivedBy: 'srinivas',
  workOrder: 'sample pr'
};

test('PR-001: Cannot create Production Receipt without details', async ({ page }) => {
  const pr = new ProductionReceiptsPage(page);
  await page.goto('https://staging.erpz.in/production_receipt');
  await pr.createWithoutDetails();
});

test('PR-002: Create Production Receipt with details', async ({ page }) => {
  const pr = new ProductionReceiptsPage(page);
    await page.goto('https://staging.erpz.in/production_receipt');

  await pr.createWithDetails(receiptDetails);
});

test('PR-003: View Production Receipt', async ({ page }) => {
  const pr = new ProductionReceiptsPage(page);
  await page.goto('https://staging.erpz.in/production_receipt');
  await pr.viewSecondReceipt();
});

test('PR-004: Delete Production Receipt', async ({ page }) => {
  const pr = new ProductionReceiptsPage(page);
  await page.goto('https://staging.erpz.in/production_receipt');
  await pr.deleteFirstReceipt();
});

