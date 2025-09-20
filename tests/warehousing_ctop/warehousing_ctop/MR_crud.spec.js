const { test, expect } = require('@playwright/test');
const { MaterialRequestPage } = require('/Users/techpranee/Desktop/erp/pages/MR_page.js');

// MR-001: Create Material Request with only warehouse
test('MR-001: Create Material Request with only warehouse', async ({ page }) => {
  const mr = new MaterialRequestPage(page);
  await page.goto('https://staging.erpz.in/approved-mr');
  await mr.createMaterialRequestWithWarehouse();
});

// MR-002: Edit Material Request (add note and item)
test('MR-002: Edit Material Request with note and item', async ({ page }) => {
  const mr = new MaterialRequestPage(page);
  await page.goto('https://staging.erpz.in/approved-mr');
  await mr.editMaterialRequestWithNoteAndItem();
});

// MR-003: Add more item to Material Request
test('MR-003: Add more item to Material Request', async ({ page }) => {
  const mr = new MaterialRequestPage(page);
  await page.goto('https://staging.erpz.in/approved-mr');
  await mr.addMoreItemToMaterialRequest();
});

// MR-004: View Material Request
test('MR-004: View Material Request', async ({ page }) => {
  const mr = new MaterialRequestPage(page);
  await page.goto('https://staging.erpz.in/approved-mr');
  await mr.viewMaterialRequest();
});

// MR-005: Delete Material Request
test('MR-005: Delete Material Request', async ({ page }) => {
  const mr = new MaterialRequestPage(page);
  await page.goto('https://staging.erpz.in/approved-mr');
  await mr.deleteMaterialRequest();
});