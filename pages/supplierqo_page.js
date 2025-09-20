const { expect } = require('@playwright/test');

class SupplierQuotePage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: 'Icon Supplier Quotes' });
    this.addBtn = page.getByRole('button', { name: 'Add', exact: true });
    this.saveBtn =    page.getByRole('button', { name: 'Add Quotes' });

    this.submitBtn = page.getByTestId('supplier_quote-submit-button');
    this.alertMessage = page.locator('.MuiAlert-message');
    this.warehouseAutocomplete = page.getByTestId('testid-autocomplete-warehouse');
    this.warehouseSearchInput = page.getByPlaceholder('Search Warehouse...');
    this.suggestionDiv = (text, index = 1) => this.page.getByLabel('Suggestions').locator('div').filter({ hasText: text }).nth(index);
    this.rfqAutocomplete = page.getByTestId('testid-autocomplete-rfq');
    this.rfqSearchInput = page.getByPlaceholder('Search Rfq...');
    this.rfqSuggestionDiv = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.addQuotesBtn = page.getByRole('button', { name: 'Add Quotes' });
    this.notificationListItem = page.getByLabel('Notifications alt+T').getByRole('listitem');
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/supplier_quotes');
  }

  async createWithoutDetails() {
    await this.addBtn.click();
    await this.saveBtn.click();
    // Optionally, assert error message if your app shows one
    // await expect(this.alertMessage).toContainText('Please fill required fields');
  }

  async createWithDetails(data) {
    await this.addBtn.click();
    await this.warehouseAutocomplete.click({ force: true });
    await this.warehouseSearchInput.fill(data.warehouse);
    await this.suggestionDiv(data.warehouseSuggestion).click();
    await this.rfqAutocomplete.click({ force: true });
    await this.rfqSearchInput.click();
    await this.rfqSearchInput.fill(data.rfq);
    await this.rfqSuggestionDiv().click();
    await this.page.waitForTimeout(500);
    await this.addQuotesBtn.click({ force: true });
    await this.page.waitForTimeout(500);
    await expect(this.notificationListItem).toContainText('Your request is successfully executed');
  }

  async viewFirstSupplierQuote() {
    // Click the action button for the first supplier quote row
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    // Click the View menu item
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    // Assert that the supplier quote details page is visible (adjust selector/text as needed)
  await expect(this.page.locator('#root')).toContainText('Supplier Quotation');
    // Go back to the previous page
    await this.page.getByRole('button', { name: 'Go back' }).click();
}

  async deleteFirstSupplierQuote() {
    // Click the action button for the first supplier quote row
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    // Click the Delete menu item
    await this.page.getByRole('menuitem', { name: 'Delete' }).click();
    // Optionally, confirm deletion if a dialog appears
    await this.page.getByRole('button', { name: 'Delete' }).click();
    // Assert success notification
  }
}

module.exports = { SupplierQuotePage };