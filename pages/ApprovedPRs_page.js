const { expect } = require('@playwright/test');

class ApprovedPRsPage {
  constructor(page) {
    this.page = page;
    this.menuLink = page.getByRole('link', { name: "Icon Approved PR's" });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.saveBtn = page.getByRole('button', { name: 'Save' }); // Added
    this.warehouseAutocomplete = page.getByTestId('testid-autocomplete-warehouse');
    this.warehouseSearchInput = page.getByPlaceholder('Search Warehouse...');
    this.addItemRowBtn = page.getByRole('button', { name: 'Add Row' });
    this.productAutocomplete0 = page.getByTestId('testid-autocomplete-items.0.product');
    this.productAutocomplete1 = page.getByTestId('testid-autocomplete-items.1.product');
    this.productSearchInput = page.getByPlaceholder('Search Product...');
    this.qtyInput0 = page.getByRole('textbox', { name: 'Qty' });
    this.addMoreBtn = page.getByRole('button', { name: 'Add More' });
    this.qtyInput1 = page.getByRole('row', { name: 'Remove Row', exact: true }).getByPlaceholder('Qty');
    this.uomCell = page.getByRole('cell', { name: '1' }).getByTestId('testid-autocomplete-items.uom');
    this.uomOption = page.getByRole('option', { name: 'kg kg' });
    this.submitBtn = page.getByTestId('purchase_request-submit-button');
    this.notificationListItem = page.getByLabel('Notifications alt+T').getByRole('listitem');
    this.alertMessage = page.locator('.MuiAlert-message'); // Added
  }

  async open() {
    await this.page.goto('https://staging.erpz.in/approved_prs');
    await this.menuLink.click({ force: true });
  }

  async createWithoutDetails() {
    await this.addBtn.click();
    await this.saveBtn.click();
    await expect(this.alertMessage).toContainText('Please add at least one item');
  }

  async createWithDetails(data) {
    await this.addBtn.click();
    await this.warehouseAutocomplete.click({ force: true });
    await this.warehouseSearchInput.fill(data.warehouse);
    await this.warehouseSearchInput.press('Enter');

    await this.addItemRowBtn.click();
        await this.page.waitForTimeout(500); // Slow down

    await this.productAutocomplete0.click();
        await this.page.waitForTimeout(1000); // Slow down

    await this.productSearchInput.fill(data.product1);
        await this.page.waitForTimeout(1000); // Slow down

    await this.productSearchInput.press('Enter');
        await this.page.waitForTimeout(1000); // Slow down

    await this.qtyInput0.click();

    await this.qtyInput0.fill(data.qty1);

    await this.addMoreBtn.click();
        await this.page.waitForTimeout(1000); // Slow down

    await this.productAutocomplete1.click();
        await this.page.waitForTimeout(1000); // Slow down

    await this.productSearchInput.fill(data.product2);
        await this.page.waitForTimeout(1000); // Slow down

    await this.productSearchInput.press('Enter');

    await this.page.waitForTimeout(1000); // Slow down
    await this.qtyInput1.click();

    await this.qtyInput1.fill(data.qty2);

    await this.uomCell.click();
    await this.uomOption.click();

    await this.submitBtn.click();
    await expect(this.notificationListItem).toContainText('Your request is successfully executed');
  }

  async viewSecondPR() {
    await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    await this.page.getByRole('menuitem', { name: 'View' }).click();
    await expect(this.page.locator('#root')).toContainText('EditEmailPrint');
    // Optionally, go back if needed
    // await this.page.goBack();
  }

  

  

    async deletePRsInAllStates() {
    const tabs = [
      this.page.getByRole('tab', { name: 'All' }),
      this.page.getByRole('tab', { name: 'Draft' }),
      this.page.getByRole('tab', { name: 'Sent' }),
      this.page.getByRole('tab', { name: 'Processing' }),
      this.page.getByRole('tab', { name: 'Cancelled' }),
      this.page.getByRole('tab', { name: 'Completed' })
    ];

    for (const tab of tabs) {
      await tab.waitFor({ state: 'visible', timeout: 10000 });
      if (await tab.isVisible()) {
        await tab.click();
        await this.page.waitForTimeout(1000); // Slow down

        let actionDone = false;
        for (let i = 0; i < 10; i++) {
          const rowBtn = this.page.locator('table tbody tr >> td:last-child button').nth(1);
          if (await rowBtn.isVisible()) {
            await rowBtn.click();
            await this.page.waitForTimeout(1000);

            const deleteMenuItem = this.page.getByRole('menuitem', { name: 'Delete' });
            if (await deleteMenuItem.count() > 0 && await deleteMenuItem.isVisible()) {
              await deleteMenuItem.click();
              await this.page.waitForTimeout(1000);
              const deleteConfirmBtn = this.page.getByRole('button', { name: 'Delete' });
              if (await deleteConfirmBtn.count() > 0 && await deleteConfirmBtn.isVisible()) {
                await deleteConfirmBtn.click();
                await this.page.waitForTimeout(1000);
                actionDone = true;
              }
            }

            if (!actionDone) {
              const closeAndReviewBtn = this.page.getByRole('button', { name: 'Close and review' });
              if (await closeAndReviewBtn.count() > 0 && await closeAndReviewBtn.isVisible()) {
                await closeAndReviewBtn.click();
                await this.page.waitForTimeout(1000);
                actionDone = true;
              }
            }
            break; // Only one action per tab
          }
        }
      }
    }
    return true;
  }
}

module.exports = { ApprovedPRsPage };