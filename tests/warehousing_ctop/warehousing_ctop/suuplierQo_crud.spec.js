const { test } = require('@playwright/test');
const { SupplierQuotePage } = require('/Users/techpranee/Desktop/erp/pages/supplierqo_page.js');


test('SQ-001: Cannot add Supplier Quote without details', async ({ page }) => {
  const sq = new SupplierQuotePage(page);
  await sq.open();
  await sq.createWithoutDetails();
  // The test is successful if the app prevents saving a quote with empty fields.
});

const quoteDetails = {
  warehouse: 'sample',
  warehouseSuggestion: 'sample warehousesample',
  rfq: 'RFQ-191'
};

test('SQ-002: Add Supplier Quote with details', async ({ page }) => {
  const sq = new SupplierQuotePage(page);
  await sq.open();
  await sq.createWithDetails(quoteDetails);
});

test('SQ-003: View Supplier Quote', async ({ page }) => {
  const sq = new SupplierQuotePage(page);
  await sq.open();
  await sq.viewFirstSupplierQuote();
});

test('SQ-004: Delete Supplier Quote', async ({ page }) => {
  const sq = new SupplierQuotePage(page);
  await sq.open();
  await sq.deleteFirstSupplierQuote();
});