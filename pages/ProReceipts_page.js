const { expect } = require('@playwright/test');

class ProductionReceiptsPage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: 'Icon Production Receipt' });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.submitBtn = page.getByTestId('production_receipt-submit-button');
    this.alertMessage = page.locator('.MuiAlert-message');

    // Locators for details
    this.sampleWarehouseBtn = page.getByRole('button').filter({ hasText: 'Sample warehouse' });
    this.warehouseSearchInput = page.getByPlaceholder('Search Warehouse...');
    this.addItemRowBtn = page.getByRole('button', { name: 'Add Row' });
    this.productAutocomplete = page.getByTestId('testid-autocomplete-items.0.product');
    this.productSearchInput = page.getByPlaceholder('Search Product...');
    this.plannedQtyInput = page.getByRole('textbox', { name: 'Planned quantity' });
    this.producedQtyInput = page.getByRole('textbox', { name: 'Produced quantity' });
    this.acceptedQtyInput = page.getByRole('textbox', { name: 'Accepted quantity' });
    this.receivedByBtn = page.getByRole('button').filter({ hasText: 'Received by' });
    this.receivedBySearchInput = page.getByPlaceholder('Search Received by...');
    this.workOrderAutocomplete = page.getByTestId('testid-autocomplete-work_order');
    this.workOrderSearchInput = page.getByPlaceholder('Search Work order...');
    this.notificationListItem = page.getByLabel('Notifications alt+T').getByRole('listitem');
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/production_receipts');
    await this.menuLink.click({ force: true });
  }

  async createWithoutDetails() {
    await this.addBtn.click();
    await this.saveBtn.click();
    await expect(this.alertMessage).toContainText('Please add at least one item');
  }

  async createWithDetails(data) {
    await this.addBtn.click();
    await this.sampleWarehouseBtn.click({ force: true });
    await this.warehouseSearchInput.fill(data.warehouse);
    await this.warehouseSearchInput.press('Enter');

    await this.addItemRowBtn.click();
    await this.productAutocomplete.click({ force: true });
    await this.productSearchInput.fill(data.product);
    await this.page.waitForTimeout(1000); // Slow down
    await this.productSearchInput.press('Enter');
    await this.page.waitForTimeout(1000); // Slow down
    await this.plannedQtyInput.click();
    await this.plannedQtyInput.fill(data.plannedQty);
    await this.producedQtyInput.click();
    await this.producedQtyInput.fill(data.producedQty);
    await this.acceptedQtyInput.click();
    await this.acceptedQtyInput.fill(data.acceptedQty);

    await this.receivedByBtn.click({ force: true });
    await this.receivedBySearchInput.fill(data.receivedBy);
    await this.receivedBySearchInput.press('Enter');

    await this.workOrderAutocomplete.click({ force: true });
    await this.workOrderSearchInput.fill(data.workOrder);
    await this.workOrderSearchInput.press('Enter');

    await this.saveBtn.click();
    // await this.page.waitForTimeout(500);
    // await this.notificationListItem.waitFor({ state: 'visible', timeout: 15000 });
     await expect(this.notificationListItem).toContainText('Your request is successfully executed');
  }

  async deleteFirstReceipt() {
    const rowActionBtn = this.page.locator('table tbody tr >> td:last-child button').first();
    await rowActionBtn.click();
    const deleteMenuItem = this.page.getByRole('menuitem', { name: 'Delete' });
    await deleteMenuItem.click();
    const deleteConfirmBtn = this.page.getByRole('button', { name: 'Delete' });
    await deleteConfirmBtn.click();
    await expect(this.notificationListItem).toContainText('Your request is successfully executed');
    
  }

  async viewSecondReceipt() {
    await this.menuLink.click({ force: true });
    await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    await expect(this.page.locator('#root')).toContainText('EditEmailPrint');
    // Optionally, go back if needed
    // await this.page.goBack();
  }
}

module.exports = { ProductionReceiptsPage };