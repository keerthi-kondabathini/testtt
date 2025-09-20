const { test } = require('@playwright/test');
const { PurchaseOrderPage } = require('/Users/techpranee/Desktop/erp/pages/po_crud.js');

test('PO-001: Cannot create Purchase Order without details', async ({ page }) => {
  const po = new PurchaseOrderPage(page);
  await po.open();
  await po.createWithoutDetails();
  // The test is successful if the app prevents saving a PO with empty fields.
});


const poDetails = {

  warehouse: 'dummy1',
  supplier: 'keerthi enterprises',
  purchase_req: 'PR/19-09-25/244',
  shippingAddress: 'M/s',
  shippingAddressOption: 'M/s windstream,Rangareddy(',
  billingAddress: 'konka',
  billingAddressSuggestion: 'Konkan DivisionKonkan',
  transitInsuranceOption: 'Self'
};


test('PO-002: Create Purchase Order with all details', async ({ page }) => {
  const po = new PurchaseOrderPage(page);
  await po.open();
  await po.createWithDetails(poDetails);
});


test('PO-003: View Purchase Order by number', async ({ page }) => {
  const po = new PurchaseOrderPage(page);
  await po.open();
  await po.viewPO('PO/25-26/241');
});


test('PO-004: Delete Purchase Order by number', async ({ page }) => {
  const po = new PurchaseOrderPage(page);
  await po.open();
  await po.deletePO('PO/25-26/241');
});

