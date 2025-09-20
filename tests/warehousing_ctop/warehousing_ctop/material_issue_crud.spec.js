// tests/material_issue_crud.spec.js
const { test, expect } = require('@playwright/test');
const { MaterialIssuePage } = require('/Users/techpranee/Desktop/erp/pages/materialissuepage.js');


const BASE_URL = process.env.API_BASE_URL || process.env.apiBaseURL || 'https://your-api-base';

// MI-001: Create Material Issue
test('MI-001: Create Material Issue', async ({ page }) => {
  const mi = new MaterialIssuePage(page);
  await page.goto('https://staging.erpz.in/issue_material');  // Assuming login is handled separately
  const result = await mi.createMaterialIssue();
  expect(result).toBeTruthy();
});

// MI-002: Edit Material Issue
test('MI-002: Edit Material Issue', async ({ page }) => {
  const mi = new MaterialIssuePage(page);
  await page.goto('https://staging.erpz.in/issue_material');  // Assuming login is handled separately
  const result = await mi.editMaterialIssue();
  expect(result).toBeTruthy();
});

// MI-003: Delete Material Issue in Different States
test('MI-003: Delete Material Issue in Different States', async ({ page }) => {
  const mi = new MaterialIssuePage(page);
  await page.goto('https://staging.erpz.in/issue_material');  // Assuming login is handled separately
  const result = await mi.deleteMaterialIssueInStates();
  expect(result).toBeTruthy();
});

// MI-004: View Material Issue in Different States
test('MI-004: View Material Issue in Different States', async ({ page }) => {
  const mi = new MaterialIssuePage(page);
  await page.goto('https://staging.erpz.in/issue_material');  // Assuming login is handled separately
  const result = await mi.viewMaterialIssueInStates();
  expect(result).toBeTruthy();
});

