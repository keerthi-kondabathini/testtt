const { test } = require('@playwright/test');
const { PaymentReqPage } = require('/Users/techpranee/Desktop/erp/pages/payementreq_page.js');

test('PAYREQ-001: Cannot create Payment Request without details', async ({ page }) => {
  const payreq = new PaymentReqPage(page);
  await payreq.open();
  await payreq.createWithoutDetails();
  // The test is successful if the app prevents saving a payment request with empty fields.
});
const paymentReqDetails = {
  supplier: 'keerthi',
  invoice: 'invoice1',
  billSupplier: 'bheem',
  placeOfSupply: 'hyderabad',
  billStatus: 'success',
  billStatusEnum: 'bill',
  subTotal: '950',
  total: '1000',
  discount: '2',   
  notes: 'hii',
  dueAmount: '500',
  paymentMade: 'neogen',
  account: 'praneeth',
  billAmount: '200',
  paymentAmount: '1000',
  paymentMode: 'upi'
};

test('PAYREQ-002: Create Payment Request with details', async ({ page }) => {
  const payreq = new PaymentReqPage(page);
  await payreq.open();
  await payreq.createWithDetails(paymentReqDetails);
});

test('PAYREQ-003: View Payment Request by number', async ({ page }) => {
  const payreq = new PaymentReqPage(page);
  await payreq.open();
  await payreq.viewPaymentRequest('PR-020');
});

test('PAYREQ-004: Delete Payment Request by number', async ({ page }) => {
  const payreq = new PaymentReqPage(page);
  await payreq.open();
  await payreq.deletePaymentRequest('PR-020');
});

