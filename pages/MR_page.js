const { expect } = require('@playwright/test');

class MaterialRequestPage {
  constructor(page) {
    this.page = page;
    this.menuIcon = page.getByTestId('MenuTwoToneIcon');
    this.materialRequestLink = page.locator('a[href="/material_requests"]').first();
   this.addBtn = page.getByRole('button', { name: 'Add' });
    this.warehouseInput = page.getByPlaceholder('Search Warehouse...');
    this.autocompleteList = page.getByLabel('Suggestions').locator('div').filter({ hasText: 'Test WarehouseWH-' }).nth(1);
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.actionMenuBtn = page.locator('[data-testid="MoreVertIcon"]').first();
    this.editMenuItem = page.getByRole('menuitem', { name: 'Edit' });
    this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
    this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteConfirmBtn = page.getByRole('button', { name: 'Delete' });
    this.noteInput = page.locator('input[name="note"]');
    this.addRowBtn = page.locator('.MuiStack-root > .MuiBox-root > .MuiButtonBase-root');
    this.productInput = (row = 0) => page.locator(`input[name="items[${row}].product"]`);
    this.qtyInput = (row = 0) => page.locator(`input[name="items[${row}].qty"]`);
    this.uomInput = (row = 0) => page.locator(`input[name="items[${row}].uom"]`);
    this.arrowBackIcon = page.getByTestId('ArrowBackTwoToneIcon');
    this.addMoreBtn = page.getByRole('button', { name: 'Add More' });
    this.formSaveBtn = page.locator('form button:has-text("Save")');
  }

  async open() {
    await this.menuIcon.click();
    await this.materialRequestLink.click({ force: true });
  }

  async createMaterialRequestWithWarehouse() {
    await this.addBtn.click();
        await this.page.getByTestId('testid-autocomplete-warehouse').click({ force: true });

    await this.warehouseInput.fill('Sample Warehouse');
    await this.warehouseInput.press('Enter');
    
    await this.saveBtn.click();
    // Optionally, add assertion for success notification
  }

  async editMaterialRequestWithNoteAndItem() {
// Click the 3-dot button in the first row
await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    await this.editMenuItem.click();
    await this.page.getByTestId('material_request-input-note').getByRole('textbox').click();
    await this.page.getByTestId('material_request-input-note').getByRole('textbox').fill('hiii');
    await this.page.getByTestId('material_request-submit-button').click();
    await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Your request is successfully executed');
  }

  async addMoreItemToMaterialRequest() {
    await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    await this.editMenuItem.click();
    await this.addMoreBtn.click();
    await this.page.getByTestId('testid-autocomplete-items.1.product').click({force: true});
    await this.page.waitForTimeout(500); // Slow down
    await this.page.getByPlaceholder('Search Product...').fill('pai');
        await this.page.waitForTimeout(500); // Slow down

    await this.page.getByPlaceholder('Search Product...').press('Enter');
        await this.page.waitForTimeout(500); // Slow down

    const qtyInput = this.page.getByRole('row', { name: 'Remove Row', exact: true }).getByPlaceholder('Qty');
    await qtyInput.click();
    await qtyInput.fill('2');
    await this.page.getByTestId('material_request-submit-button').click();
    await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Your request is successfully executed');
  }

  async viewMaterialRequest() {
    await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    await this.viewMenuItem.click();
    await this.arrowBackIcon.click();
  }

  async deleteMaterialRequest() {
    await this.page.locator('table tbody tr >> td:last-child button').nth(1).click();
    await this.deleteMenuItem.click();

    if (await this.deleteConfirmBtn.count() > 0 && await this.deleteConfirmBtn.isVisible()) {
      await this.deleteConfirmBtn.click();
    } else {
      const closeAndReviewBtn = this.page.getByRole('button', { name: 'Close and review' });
      if (await closeAndReviewBtn.count() > 0 && await closeAndReviewBtn.isVisible()) {
        await closeAndReviewBtn.click();
      }
    }
    // Optionally, add assertion for success notification
  }

  async viewMaterialRequestInStates() {
    const tabNames = ['All', 'Draft', 'Sent', 'Reserved', 'Processing', 'Cancelled', 'Completed'];

for (const name of tabNames) {
  const tab = this.page.getByRole('tab', { name });
  if (await tab.count() > 0) {
    await tab.waitFor({ state: 'visible', timeout: 10000 });
    await tab.click();
    await this.page.waitForTimeout(1000);

    // Find the first row with the expected name pattern (adjust as needed)
    const row = this.page.getByRole('row', { name: /MR\/.*\s.*\sView/ });
    if (await row.count() > 0 && await row.isVisible()) {
      const actionBtn = row.getByRole('button').nth(3);
      if (await actionBtn.isVisible()) {
        await actionBtn.click();
        const viewMenuItem = this.page.getByRole('menuitem', { name: 'View' });
        if (await viewMenuItem.count() > 0 && await viewMenuItem.isVisible()) {
          await viewMenuItem.click();
          await expect(this.page.locator('#root')).toContainText('Authorized Signatory');
          await this.page.getByRole('button', { name: 'Go back' }).click();
          await this.page.waitForTimeout(500);
        }
      }
    }
  } else {
    console.log(`Tab "${name}" not found or not visible.`);
  }
}
    return true;
  }

  async deleteMaterialRequestInAllStates() {
    const tabs = [
      this.page.getByRole('tab', { name: 'All' }),
      this.page.getByRole('tab', { name: 'Draft' }),
      this.page.getByRole('tab', { name: 'Sent' }),
      this.page.getByRole('tab', { name: 'Reserved' }),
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

module.exports = { MaterialRequestPage };