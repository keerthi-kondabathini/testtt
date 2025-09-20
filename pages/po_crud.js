const { expect } = require('@playwright/test');

class PurchaseOrderPage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: 'Icon Purchase Orders' });
    this.addBtn = page.getByRole('button', { name: 'Add', exact: true });
    this.warehouseAutocomplete = page.getByTestId('testid-autocomplete-warehouse');
    this.warehouseSearchInput = page.getByPlaceholder('Search Warehouse...');
    this.warehouseSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.supplierAutocomplete = page.getByTestId('testid-autocomplete-supplier');
    this.supplierSearchInput = page.getByPlaceholder('Search Supplier...');
    this.supplierSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.typeSelect = this.page.locator('#type');
    this.typeOption = this.page.getByRole('option', { name: 'Planned Purchase Order' });
    this.dateText = this.page.getByText('Sep 19,');
    this.validTillBtn = this.page.locator('button').filter({ hasText: 'Valid Till' });
    this.validTillDate = this.page.getByRole('button', { name: 'Tuesday, September 23rd,' });
    this.purchaseRequestsAutocomplete = this.page.getByTestId('testid-autocomplete-purchase_requests');
    this.purchaseRequestSuggestion = this.page.getByLabel('Suggestions').locator('div').filter({ hasText: 'PR/18-09-25/230PR/16-09-25/' }).nth(1);
    this.inspectionBy = this.page.locator('#inspection_by');
    this.inspectionByOption = this.page.getByRole('option', { name: 'Self' });
  
    this.transitInsuranceSelect = this.page.locator('#transit_insurance');
    
    this.billingAddressAutocomplete = this.page.getByTestId('testid-autocomplete-billing_address');
    this.submitBtn = this.page.getByTestId('purchase_order-submit-button');
    this.notificationListItem = this.page.getByLabel('Notifications alt+T').getByRole('listitem');
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/purchases');
  }

  async createWithoutDetails() {
    await this.addBtn.click();
    await this.saveBtn.click();
    // Optionally, assert error message if your app shows one
    await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toBeVisible();
  }

  async createWithDetails(data) {
    await this.addBtn.click();
    await this.warehouseAutocomplete.click({ force: true });
    await this.warehouseSearchInput.fill(data.warehouse);
    await this.warehouseSuggestion().click();

    await this.supplierAutocomplete.click({ force: true });
    await this.supplierSearchInput.fill(data.supplier);
    await this.supplierSuggestion().click();

    await this.typeSelect.click({ force: true });
    await this.typeOption.click();

    await this.purchaseRequestsAutocomplete.click({ force: true });
    await this.page.getByPlaceholder('Search Purchase requests...').fill(data.purchase_req);

    await this.page.getByLabel('Suggestions').locator('div').filter({ hasText: data.purchase_req }).nth(1).click();

    await this.inspectionBy.click({ force: true });
    await this.inspectionByOption.click();

    // Shipping address
    await this.page.getByTestId('testid-autocomplete-shipping_address').click({ force: true });
    await this.page.getByPlaceholder('Search Shipping address...').fill(data.shippingAddress);
    await this.page.getByRole('option', { name: data.shippingAddressOption }).click();

    // Billing address
    await this.billingAddressAutocomplete.click({ force: true });
    await this.page.getByPlaceholder('Search Billing address...').fill(data.billingAddress);
    await this.page.getByLabel('Suggestions').locator('div').filter({ hasText: data.billingAddressSuggestion }).nth(1).click();

    // // Transit insurance
    // await this.transitInsuranceSelect.click({ force: true });
    // await this.page.getByRole('option', { name: data.transitInsuranceOption }).click();

    await this.submitBtn.click();
    await expect(this.notificationListItem).toContainText('Your request is successfully executed');
  }

  async viewPO(poNumber) {
    await this.page.getByRole('textbox', { name: 'Search Number...' }).click();
    await this.page.getByRole('textbox', { name: 'Search Number...' }).fill(poNumber);
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    await expect(this.page.locator('#root')).toContainText('Purchase Order');
    await this.page.getByRole('button', { name: 'Go back' }).click();
  }

  async deletePO(poNumber) {
    await this.page.getByRole('textbox', { name: 'Search Number...' }).click();
    await this.page.getByRole('textbox', { name: 'Search Number...' }).fill(poNumber);

    await this.page.locator('tr')
      .filter({ hasText: poNumber })
      .click();
    const draftRow = this.page.locator('table tbody tr >> td:first-child button').first();
    await draftRow.click();
    await this.page.waitForTimeout(500); // Wait for menu to appear

    // Check for Delete or Close and Review
    const deleteBtn = this.page.getByRole('button', { name: 'Delete' });
    if (await deleteBtn.count() > 0 && await deleteBtn.isVisible()) {
      await deleteBtn.click();
    } else {
      const closeAndReviewBtn = this.page.getByRole('button', { name: 'Close and review' });
      if (await closeAndReviewBtn.count() > 0 && await closeAndReviewBtn.isVisible()) {
        await closeAndReviewBtn.click();
      }
    }
  }
}
module.exports = { PurchaseOrderPage };