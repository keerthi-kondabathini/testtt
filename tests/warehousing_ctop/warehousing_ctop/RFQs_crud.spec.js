const { test } = require('@playwright/test');
const { RFQsPage } = require('/Users/techpranee/Desktop/erp/pages/RFQs_page.js');
const rfqDetails = {
  supplier1: 'bheem',
  supplier2: 'kee',
  supplier2Full: 'keerthi enterprises',
  warehouse: 'copy',
  warehouseFull: 'Copy of a Copy of WH-',
  purchaserequest: 'PR/19-09-25/244',
  product1: 'gemini',
  qty1: '3',
  product2: 'hhh',
  product2Full: 'hhhf PRO-',
  qty2: '2'
};
test('RFQ-001: Cannot create RFQ with empty fields', async ({ page }) => {
  const rfq = new RFQsPage(page);
  await rfq.open();
  await rfq.createWithEmptyFields();
  // The test is successful if the app prevents saving RFQ with empty fields.
});

test('RFQ-002: Add new RFQ with details', async ({ page }) => {
  const rfq = new RFQsPage(page);
  await rfq.open();
  await rfq.createWithDetails(rfqDetails);
});

test('RFQ-003: View RFQ data', async ({ page }) => {
  const rfq = new RFQsPage(page);
  await rfq.open();
  await rfq.viewFirstRFQ();
});

test('RFQ-004: Delete RFQ by name', async ({ page }) => {
  const rfq = new RFQsPage(page);
  await rfq.open();
  await rfq.deleteRFQByName('RFQ-191');
});