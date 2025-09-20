const { test, expect } = require('@playwright/test');
const { DeliveryChallanPage } = require('/Users/techpranee/Desktop/erp/pages/DC_page.js');

const challanData = {
  warehouseSearch: 'test', // <-- visible and easy to change
  name: 'sjhdkjsh',
  receipt: 'dkjhfk',
  vehicleNumber: 'sdjhfkjsh',
  driverName: 'shjdfjkhs',
  driverPhone: 'jhsdgfkjhsdk',
  trackingLink: 'sdjkfhjkshd',
  product: 'gemini PRO-',
  quantity: '2',
  length: '5',
  lengthUnit: 'foot ft',
  width: '3',
  widthUnit: 'foot ft',
  height: '4',
  heightUnit: 'foot ft'
};

test('DC-NEG-001: Cannot create Delivery Challan without items', async ({ page }) => {
  await page.goto('https://staging.erpz.in/delivery_challan');

  // Click Add button
  await page.getByRole('button', { name: 'Add' }).click();

  // Try to submit without adding any items
  await page.getByTestId('delivery_challan-submit-button').click();

  // Assert error message or validation appears
  await expect(page.locator('.MuiAlert-message')).toContainText('Please add at least one item');
});

test('DC-002: Add Delivery Challan with complete details', async ({ page }) => {
  const dc = new DeliveryChallanPage(page);
  await page.goto('https://staging.erpz.in/delivery_challan');

  await dc.createWithDetails(challanData);
  // Optionally, add assertions for success notification
});

test('DC-003: Delete Delivery Challan', async ({ page }) => {
  const dc = new DeliveryChallanPage(page);
  await dc.open();
  await dc.deleteFirstChallan();
});