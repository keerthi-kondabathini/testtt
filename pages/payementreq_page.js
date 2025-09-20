const { expect } = require('@playwright/test');

class PaymentReqPage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: 'Icon Payment Requests' });
    this.addBtn = page.getByRole('button', { name: 'Add', exact: true });
    this.supplierAutocomplete = page.getByTestId('testid-autocomplete-supplier');
    this.supplierSearchInput = page.getByPlaceholder('Search Supplier...');
    this.supplierSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.supplierInvoiceAutocomplete = page.getByTestId('testid-autocomplete-supplier_invoice');
    this.supplierInvoiceSearchInput = page.getByPlaceholder('Search Supplier invoice...');
    this.quickAddInvoice = (invoice) => this.page.getByText(`Quick Add:${invoice}`);
    this.billSupplierAutocomplete = this.page.getByRole('dialog', { name: 'Add Bill' }).getByTestId('testid-autocomplete-supplier');
    this.billSupplierSearchInput = this.page.getByPlaceholder('Search Supplier...');
    this.billSupplierSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.placeOfSupplyInput = page.getByTestId('bill-input-place_of_supply');
    this.supplyTypeSelect = page.locator('#supply_type');
    this.supplyTypeOption = page.getByRole('option', { name: 'Inter' });
    this.billStatusInput = page.getByTestId('bill-input-status');
    this.billStatusEnumAutocomplete = page.getByTestId('testid-autocomplete-status_enum');
    this.billStatusEnumSearchInput = page.getByPlaceholder('Search Status enum...');
    this.billStatusEnumSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.billSubTotalInput = page.getByTestId('bill-input-sub_total');
    this.billTotalInput = page.getByTestId('bill-input-total');
    this.billDiscountInput = page.getByTestId('bill-input-discount');
    this.billNotesInput = page.getByTestId('bill-input-notes');
    this.billDueAmountInput = page.getByTestId('bill-input-due_amount');
    this.addRowBtn = page.getByRole('button', { name: 'Add Row' }).first();
    this.paymentDateInput = page.locator('div').filter({ hasText: /^DatePaymentAccountAmountAmountRemove Row$/ }).locator('#date');
    this.paymentDateOption = page.getByRole('button', { name: 'Wednesday, September 24th,' });
    this.paymentMadeAutocomplete = page.getByTestId('testid-autocomplete-payments_made.0.payment');
    this.paymentMadeSearchInput = page.getByPlaceholder('Search Payment...');
    this.paymentMadeSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.accountAutocomplete = page.getByTestId('testid-autocomplete-payments_made.0.account');
    this.accountSearchInput = page.getByPlaceholder('Search Account...');
    this.accountSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.billAmountInput = page.getByTestId('bill-input-amount');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.grnAutocomplete = page.getByTestId('testid-autocomplete-grn');
    this.grnSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.poAutocomplete = page.getByTestId('testid-autocomplete-purchase_order');
    this.poSuggestion = (index = 1) => this.page.getByRole('listbox', { name: 'Suggestions' }).locator('div').nth(index);
    this.yesProceedBtn = page.getByRole('button', { name: 'Yes, Proceed' });
    this.currencySelect = page.locator('#currency');
    this.currencyOption = page.getByRole('listbox').getByText('INR');
    this.paymentAmountInput = page.getByTestId('payment_request-input-payment_amount');
    this.paymentModeInput = page.getByTestId('payment_request-input-payment_mode');
    this.submitBtn = page.getByTestId('payment_request-submit-button');
    this.notificationListItem = page.getByLabel('Notifications alt+T').getByRole('listitem');
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/payment_requests');
  }

    async createWithoutDetails() {
    await this.addBtn.click();
    await this.saveBtn.click();
    // Optionally, assert error message if your app shows one
    await expect(this.notificationItem).toContainText('Please fill required fields');
  }

  async createWithDetails(data) {
    await this.addBtn.click();
    await this.supplierAutocomplete.click({ force: true });
    await this.supplierSearchInput.fill(data.supplier);
    await this.supplierSuggestion().click();

    await this.supplierInvoiceAutocomplete.click({ force: true });
    await this.supplierInvoiceSearchInput.fill(data.invoice);
    await this.quickAddInvoice(data.invoice).click();

    await this.billSupplierAutocomplete.click({ force: true });
    await this.billSupplierSearchInput.fill(data.billSupplier);
    await this.billSupplierSuggestion().click();

    await this.placeOfSupplyInput.click();
    await this.placeOfSupplyInput.fill(data.placeOfSupply);

    await this.supplyTypeSelect.click();
    await this.supplyTypeOption.click();

    await this.billStatusInput.click();
    await this.billStatusInput.fill(data.billStatus);

    await this.billStatusEnumAutocomplete.click({ force: true });
    await this.billStatusEnumSearchInput.fill(data.billStatusEnum);
    await this.billStatusEnumSuggestion().click();

    await this.billSubTotalInput.click();
    await this.billSubTotalInput.fill(data.subTotal);

    await this.billTotalInput.click();
    await this.billTotalInput.fill(data.total);

    await this.billDiscountInput.click();
    await this.billDiscountInput.fill(data.discount);

    await this.billNotesInput.click();
    await this.billNotesInput.fill(data.notes);

    await this.billDueAmountInput.click();
    await this.billDueAmountInput.fill(data.dueAmount);

    await this.addRowBtn.click();
    await this.paymentDateInput.click();
    await this.paymentDateOption.click();

    await this.paymentMadeAutocomplete.click({ force: true });
    await this.paymentMadeSearchInput.fill(data.paymentMade);
    await this.paymentMadeSuggestion().click();

    await this.accountAutocomplete.click({ force: true });
    await this.accountSearchInput.fill(data.account);
    await this.accountSuggestion().click();

    await this.billAmountInput.click();
    await this.billAmountInput.fill(data.billAmount);

    await this.saveBtn.click();

    await this.page.waitForTimeout(1000); // Wait for save to complete
    await this.grnAutocomplete.click({ force: true });
        await this.page.waitForTimeout(500); // Wait for GRN to be processed

    await this.grnSuggestion().click();
    await this.page.waitForTimeout(500); // Wait for GRN to be processed

    await this.poAutocomplete.click({ force: true });
        await this.page.waitForTimeout(500); // Wait for GRN to be processed

    await this.poSuggestion().click();
await this.page.waitForTimeout(500); // Wait for GRN to be processed
    const yesProceedBtn = this.yesProceedBtn;
if (await yesProceedBtn.count() > 0 && await yesProceedBtn.isVisible()) {
  await yesProceedBtn.click();
}
    await this.page.waitForTimeout(1000); // Wait for GRN to be processed
    await this.currencySelect.click({ force: true });
    await this.currencyOption.click();

    // await this.paymentAmountInput.click({ force: true })
    //     await this.page.waitForTimeout(500); // Wait for GRN to be processed

    // await this.paymentAmountInput.fill(data.paymentAmount);

    

    // await this.paymentModeInput.click();
    // await this.paymentModeInput.fill(data.paymentMode);

    await this.submitBtn.click();
    await expect(this.notificationListItem).toContainText('Your request is successfully executed');
  }

  async viewPaymentRequest(paymentReqNumber) {
    await this.page.getByRole('textbox', { name: 'Search Number...' }).click();
    await this.page.getByRole('textbox', { name: 'Search Number...' }).fill(paymentReqNumber);
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    await expect(this.page.locator('#root')).toContainText('Payment Request');
}

async deletePaymentRequest(paymentReqNumber) {
  await this.page.getByRole('textbox', { name: 'Search Number...' }).click();
  await this.page.getByRole('textbox', { name: 'Search Number...' }).fill(paymentReqNumber);
  await this.page.locator('tr')
      .filter({ hasText: paymentReqNumber })
      .click();
    const draftRow = this.page.locator('table tbody tr >> td:first-child button').first();
  await draftRow.click();
      await this.page.waitForTimeout(500); // Wait for menu to appear

  // Try to find Delete, else click Close and Review if present
  const deleteBtn = this.page.getByRole('menuitem', { name: 'Delete' });
  if (await deleteBtn.count() > 0 && await deleteBtn.isVisible()) {
    await deleteBtn.click();
  } else {
    const closeAndReviewBtn = this.page.getByRole('menuitem', { name: 'Close and review' });
    if (await closeAndReviewBtn.count() > 0 && await closeAndReviewBtn.isVisible()) {
      await closeAndReviewBtn.click();
    }
  }

}
}

module.exports = { PaymentReqPage };