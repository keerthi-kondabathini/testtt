const { expect } = require('@playwright/test');

class PurchaseRequestPage {
  constructor(page) {
    this.page = page;
    this.menuIcon = page.getByRole('link', { name: 'Icon Purchase requests' });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.warehouseAutocomplete = page.getByTestId('testid-autocomplete-warehouse');
    this.addRowBtn = page.getByRole('button', { name: 'Add Row' });
    this.productAutocomplete = page.getByTestId('testid-autocomplete-items.0.product');
    this.productOption = (name) => page.getByRole('option', { name });
    this.qtyInput = page.getByRole('textbox', { name: 'Qty' });
    this.submitBtn = page.getByTestId('purchase_request-submit-button');
    this.notificationItem = page.getByLabel('Notifications alt+T').getByRole('listitem');
    this.rowActionBtn = page.getByRole('row', { name: 'Select row 68ca7f526b0f6f35b2ce8b41 PR/17-09-25/228 View items draft – LOW' }).getByRole('button').nth(3);
    this.editMenuItem = page.getByRole('menuitem', { name: 'Edit' });
  }

  async open() {
    await this.menuIcon.click();
  }

  async createPurchaseRequest() {
    await this.open();
    await this.addBtn.click();

    await this.page.getByTestId('testid-autocomplete-warehouse').click({ force: true });
    await this.page.getByPlaceholder('Search Warehouse...').fill('dummy');
    await this.page.getByPlaceholder('Search Warehouse...').press('Enter');
    await this.addRowBtn.click();
    await this.productAutocomplete.click();
    await this.productOption('gemini PRO-').click();
    await this.qtyInput.click();
    await this.qtyInput.fill('5');
    await this.submitBtn.click();
    await expect(this.notificationItem).toContainText('Your request is successfully executed');
  }

  async editPurchaseRequest() {
    await this.page.getByRole('link', { name: 'Icon Purchase requests' }).click();
    await this.page.waitForTimeout(1000); // Slow down

    const rowBtn = this.page.locator('table tbody tr >> td:last-child button').nth(1);

    if (await rowBtn.isVisible()) {
      await rowBtn.click();
      await this.page.waitForTimeout(1000); // Slow down
      await this.page.getByRole('menuitem', { name: 'Edit' }).click();
      await this.page.waitForTimeout(1000); // Slow down
      const qtyInput = this.page.getByRole('textbox', { name: 'Qty' });
      await qtyInput.click();
      await this.page.waitForTimeout(500); // Slow down
      await qtyInput.fill(''); // Clear existing value
      await this.page.waitForTimeout(500); // Slow down
      await qtyInput.fill('6'); // Fill new value
      await this.page.waitForTimeout(500); // Slow down
      await this.page.getByTestId('purchase_request-submit-button').click();
      await this.page.waitForTimeout(1000); // Slow down
      await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Your request is successfully executed');
    }
  }

  async deletePurchaseRequestInAllStates() {
    const tabs = [
      this.page.getByRole('tab', { name: 'Draft' }),
      this.page.getByRole('tab', { name: 'Sent' }),
      this.page.getByRole('tab', { name: 'Processing' }),
      this.page.getByRole('tab', { name: 'Cancelled' }),
      this.page.getByRole('tab', { name: 'Completed' })
    ];
        
    for (const tab of tabs) {
      // Wait for tab to be attached and visible before clicking
      await tab.waitFor({ state: 'visible', timeout: 10000 });
      if (await tab.isVisible()) {
        await tab.click();
        await this.page.waitForTimeout(1000); // Slow down

        let actionDone = false;
        for (let i = 0; i < 10; i++) {
          const rowBtn = this.page.locator('table tbody tr >> td:last-child button').nth(1);
          if (await rowBtn.isVisible()) {
            await rowBtn.click();
            await this.page.waitForTimeout(1000); // Slow down

            const deleteMenuItem = this.page.getByRole('menuitem', { name: 'Delete' });
            if (await deleteMenuItem.count() > 0 && await deleteMenuItem.isVisible()) {
              await deleteMenuItem.click();
              await this.page.waitForTimeout(1000); // Slow down
              const deleteConfirmBtn = this.page.getByRole('button', { name: 'Delete' });
              if (await deleteConfirmBtn.count() > 0 && await deleteConfirmBtn.isVisible()) {
                await deleteConfirmBtn.click();
                await this.page.waitForTimeout(1000); // Slow down
                actionDone = true;
              }
            }

            // If Delete not possible, try Close and review
            if (!actionDone) {
              const closeAndReviewBtn = this.page.getByRole('button', { name: 'Close and review' });
              if (await closeAndReviewBtn.count() > 0 && await closeAndReviewBtn.isVisible()) {
                await closeAndReviewBtn.click();
                await this.page.waitForTimeout(1000); // Slow down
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

module.exports = { PurchaseRequestPage };