const { expect } = require('@playwright/test');

class RFQsPage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: 'Icon RFQs' });
    this.addBtn = page.getByRole('button', { name: 'Add', exact: true });
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.submitBtn = page.getByTestId('rfq-submit-button');
    this.alertMessage = page.locator('.MuiAlert-message');
    this.suppliersAutocomplete = page.getByTestId('testid-autocomplete-suppliers');
    this.suppliersSearchInput = page.getByPlaceholder('Search Suppliers...');
    this.purchaseRequestAutocomplete = page.getByTestId('testid-autocomplete-purchase_request');
    this.addItemRowBtn = page.getByRole('button', { name: 'Add Row' });
    this.productAutocomplete0 = page.getByTestId('testid-autocomplete-items.0.product');
    this.productAutocomplete1 = page.getByTestId('testid-autocomplete-items.1.product');
    this.productSearchInput = page.getByPlaceholder('Search Product...');
    this.qtyInput0 = page.getByTestId('request_for_quotation-input-qty');
    this.qtyInput1 = page.getByRole('row', { name: 'Remove Row', exact: true }).getByTestId('request_for_quotation-input-qty');
    this.addMoreBtn = page.getByRole('button', { name: 'Add More' });
    this.requestedDeadlineBtn = page.locator('button').filter({ hasText: 'Requested deadline' });
    this.notificationListItem = page.getByLabel('Notifications alt+T').getByRole('listitem');
    this.purchaserequest = page.getByLabel('Suggestions').locator('div').filter({ hasText: 'PR/18-09-25/230PR/16-09-25/' }).nth(1);
this.purchaseRequestSearchInput = page.getByPlaceholder('Search Purchase Request...');  

  }

  async open() {
    await this.page.goto('https://staging.erpz.in/request_for_quotations');
  }

  async createWithDetails(data) {
    await this.addBtn.click();
    await this.suppliersAutocomplete.click({ force: true });
    await this.suppliersSearchInput.fill(data.supplier1);
    await this.page.getByLabel('Suggestions').locator('div').filter({ hasText: data.supplier1 }).nth(1).click();
    await this.suppliersSearchInput.click();
    await this.suppliersSearchInput.fill(data.supplier2);
    await this.page.getByLabel('Suggestions').locator('div').filter({ hasText: data.supplier2 }).nth(1).click();

    await this.purchaseRequestAutocomplete.click({ force: true });
    await this.purchaseRequestSearchInput.fill(data.purchaserequest);
    await this.page.getByLabel('Suggestions').locator('div').filter({ hasText: data.purchaserequest }).nth(1).click();

    await this.addItemRowBtn.click();
    await this.productAutocomplete0.click();
    await this.productSearchInput.fill(data.product1);
    await this.page.getByText(data.product1).click();
    await this.qtyInput0.click();
    await this.qtyInput0.fill(data.qty1);

    await this.addMoreBtn.click();
    await this.productAutocomplete1.click();
    await this.productSearchInput.fill(data.product2);
    await this.page.getByRole('option', { name: data.product2Full }).click();
    await this.qtyInput1.click();
    await this.qtyInput1.fill(data.qty2);

    await this.saveBtn.click();
    await expect(this.notificationListItem).toContainText('Your request is successfully executed');
  }

  async createWithEmptyFields() {
    await this.addBtn.click();
    await this.saveBtn.click();
    // Optionally, assert error message if your app shows one
    // await expect(this.alertMessage).toContainText('Please fill required fields');
  }

  async viewFirstRFQ() {
    // Click the action button for the first RFQ row
    await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    // Click the View menu item
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    // Optionally, assert that the RFQ details page is visible
await expect(this.page.locator('body')).toContainText('Request for Quotation');
await this.page.waitForTimeout(500);
    await this.page.getByRole('button', { name: 'Go back' }).click();
  }
  async deleteRFQByName(rfqName) {
      await this.page.getByRole('textbox', { name: 'Search Number...' }).click();

    await this.page.getByRole('textbox', { name: 'Search Number...' }).fill(rfqName);

    // Find the row with the RFQ name, then click the last button (usually the 3 dots)
    const row = this.page.locator('tr', { hasText: rfqName });
     const draftRow = this.page.locator('table tbody tr >> td:first-child button').first();
    await draftRow.click();
    await this.page.waitForTimeout(500); // Wait for menu to appear

    // Optionally, confirm deletion if a dialog appears
    await this.page.getByRole('button', { name: 'Delete' }).click();
  }
}

module.exports = { RFQsPage };