const { test, expect } = require('@playwright/test');
const { StockAuditPage } = require('/Users/techpranee/Desktop/erp/pages/stockaudit.js');

const BASE_URL = process.env.API_BASE_URL || 'https://your-api-base';

let saId;

// SA-001: Create Stock Audit
// SA-021: Create Stock Audit with Warehouse and Schedule Date
test('SA-001: Create Stock Audit with Warehouse and Schedule Date', async ({ page }) => {
  const sa = new StockAuditPage(page);
  await page.goto('https://staging.erpz.in/stock_audit');
  const result = await sa.createStockAuditWithWarehouseAndDate();
  expect(result).toBeTruthy();
});



// Add a new test case in stock_audit_crud.spec.js

test('SA-002: View Stock Data by Type', async ({ page }) => {
  const sa = new StockAuditPage(page);
  await page.goto('https://staging.erpz.in/stock_audit');
  const result = await sa.viewStockDataByType();
  expect(result).toBeTruthy();
});

test('SA-003: Delete Stock Audit in All States', async ({ page }) => {
  const sa = new StockAuditPage(page);
  await page.goto('https://staging.erpz.in/stock_audit');
  const result = await sa.deleteStockAuditInAllStates();
  expect(result).toBeTruthy();
});

// SA-004: Delete Stock Audit
// test('SA-004: Delete Stock Audit', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isDeleted = await sa.deleteStockAudit();
//   expect(isDeleted).toBeTruthy();
// });

// // SA-005: Validate Stock Audit Data
// test('SA-005: Validate Stock Audit Data', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isValid = await sa.validateStockAuditData();
//   expect(isValid).toBeTruthy();
// });

// // SA-006: Stock Audit Pagination
// test('SA-006: Stock Audit Pagination', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isPaginated = await sa.stockAuditPagination();
//   expect(isPaginated).toBeTruthy();
// });

// // SA-007: Stock Audit Search Functionality
// test('SA-007: Stock Audit Search Functionality', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isSearched = await sa.stockAuditSearchFunctionality();
//   expect(isSearched).toBeTruthy();
// });

// // SA-008: Stock Audit Filter Functionality
// test('SA-008: Stock Audit Filter Functionality', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isFiltered = await sa.stockAuditFilterFunctionality();
//   expect(isFiltered).toBeTruthy();
// });

// // SA-009: Stock Audit Export to CSV
// test('SA-009: Stock Audit Export to CSV', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isExported = await sa.stockAuditExportToCSV();
//   expect(isExported).toBeTruthy();
// });

// // SA-010: Stock Audit Import from CSV
// test('SA-010: Stock Audit Import from CSV', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isImported = await sa.stockAuditImportFromCSV();
//   expect(isImported).toBeTruthy();
// });

// // SA-011: Stock Audit Notifications
// test('SA-011: Stock Audit Notifications', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isNotified = await sa.stockAuditNotifications();
//   expect(isNotified).toBeTruthy();
// });

// // SA-012: Stock Audit Settings
// test('SA-012: Stock Audit Settings', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isSettingsUpdated = await sa.stockAuditSettings();
//   expect(isSettingsUpdated).toBeTruthy();
// });

// // SA-013: Stock Audit Help and Support
// test('SA-013: Stock Audit Help and Support', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isHelpAccessed = await sa.stockAuditHelpAndSupport();
//   expect(isHelpAccessed).toBeTruthy();
// });

// // SA-014: Stock Audit Logout
// test('SA-014: Stock Audit Logout', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   await sa.logout();
//   const isLoggedOut = await sa.isLoggedOut();
//   expect(isLoggedOut).toBeTruthy();
// });

// // SA-015: Stock Audit Session Timeout
// test('SA-015: Stock Audit Session Timeout', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   await sa.triggerSessionTimeout();
//   const isTimedOut = await sa.isSessionTimedOut();
//   expect(isTimedOut).toBeTruthy();
// });

// // SA-016: Stock Audit UI Responsiveness
// test('SA-016: Stock Audit UI Responsiveness', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isResponsive = await sa.checkUIResponsiveness();
//   expect(isResponsive).toBeTruthy();
// });

// // SA-017: Stock Audit Cross-browser Compatibility
// test('SA-017: Stock Audit Cross-browser Compatibility', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isCompatible = await sa.checkCrossBrowserCompatibility();
//   expect(isCompatible).toBeTruthy();
// });

// // SA-018: Stock Audit Performance
// test('SA-018: Stock Audit Performance', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isPerformant = await sa.checkPerformance();
//   expect(isPerformant).toBeTruthy();
// });

// // SA-019: Stock Audit Data Integrity
// test('SA-019: Stock Audit Data Integrity', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isDataIntact = await sa.checkDataIntegrity();
//   expect(isDataIntact).toBeTruthy();
// });

// // SA-020: Stock Audit Security
// test('SA-020: Stock Audit Security', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const isSecure = await sa.checkSecurity();
//   expect(isSecure).toBeTruthy();
// });

// // SA-021: Create Stock Audit with Warehouse and Schedule Date
// test('SA-021: Create Stock Audit with Warehouse and Schedule Date', async ({ page }) => {
//   const sa = new StockAuditPage(page);
//   await page.goto('https://staging.erpz.in/stock_audit');
//   const result = await sa.createStockAuditWithWarehouseAndDate();
//   expect(result).toBeTruthy();
// });

