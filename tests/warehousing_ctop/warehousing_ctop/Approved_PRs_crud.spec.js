const { test, expect } = require('@playwright/test');
const { ApprovedPRsPage } = require('/Users/techpranee/Desktop/erp/pages/ApprovedPRs_page.js');

const prDetails = {
  warehouse: 'sample',
  product1: 'gem',
  qty1: '3',
  product2: 'test',
  qty2: '1'
};
test('APR-001: Cannot create Approved PR with no details', async ({ page }) => {
  const apr = new ApprovedPRsPage(page);
  await page.goto('https://staging.erpz.in/approved-prs');
  await apr.createWithoutDetails();
});

test('APR-002: Create Approved PR with details', async ({ page }) => {
  const apr = new ApprovedPRsPage(page);
    await page.goto('https://staging.erpz.in/approved-prs');

  await apr.createWithDetails(prDetails);
});

test('APR-003: View Approved PR', async ({ page }) => {
  const apr = new ApprovedPRsPage(page);
  await page.goto('https://staging.erpz.in/approved-prs');
  await apr.viewSecondPR();
});

test('APR-004: Delete Approved PR', async ({ page }) => {
  const apr = new ApprovedPRsPage(page);
  await page.goto('https://staging.erpz.in/approved-prs');
  await apr.deletePRsInAllStates();
});



