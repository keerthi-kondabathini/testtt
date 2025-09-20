const { test, expect } = require('@playwright/test');
// const { login } = require('/Users/techpranee/Desktop/erp/setup/login-helper.js');
const WarehousePage = require('/Users/techpranee/Desktop/erp/pages/Warehousepage.js');

let warehouseName = 'Test Warehouse POM';
test('WH-001: Missing Required Field - Warehouse Name Blank', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
await page.goto('https://staging.erpz.in/warehouses');
  await warehousePage.gotoWarehouses();
  await warehousePage.addWarehouse();
  // Do NOT fill warehouse name
  await warehousePage.fillAddress({
    addressName: 'Test Address',
    city: 'Test City',
    state: 'Test State',
    postalCode: '123456',
    country: 'India',
    phone: '9999999999',
  });
  await warehousePage.saveAddress();
  await warehousePage.closeAddressModal();

  await warehousePage.saveWarehouse();
  // Assert validation error for missing warehouse name
  await expect(page.getByLabel('Notifications alt+T').getByText('name is required')).toBeVisible();
});


// WH-003: Invalid Phone Number
test('WH-002: Invalid Phone Number - Enter text in phone field', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
  await page.goto('https://staging.erpz.in/warehouses');
      await page.waitForTimeout(1000);

  await warehousePage.gotoWarehouses();
      await page.waitForTimeout(1000);
  await warehousePage.addWarehouse();
      await page.waitForTimeout(500);
  const warehouseName = `Invalid Phone Test ${Date.now()}`;
      await page.waitForTimeout(500);

  await warehousePage.fillWarehouseName(warehouseName);
      await page.waitForTimeout(500);

  // Enter invalid phone (text instead of numbers)
  await warehousePage.fillAddress({
    addressName: 'Test Address',
    city: 'Test City',
    state: 'Test State',
    postalCode: '123456',
    country: 'India',
    phone: 'invalidphone',
  });
      await page.waitForTimeout(1000);

  await warehousePage.saveAddress();
    await expect(page.getByText('Phone.*invalid|Phone.*number.*valid')).toBeVisible();

  await warehousePage.closeAddressModal();
  await warehousePage.saveWarehouse();
  // Assert validation error for invalid phone number
});

// WH-004: Duplicate Warehouse Name
test('WH-003: Duplicate Warehouse Name - Should show error on duplicate', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
  await page.goto('https://staging.erpz.in/warehouses');
  await warehousePage.gotoWarehouses();
  await warehousePage.addWarehouse();
  const duplicateName = 'Duplicate Warehouse Test';
  await warehousePage.fillWarehouseName(duplicateName);
  await warehousePage.fillAddress({
    addressName: 'Test Address',
    city: 'Test City',
    state: 'Test State',
    postalCode: '123456',
    country: 'India',
    phone: '9999999999',
  });
  await warehousePage.saveAddress();
  await warehousePage.closeAddressModal();
  await warehousePage.saveWarehouse();
  // Try to create another warehouse with the same name
  await warehousePage.addWarehouse();
  await warehousePage.fillWarehouseName(duplicateName);
  await warehousePage.fillAddress({
    addressName: 'Test Address 2',
    city: 'Test City 2',
    state: 'Test State 2',
    postalCode: '654321',
    country: 'India',
    phone: '8888888888',
  });
  await warehousePage.saveAddress();

  await warehousePage.closeAddressModal();
  await warehousePage.saveWarehouse();
  // Assert duplicate error message
  await expect(page.getByText('duplicate|already exists|Warehouse.*exists')).toBeVisible();
});


// WH-007: Delete Warehouse With Stock (guided flow)
test('WH-004: Delete Warehouse With Stock - Guided', async ({ page }) => {
  // 1. Go to Stock page and click 'Icon Stock'
  await page.goto('https://staging.erpz.in/stocks');
  await page.getByRole('link', { name: 'Icon Stock', exact: true }).click();

  // 2. Click the cell for '104 Stock quantity by location'
  await page.getByRole('cell', { name: '104 Stock quantity by location' }).getByLabel('Stock quantity by location').click();

  // 3. Click the heading 'Stock available in warehouse('
  await page.getByRole('heading', { name: 'Stock available in warehouse(' }).click();

  // 4. Close the modal
  await page.getByRole('button', { name: 'Close' }).click();

  await page.getByRole('link', { name: 'Icon Warehouses' }).click();

  // 5. Search for 'dummy1' in the stock search
  await page.getByRole('textbox', { name: 'Search Name...' }).fill('dummy1');
  await page.getByText('dummy1').click();

  // 6. Open row actions for 'dummy1' and select 'Delete'
  await page.getByRole('row', { name: 'Select row' }).getByRole('button').nth(1).click();
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  // Assert that 'Close and review' button appears, meaning warehouse with stock cannot be deleted
  await expect(page.getByRole('button', { name: 'Close and review' })).toBeVisible();
  await page.getByRole('button', { name: 'Close and review' }).click();
});


test('WH-005:Create new warehouse', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
  
await page.goto('https://staging.erpz.in/warehouses');
  await warehousePage.gotoWarehouses();
    await page.waitForTimeout(500);

  await warehousePage.addWarehouse();
     await page.waitForTimeout(500);

  warehouseName = `Test Warehouse POM ${Date.now()}`; // make unique

  await warehousePage.fillWarehouseName(warehouseName);

  await warehousePage.fillAddress({
    addressName: 'vvv',
    city: 'hhh',
    state: 'hhhh',
    postalCode: '123456',
    country: 'India',
    phone: '9999999999',

  });
  await page.waitForTimeout(2000);

  await warehousePage.saveAddress();
    await page.waitForTimeout(500);

  await warehousePage.closeAddressModal();
    await page.waitForTimeout(500);

  await warehousePage.saveWarehouse();
    await page.waitForTimeout(2000);


  await expect(page.getByRole('row', { name: new RegExp(warehouseName) })).toBeVisible();
});

test('WH-006:Edit warehouse address', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
await page.goto('https://staging.erpz.in/warehouses');
  await warehousePage.gotoWarehouses();
  await warehousePage.openRowActions(warehouseName);
  await warehousePage.clickEdit();

  await warehousePage.fillAddress({
    addressName: 'hjgj',
    city: 'hjgnn',
    state: 'gjmhg',
    postalCode: 'hnmn',
    country: 'jhgkjh',
    phone: 'hjgj',
  });

  await warehousePage.saveAddress();
  await warehousePage.closeAddressModal();
  await warehousePage.saveWarehouse();

  await expect(page.getByRole('row', { name: new RegExp(warehouseName) })).toBeVisible();
});

test('WH-007:Delete warehouse', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
await page.goto('https://staging.erpz.in/warehouses');
  await warehousePage.gotoWarehouses();
  await warehousePage.openRowActions(warehouseName);
  await warehousePage.clickDelete();
  await warehousePage.confirmDelete();

  await expect(page.getByRole('row', { name: new RegExp(warehouseName) })).toHaveCount(0);
});

  // WH-008: Enable/Disable Locations
test('WH-008: Enable/Disable Warehouse Locations', async ({ page }) => {
  const warehousePage = new WarehousePage(page);
  await page.goto('https://staging.erpz.in/warehouses');
  await page.waitForTimeout(500);
  await warehousePage.gotoWarehouses();
  await page.waitForTimeout(500);
  await warehousePage.addWarehouse();
  await page.waitForTimeout(500);
  const warehouseName = `Location Test ${Date.now()}`;
  await warehousePage.fillWarehouseName(warehouseName);
  await page.waitForTimeout(500);
  await warehousePage.fillAddress({
    addressName: 'Location Address',
    city: 'Location City',
    state: 'Location State',
    postalCode: '222222',
    country: 'India',
    phone: '6666666666',
  });
  await page.waitForTimeout(500);
  await warehousePage.saveAddress();
  await page.waitForTimeout(500);
  await warehousePage.closeAddressModal();
  await page.waitForTimeout(500);

  // Enable warehouse locations
  await page.getByText('Enable Warehouse LocationsConfigure detailed location hierarchy for inventory').click();
  await page.waitForTimeout(500);
  await page.getByRole('switch').click();
  await page.waitForTimeout(500);
  // Assert hierarchy section appears
  await expect(page.getByText('Select Warehouse HierarchyChoose the complexity level that best fits your')).toBeVisible();
  await page.waitForTimeout(500);

  // Enable a hierarchy level
  await page.getByRole('switch').first().click();
  await page.waitForTimeout(500);

  // Save warehouse
  await page.getByText('Create New WarehouseConfigure your warehouse structure and locationsSaveBasic').click();
  await page.waitForTimeout(500);

  // Disable warehouse locations (optional, for completeness)
  // await page.getByText('Enable Warehouse LocationsConfigure detailed location hierarchy for inventory').click();
  // await page.waitForTimeout(500);
  // await page.getByRole('switch').click();
  // await page.waitForTimeout(500);
  // await expect(page.getByText('Select Warehouse HierarchyChoose the complexity level that best fits your')).not.toBeVisible();
  // await page.waitForTimeout(500);
});

// WH-009: Search/Filter Warehouses (Reusable)
test('WH-009: Search/Filter Warehouses (Reusable)', async ({ page }) => {
  await page.goto('https://staging.erpz.in/warehouses');
  await page.waitForTimeout(1000);

  // Reusable helper for any field/value
  async function searchAndAssert(field, value, expectedText) {
    // Click the filter dropdown beside the search bar
    await page.getByRole('combobox').filter({ hasText: field }).click();
    await page.waitForTimeout(500);

    // Select the filter type
    await page.getByRole('dialog').getByText(field).click();
    await page.waitForTimeout(500);

    // Enter the search value in the textbox
    const searchInput = await page.getByRole('textbox', { name: new RegExp(`Search ${field}`, 'i') });
    await searchInput.fill(value);

    // Optionally click Apply if present, or press Enter
    if (await page.getByRole('button', { name: 'Apply' }).isVisible()) {
      await page.getByRole('button', { name: 'Apply' }).click();
    } else {
      await page.keyboard.press('Enter');
    }

    // Wait for table to update
    await page.waitForTimeout(1000);

    // Assert that expected value/text appears in the results
    await expect(page.getByText(new RegExp(expectedText, 'i'))).toBeVisible();
  }

  // Example usage: test by Name (can be reused for any field/value)
  await searchAndAssert('Name', 'dummy1', 'dummy1');

  // Test by Code
  await page.getByRole('combobox').filter({ hasText: 'Name' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('dialog').getByText('Code').click();
  await page.waitForTimeout(1000);
  const codeInput = await page.getByRole('textbox', { name: 'Search Code' });
    await page.waitForTimeout(1000);

  await codeInput.fill('WH-389');
  if (await page.getByRole('button', { name: 'Apply' }).isVisible()) {
    await page.getByRole('button', { name: 'Apply' }).click();
  } else {
    await page.keyboard.press('Enter');
  }
  await page.waitForTimeout(1000);
  // Assert and click the result cell
  const codeCell = page.getByRole('cell', { name: 'WH-389' });
if (await codeCell.count() > 0 && await codeCell.isVisible()) {
  await expect(codeCell).toBeVisible();
  await codeCell.click();
} else {
  console.log('Code WH-389 not found or not visible');
}
  
  // Test by Type
  await page.getByRole('combobox').filter({ hasText: 'Code' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('dialog').getByText('Type').click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Select Type' }).click();
  await page.getByRole('option', { name: 'Regional Warehouse' }).click();

  // const typeInput = await page.getByRole('textbox', { name: 'Search Type' });
  // await page.waitForTimeout(1000);
  // await typeInput.fill('Central Warehouse');
  // if (await page.getByRole('button', { name: 'Apply' }).isVisible()) {
  //   await page.getByRole('button', { name: 'Apply' }).click();
  // } else {
  //   await page.keyboard.press('Enter');
  // }
  // await page.waitForTimeout(1000);
  // Assert and click the result cell
  const typeCell = page.getByRole('cell', { name: 'Regional Warehouse' }).first();
  await expect(typeCell).toBeVisible();
  await typeCell.click();
  
});
