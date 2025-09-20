const { test, expect } = require('@playwright/test');
const { SupplierPage } = require('/Users/techpranee/Desktop/erp/pages/supplier.js');

test('SUP-001: Cannot add Supplier without details', async ({ page }) => {
  const supplier = new SupplierPage(page);
  await supplier.open();
  await supplier.createWithoutDetails();
});

const supplierDetails = {
  name: 'bheem',
  email: 'bheem@gamil.com',
  phone: '8387927937',
  companyName: 'bheemgroups',
  legalName: 'bheem',
  altPhone: '7763427937',
  pan: 'HLNPK7370B',
  bankAccountHolder: 'BHEEM',
  bankName: 'SBI',
  accountNumber: '23648476238679',
  ifsc: '3984737',
  website: 'https://www.instagram.com/bheem',
  salutation: 'Mr',
  firstname: 'jai',
  lastname: 'bheem',
  peoplePhone: '3764827394',
  bankAccountHolder2: 'bheem',
  bankName2: 'Union bank of india',
  accountNumber2: '1000100010001011',
  ifsc2: '23121'
};

test('SUP-002: Add Supplier with details', async ({ page }) => {
  const supplier = new SupplierPage(page);
  await supplier.open();
  await supplier.createWithDetails(supplierDetails);
});

test('SUP-003: View Supplier data', async ({ page }) => {
  const supplier = new SupplierPage(page);
  await supplier.open();
  await supplier.viewFirstSupplier();
});

test('SUP-004: Delete Supplier by name', async ({ page }) => {
  const supplier = new SupplierPage(page);
  await supplier.open();
  await supplier.deleteSupplierByName('bheem', 'bheem3@email.com');
});
