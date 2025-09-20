// Refactored GRN_crud.spec.js into individual test cases for better isolation.
// Each test focuses on a single action (Create, Edit, View, Delete) to improve maintainability and debugging.

const { test, expect } = require('@playwright/test');
const { GRNPage } = require('/Users/techpranee/Desktop/erp/pages/grn_page.js');

const BASE_URL = process.env.API_BASE_URL || process.env.apiBaseURL || 'https://your-api-base';


// GRN-001: Create GRN without PO (validation)
test('GRN-001: Create GRN without PO (validation)', async ({ page }) => {
  const grn = new GRNPage(page);
  await page.goto('https://staging.erpz.in/grn');  // Assuming login is handled separately
 await page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByTestId('testid-autocomplete-warehouse').click();
  await page.getByRole('option', { name: 'Test Warehouse' }).click();
  await page.getByRole('button', { name: 'Continue to Items Received' }).click();
  await expect(page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Purchase order is required when type is "purchase"');
});

// Update GRN-002 in GRN_crud.spec.js to use the new editGRNWithQC method.

test('GRN-002: Edit GRN with QC', async ({ page }) => {
  const grn = new GRNPage(page);
  await grn.editGRNWithQC();
});

// GRN-003: View GRN
test('GRN-003: View GRN', async ({ page }) => {
  const grn = new GRNPage(page);
    await page.goto('https://staging.erpz.in/grn');

  await grn.viewGRN();
});

// Update GRN-004 in GRN_crud.spec.js to use the new deleteGRNInDraft method.

test('GRN-004: Delete GRN in draft state', async ({ page }) => {
  const grn = new GRNPage(page);
      await page.goto('https://staging.erpz.in/grn');

  await grn.deleteGRNInDraft();
});

// Add new tests in GRN_crud.spec.js for deleting GRNs in different states.

test('GRN-105: Delete GRN in QC pending state', async ({ page }) => {
  const grn = new GRNPage(page);
        await page.goto('https://staging.erpz.in/grn');

  await grn.deleteGRNInState(grn.qcPendingTab, 'Select row [GRN_ROW_NAME_FOR_QC_PENDING]');
});

test('GRN-106: Delete GRN in QC skipped state', async ({ page }) => {
  const grn = new GRNPage(page);
        await page.goto('https://staging.erpz.in/grn');

  await grn.deleteGRNInState(grn.qcSkippedTab, 'Select row [GRN_ROW_NAME_FOR_QC_SKIPPED]');
});

test('GRN-107: Delete GRN in QC completed state', async ({ page }) => {
  const grn = new GRNPage(page);
        await page.goto('https://staging.erpz.in/grn');

  await grn.deleteGRNInState(grn.qcCompletedTab, 'Select row [GRN_ROW_NAME_FOR_QC_COMPLETED]');
});

test('GRN-108: Delete GRN in Accepted state', async ({ page }) => {
  const grn = new GRNPage(page);
        await page.goto('https://staging.erpz.in/grn');

  await grn.deleteGRNInState(grn.acceptedTab, 'Select row [GRN_ROW_NAME_FOR_ACCEPTED]');
});


test('GRN-109: Delete GRN in Completed state', async ({ page }) => {
  const grn = new GRNPage(page);
  await page.goto('https://staging.erpz.in/grn');
  await grn.deleteGRNInState(grn.completedTab, 'Select row [GRN_ROW_NAME_FOR_COMPLETED]');
});

test('GRN-110: Delete GRN in Cancelled state', async ({ page }) => {
  const grn = new GRNPage(page);
        await page.goto('https://staging.erpz.in/grn');

  await grn.deleteGRNInState(grn.cancelledTab, 'Select row [GRN_ROW_NAME_FOR_CANCELLED]');
});






// GRN-005: Create GRN with all details
test('GRN-005: Create GRN with all details', async ({ page }) => {
  const grn = new GRNPage(page);
    await page.goto('https://staging.erpz.in/grn');

  await grn.createFullGRN();
});


