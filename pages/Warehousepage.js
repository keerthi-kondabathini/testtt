// pages/WarehousePage.js

class WarehousePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.iconWarehousesLink = page.getByRole('link', { name: 'Icon Warehouses' });
  this.addButton = page.getByRole('button', { name: 'Add' }).first();
    this.warehouseNameInput = page.getByRole('textbox', { name: 'Warehouse Name *' });
    this.selectAddressInput = page.getByRole('textbox', { name: 'Select Address' });
    this.addressNameInput = page.getByRole('textbox', { name: 'Address Name *' });
    this.cityInput = page.getByRole('textbox', { name: 'City *' });
    this.stateInput = page.getByRole('textbox', { name: 'State/Province *' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Postal Code *' });
    this.countryInput = page.getByRole('textbox', { name: 'Country *' });
    this.phoneNumberInput = page.getByRole('textbox', { name: 'Phone Number' });
    this.saveAddressButton = page.getByRole('button', { name: 'Save Address' });
    this.closeButton = page.getByRole('button', { name: 'Close' });
    this.saveWarehouseButton = page.getByRole('button', { name: 'Save' }).first();

    // Row related locators are functions to take warehouseName dynamically
    this.rowButton = (warehouseName) =>
      page.getByRole('row', { name: new RegExp(warehouseName) }).getByRole('button').nth(1);
    this.editMenuItem = page.getByRole('menuitem', { name: 'Edit' });
    this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
    this.confirmDeleteButton = page.getByRole('button', { name: 'Delete' });
  }

  async gotoWarehouses() {
    await this.iconWarehousesLink.click();
  }

  async addWarehouse() {
    await this.page.waitForSelector('button:has-text("Add")');
    await this.addButton.click();
  }

  async fillWarehouseName(name) {
    await this.warehouseNameInput.fill(name);
  }

  async fillAddress({ addressName, city, state, postalCode, country, phone }) {
    await this.selectAddressInput.click();
    await this.addressNameInput.fill(addressName);
    await this.cityInput.fill(city);
    await this.stateInput.fill(state);
    await this.postalCodeInput.fill(postalCode);
    await this.countryInput.fill(country);
    await this.phoneNumberInput.fill(phone);
  }

  async saveAddress() {
    await this.saveAddressButton.click();
  }

  async closeAddressModal() {
    if (await this.closeButton.isVisible()) {
      await this.closeButton.click();
    }
  }

  async saveWarehouse() {
    await this.saveWarehouseButton.click();
  }

  async openRowActions(warehouseName) {
    await this.page.getByRole('textbox', { name: 'Search Name...' }).click();
    await this.page.getByRole('textbox', { name: 'Search Name...' }).fill(warehouseName);

    await this.page.locator('tr')
      .filter({ hasText: warehouseName })
      .click();
    const draftRow = this.page.locator('table tbody tr >> td:last-child button').first();
    await draftRow.click();
 }

  async clickEdit() {
    await this.page.getByRole('menuitem', { name: 'Edit' }).click();
  }

  async clickDelete() {
    await this.page.getByRole('menuitem', { name: 'Delete' }).click();
  }

  async confirmDelete() {
    await this.confirmDeleteButton.click();
  }
}

module.exports = WarehousePage;
