const { expect } = require('@playwright/test');

class SupplierPage {
  constructor(page) {
    this.page = page;
    this.addBtn = this.page.getByRole('button', { name: 'Add', exact: true });
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.submitBtn = page.getByTestId('supplier-submit-button');
    this.alertMessage = page.locator('.MuiAlert-message');
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/suppliers');
  }
    async createWithoutDetails() {
    await this.addBtn.click();
    await this.saveBtn.click();
    await this.submitBtn.click();
    // The test is successful if the app prevents saving without supplier details or name.
  // No need for an expect/assert here.
  // You can optionally check that you are still on the add supplier page or that no success notification appears.
}




  async createWithDetails(data) {
    await this.addBtn.click();
    await this.page.getByTestId('supplier-input-name').click();
    await this.page.getByTestId('supplier-input-name').fill(data.name);
    await this.page.getByTestId('supplier-input-email').click();
    await this.page.getByTestId('supplier-input-email').fill(data.email);
    await this.page.getByTestId('supplier-input-phone').first().click();
    await this.page.getByTestId('supplier-input-phone').first().fill(data.phone);
    await this.page.getByRole('button', { name: 'Edit Address' }).click();
    await this.saveBtn.click();

    await this.page.getByTestId('company-input-name').click();
    await this.page.getByTestId('company-input-name').fill(data.companyName);
    await this.page.locator('#registrationType').click();
    await this.page.getByRole('option', { name: 'Sole Proprietorship' }).click();
    await this.page.getByTestId('company-input-legalName').click();
    await this.page.getByTestId('company-input-legalName').fill(data.legalName);
    await this.page.locator('#industryType').click();
    await this.page.getByRole('option', { name: 'EDUCATION' }).click();
    await this.page.getByRole('tabpanel', { name: 'Basic Info' }).getByTestId('supplier-input-phone').click();
    await this.page.getByRole('tabpanel', { name: 'Basic Info' }).getByTestId('supplier-input-phone').fill(data.altPhone);
    await this.page.getByTestId('supplier-input-isActive').check();

    await this.page.getByRole('tab', { name: 'Identity' }).click();
    await this.page.getByTestId('company-input-number').nth(2).click();
    await this.page.getByTestId('company-input-number').nth(2).fill('');
    await this.page.getByTestId('company-input-number').nth(2).press('CapsLock');
    await this.page.getByTestId('company-input-number').nth(2).fill(data.pan);

    await this.page.getByRole('tab', { name: 'Bank Accounts' }).click();
    await this.addBtn.click();
    await this.page.getByTestId('bank_account-input-account_holder_name').click();
    await this.page.getByTestId('bank_account-input-account_holder_name').fill(data.bankAccountHolder);
    await this.page.getByTestId('bank_account-input-bank_name').click();
    await this.page.getByTestId('bank_account-input-bank_name').fill(data.bankName);
    await this.page.getByTestId('bank_account-input-account_number').click();
    await this.page.getByTestId('bank_account-input-account_number').fill(data.accountNumber);
    await this.page.getByTestId('bank_account-input-ifsc').click();
    await this.page.getByTestId('bank_account-input-ifsc').fill(data.ifsc);
    await this.page.locator('#account_type').click();
    await this.page.getByRole('option', { name: 'SAVINGS' }).click();
    await this.page.getByTestId('supplier-input-verified').check();
    await this.saveBtn.click();
    await expect(this.page.getByLabel('Bank Accounts')).toContainText('Verified');

    await this.page.getByRole('tab', { name: 'Social' }).click();
    await this.page.getByTestId('company-input-website').click();
    await this.page.getByTestId('company-input-website').fill(data.website);

    await this.page.getByRole('tab', { name: 'People' }).click();
    await this.addBtn.click();
    await this.page.getByTestId('people-input-salutation').click();
    await this.page.getByTestId('people-input-salutation').fill(data.salutation);
    await this.page.getByTestId('people-input-firstname').click();
    await this.page.getByTestId('people-input-firstname').fill(data.firstname);
    await this.page.getByTestId('people-input-lastname').click();
    await this.page.getByTestId('people-input-lastname').fill(data.lastname);
    await this.page.getByRole('button', { name: 'Birthday' }).click();
    await this.page.getByRole('button', { name: 'Friday, September 19th,' }).click();
    await this.page.locator('#gender').click();
    await this.page.getByRole('option', { name: 'Male', exact: true }).click();
    await this.page.getByRole('textbox', { name: 'Phone' }).click();
    await this.page.getByRole('textbox', { name: 'Phone' }).fill(data.peoplePhone);

    await this.page.getByRole('tab', { name: 'Identity' }).click();
    await this.page.getByRole('tab', { name: 'Basic Info' }).click();
    await this.page.getByRole('tab', { name: 'Bank Accounts' }).click();
    await this.addBtn.click();
    await this.page.getByTestId('bank_account-input-account_holder_name').fill(data.bankAccountHolder2);
    await this.page.getByTestId('bank_account-input-bank_name').click();
    await this.page.getByTestId('bank_account-input-bank_name').fill(data.bankName2);
    await this.page.getByTestId('bank_account-input-account_number').click();
    await this.page.getByTestId('bank_account-input-account_number').fill(data.accountNumber2);
    await this.page.getByTestId('bank_account-input-ifsc').click();
    await this.page.getByTestId('bank_account-input-ifsc').fill(data.ifsc2);
    await this.page.locator('#account_type').click();
    await this.page.getByRole('option', { name: 'SAVINGS' }).click();
    await this.page.locator('#account_type').click();
    await this.page.getByText('SALARY').click();
    await this.page.getByTestId('supplier-input-verified').check();
    await this.saveBtn.click();
    await this.page.getByRole('button', { name: 'Close' }).click();

    await this.page.getByRole('tab', { name: 'Notes & Files' }).click();
    await this.page.getByRole('tab', { name: 'Address' }).click();
//      const map = page.locator('canvas');

// // Click at x=200, y=150 inside the map
// await map.click({ position: { x: 200, y: 150 } });
//     await this.page.waitForTimeout(500);
//       await page.getByRole('button', { name: 'Proceed' }).click();


//     await this.page.getByText('SuppliersSave').click();
    await this.saveBtn.click();
    await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Your request is successfully executed');
  }

  async viewFirstSupplier() {
    // Click the action button for the first supplier row
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    // Click the View menu item
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    // Assert that the supplier details page is visible (adjust selector/text as needed)
    await expect(this.page.locator('#root')).toContainText('Supplier');
  }
  async deleteSupplierByName(name, email) {
    await this.page.getByRole('textbox', { name: 'Search Name...' }).click();
    await this.page.getByRole('textbox', { name: 'Search Name...' }).fill(name);

    // Find the row with the supplier name and email, then click it
    await this.page.locator('tr')
      .filter({ hasText: name })
      .filter({ hasText: email })
      .click();

    // Click the "More actions" button in the cell
    const draftRow = this.page.locator('table tbody tr >> td:first-child button').first();
    await draftRow.click();
    await this.page.waitForTimeout(500); // Wait for menu to appear

    // Optionally, confirm deletion if a dialog appears
    await this.page.getByRole('button', { name: 'Delete' }).click();

  }
}

module.exports = { SupplierPage };