const { expect } = require('@playwright/test');

class DeliveryChallanPage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: 'Icon Delivery Challan' });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.typeDropdown = page.locator('#type');
    this.warehouseAutocomplete = page.getByTestId('testid-autocomplete-warehouse');
    this.warehouseSearchInput = page.getByPlaceholder('Search Warehouse...'); // <-- Added
    this.transportTab = page.getByRole('tab', { name: 'Transportation Details' });
    this.deliveryModeDropdown = page.locator('[id="transport_details.delivery_mode"]');
    this.nameInput = this.page.locator("input[id=':r77i:']");
    this.receiptInput = this.page.locator("input[id=':r77m:']");
    this.driverNameInput = this.page.locator("input[id=':r77q:']");
    this.trackingLinkInput = this.page.locator("input[id=':r77u:']");
    this.vehicleNumberInput = this.page.locator("input[id=':r77o:']");
    this.driverPhoneInput = this.page.locator("input[id=':r77s:']");
    this.itemTab = page.getByRole('tab', { name: 'Item List' });
    this.addItemRowBtn = page.getByRole('button', { name: 'Add More', exact: true });
    this.productOption = (name) => page.getByRole('option', { name });
    this.quantityInput = page.getByRole('textbox', { name: 'Quantity' });
    this.packageTab = page.getByRole('tab', { name: 'Package List' });
    this.addPackageRowBtn = page.getByRole('button', { name: 'Add Row', exact: true });
    this.packageTypeDropdown = page.locator('[id="packages.0.package_type"]');
    this.lengthInput = page.getByRole('textbox', { name: 'Length' });
    this.lengthUnitAutocomplete = page.getByTestId('testid-autocomplete-packages.dimensions.length_unit');
    this.widthInput = page.getByRole('textbox', { name: 'Width' });
    this.widthUnitAutocomplete = page.getByTestId('testid-autocomplete-packages.dimensions.width_unit');
    this.heightInput = page.getByRole('textbox', { name: 'Height' });
    this.heightUnitAutocomplete = page.getByTestId('testid-autocomplete-packages.dimensions.height_unit');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.submitBtn = page.getByTestId('delivery_challan-submit-button');
    this.alertMessage = page.locator('.MuiAlert-message');
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/delivery_challan');
    await this.menuLink.click({ force: true });
  }

  async tryCreateWithoutItems() {
    await this.addBtn.click({ force: true });
    await this.submitBtn.click({ force: true });
  }

  async expectErrorOnNoItems() {
    await expect(this.alertMessage).toContainText('Please add at least one item');
  }

  async createWithDetails(data) {
    await this.addBtn.click({ force: true });
    await this.warehouseAutocomplete.click({ force: true });

    await this.warehouseSearchInput.fill(data.warehouseSearch);
    await this.warehouseSearchInput.press('Enter');

    await this.transportTab.click({ force: true });
    await this.deliveryModeDropdown.click({ force: true });

    // Wait for the dropdown to be visible and select the option
    const deliveryModeOption = this.page.getByRole('option', { name: data.deliveryMode });
    await deliveryModeOption.first().click();

    // If you want to scope to the transport section:
    const transportSection = this.page.locator('[data-section="transportation-details"]'); // Adjust selector as needed

    // await this.nameInput.click();
    // await this.nameInput.fill(data.name);

    // await this.receiptInput.click();
    // await this.receiptInput.fill(data.receipt);

    // await this.vehicleNumberInput.click();
    // await this.vehicleNumberInput.fill(data.vehicleNumber);

    // await this.driverNameInput.click();
    // await this.driverNameInput.fill(data.driverName);

    // await this.driverPhoneInput.click();
    // await this.driverPhoneInput.fill(data.driverPhone);

    // await this.trackingLinkInput.click();
    // await this.trackingLinkInput.fill(data.trackingLink);
    await this.itemTab.click();

    // Item List actions
    
//     // Package List actions
//       await this.page.getByRole('button', { name: 'Add Row'}).click();
//  await this.page.getByTestId('testid-autocomplete-items.0.product').click();
//   await this.page.getByPlaceholder('Search Product...').fill('gemini');
//   await this.page.getByPlaceholder('Search Product...').press('Enter');
//   await this.page.getByRole('textbox', { name: 'Quantity' }).click();
//   await this.page.getByRole('textbox', { name: 'Quantity' }).fill('3');
//   await this.page.getByRole('tab', { name: 'Package List' }).click();
//   await this.page.getByRole('button', { name: 'Add Row', exact: true }).click();
//   await this.page.getByTestId('delivery_challan-input-package_number').fill('3');
//   await this.page.locator('[id="packages.0.package_type"]').click();
//   await this.page.getByRole('button', { name: 'Add dimensions', exact: true }).click();
//   await this.page.getByRole('textbox', { name: 'Length' }).fill('5');
//   await this.page.getByRole('textbox', { name: 'Width' }).click();
//   await this.page.getByRole('textbox', { name: 'Width' }).fill('6');
//   await this.page.getByRole('textbox', { name: 'Height' }).click();
//   await this.page.getByRole('textbox', { name: 'Height' }).fill('7');
//   await page.getByTestId('testid-autocomplete-packages.dimensions.length_unit').click();
//   await page.getByRole('option', { name: 'foot ft' }).click();
//   await page.getByTestId('testid-autocomplete-packages.dimensions.width_unit').click();
//   await page.getByRole('option', { name: 'foot ft' }).click();
//   await page.getByTestId('testid-autocomplete-packages.dimensions.height_unit').click();
//   await page.getByRole('option', { name: 'foot ft' }).click();
//   await page.getByRole('button', { name: 'Save' }).click();


    await this.saveBtn.click();
  }

  async deleteFirstChallan() {
    // Click the action button for the first row
    const rowActionBtn = this.page.locator('table tbody tr >> td:last-child button').first();
    await rowActionBtn.click();

    // Click the Delete menu item
    const deleteMenuItem = this.page.getByRole('menuitem', { name: 'Delete' });
    await deleteMenuItem.click();

    // Click the Delete confirmation button
    const deleteConfirmBtn = this.page.getByRole('button', { name: 'Delete' });
    await deleteConfirmBtn.click();
    // Optionally, assert success notification
    await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Your request is successfully executed');
  }
}

module.exports = { DeliveryChallanPage };
