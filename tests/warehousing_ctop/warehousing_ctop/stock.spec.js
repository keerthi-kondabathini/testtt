// tests/stock.spec.js
// CommonJS + POM + storageState.json approach
// Assumes playwright.config.js has baseURL=https://staging.erpz.in and storageState set

const { test, expect } = require('@playwright/test');
const { StockPage } = require('/Users/techpranee/Desktop/erp/pages/stock_page.js');
// const { GRNPage } = require('/Users/techpranee/Desktop/erp/tests/demo/GRNPage.js');
// const { IssuePage } = require('../pages/IssuePage');
// const { ReturnPage } = require('../pages/ReturnPage');

const ITEM_CODE = process.env.STOCK_ITEM || 'ITEM-001';
const WAREHOUSE = process.env.WAREHOUSE || 'WH-001';

// Small helper
function randomInt(min, max) {
  const lo = Math.ceil(min), hi = Math.floor(max);
  return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

// ---------------- ST-001 / ST-002 / ST-003 stay as is ----------------

test('ST-001 View Stock Levels', async ({ page }) => {
  const stock = new StockPage(page);
  await page.goto('https://staging.erpz.in/stocks');
  await page.waitForTimeout(2000);
  await expect(stock.table).toBeVisible();
});

test('ST-002 Search via Product autocomplete', async ({ page }) => {
  const stock = new StockPage(page);
  await page.goto('https://staging.erpz.in/stocks');
    await page.waitForTimeout(2000);


  await stock.searchProductViaAutocomplete({
    query: 'pain',
    optionToPick: 'paint brush PRO-',
  });
  await expect(stock.tableBody).toContainText('paint brush');
});

test('ST-003 Filter Stock by Warehouse ', async ({ page }) => {
  const stock = new StockPage(page);
  await page.goto('https://staging.erpz.in/stocks');
  await page.waitForTimeout(1000);

  await stock.filterByWarehouseAutocomplete({
    fromLabel: 'Product',
    toLabel: 'Warehouse',
    query: 'dummy1',
    optionToPick: 'dummy1',
  });

  await expect(stock.tableBody).toContainText('dummy1');
});

// ---------------- ST-004 Export ----------------


// ---------------- ST-005 Low Stock ----------------
test('ST-004 Low Stock', async ({ page }) => {
  const stock = new StockPage(page);
  await page.goto('https://staging.erpz.in/stocks');
  await page.waitForTimeout(2000);

  // Filter by Alerts
  await page.getByRole('combobox').filter({ hasText: /^Product$/ }).click();
  await page.getByRole('dialog').getByText('Alerts').click();
  await page.getByRole('button', { name: 'Select Alerts' }).click();
  await page.getByRole('option', { name: 'LOW STOCK' }).click();

  // Assert that low stock is visible in the table (e.g., in the alerts column)
  await expect(stock.tableBody).toContainText('LOW STOCK');
});
// ---------------- ST-005Export ----------------

// test('ST-005: Export Stock Report in Different Formats', async ({ page }) => {
//   const stock = new StockPage(page);
//   await page.goto('https://staging.erpz.in/stocks');
//     await page.waitForTimeout(2000);

//   // ... add login steps here if needed ...

//   const formats = ['Excel (.xlsx)'];
//   for (const format of formats) {
//     const { download, expectedMessage } = await stock.exportInFormat(format);
//     await expect(page.getByText(expectedMessage)).toBeVisible();

//   }
// });
// ---------------- ST-006 Negative Stock ----------------

// test.skip('ST-006 Negative Stock Prevention', async ({ page }) => {
//   const stock = new StockPage(page);
//   await stock.open();
//   const issue = new IssuePage(page);
//   await issue.issue({ item: ITEM_CODE, qty: 9_999_999, warehouse: WAREHOUSE });
//   const blocked = await issue.errorToast.isVisible().catch(() => false);
//   expect(blocked).toBeTruthy();
// });

// ---------------- Numeric filters (new, dynamic like Warehouses) ----------------

// const NUMERIC_FILTERS = [
//   { label: 'In hand',     headerRegex: 'In hand',      min: 0, max: 1000 },
//   { label: 'Rejected',    headerRegex: 'Rejected',     min: 0, max: 500  },
//   { label: 'In transit',  headerRegex: 'In transit', min: 0, max: 500  },
//   { label: 'Open demand', headerRegex: 'Open demand',     min: 0, max: 1500 },
//   { label: 'Wip',         headerRegex: 'WIP',      min: 0, max: 1500 },
// ];

// test.describe('ST-007..011 Numeric Filters (top 10 > and < threshold)', () => {
//   for (const f of NUMERIC_FILTERS) {
//     test(`Numeric filter: ${f.label}`, async ({ page }) => {
//       const stock = new StockPage(page);
//         await page.goto('https://staging.erpz.in/stocks');

//       await stock.open();

//       const threshold = randomInt(f.min, f.max);
//       const { greater, less, usedColumnIndex } = await stock.numericFilterTop10({
//         label: f.label,
//         headerRegex: f.headerRegex,
//         threshold,
//       });

//       console.log(`\n[${f.label}] threshold=${threshold}, column=${usedColumnIndex}`);
//       console.log('> greater:', greater.map(r => `${r.product}=${r.value}`));
//       console.log('< less   :', less.map(r => `${r.product}=${r.value}`));

//       expect(greater.length + less.length).toBeGreaterThan(0);
//     });
//   }
// });