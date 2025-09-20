const { expect } = require('@playwright/test');

class StockAuditPage {
  constructor(page) {
    this.page = page;
    this.menuIcon = page.getByTestId('MenuTwoToneIcon');
    this.stockAuditLink = page.locator('a[href="/stock_audit"]').first();
    this.addAuditBtn = page.locator(':nth-child(2) > .MuiStack-root > .MuiButtonBase-root');
    this.warehouseInput = page.locator('input[name="warehouse"]');
    this.autocompleteList = page.locator('.MuiAutocomplete-listbox li');
    this.auditTypeSelect = page.locator('#mui-component-select-audit_type');
    this.auditTypeOptions = page.locator('.MuiList-root [role="option"]');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.actionMenuBtn = page.locator('#action-option-manu');
    this.editMenuItem = page.getByRole('menuitem', { name: 'Edit' });
    this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
    this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteConfirmBtn = page.getByRole('button', { name: 'Delete' });
    this.goBackBtn = page.getByRole('button', { name: 'Go back' });
    this.reviewStockBtn = page.getByRole('button', { name: 'Review Stock' });
    this.addProductsBtn = page.getByRole('button', { name: 'Add Products' });
    this.searchInput = page.locator('input[placeholder="Search..."]');
    this.actualSpan = page.getByText('Actual');
    this.reviewStocksBtn = page.getByRole('button', { name: 'Review Stocks' });
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
    this.reconcileBtn = page.getByRole('button', { name: 'Reconcile' });
    this.accountCircleIcon = page.getByTestId('AccountCircleOutlinedIcon');
    this.listItemText = page.locator('.MuiListItemText-root .MuiTypography-body1');
    this.stockAuditsLink = page.getByRole('link', { name: 'Icon Stock Audits' });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.warehouseAutocomplete = page.getByTestId('testid-autocomplete-warehouse');
    this.searchWarehouseInput = page.getByPlaceholder('Search Warehouse...');
    this.scheduleDateBtn = page.getByRole('button', { name: 'Schedule Date' });
    this.thursdayBtn = page.getByRole('button', { name: 'Thursday, September 25th,' });
    // Add a new locator to the StockAuditPage constructor for row actions (for any row 1-10)
    this.rowActionBtn = (index = 0) => this.page.locator('table tbody tr').nth(index).locator('td:last-child button');

    // Add locators for tabs and product text
    this.allProductText = this.page.getByRole('tab', { name: 'All' });
    this.draftTab = this.page.getByRole('tab', { name: 'Draft' });
    this.inProgressTab = this.page.getByRole('tab', { name: 'In progress' });
    this.confirmedTab = this.page.getByRole('tab', { name: 'Confirmed' });
    this.reconciledTab = this.page.getByRole('tab', { name: 'Reconcilled' });
    this.inTransitTab = this.page.getByRole('tab', { name: 'In Transit' });
    this.wipTab = this.page.getByRole('tab', { name: 'WIP' });
    this.openDemandTab = this.page.getByRole('tab', { name: 'Open Demand' });
  }

  async open() {
    await this.menuIcon.click();
    await this.stockAuditLink.click({ force: true });
  }

  async createStockAudit() {
    await this.open();
    await this.addAuditBtn.click();
    await this.page.waitForTimeout(1000);

    if (await this.warehouseInput.isVisible()) {
      await this.warehouseInput.click();
      await this.autocompleteList.first().click();
    }

    if (await this.auditTypeSelect.isVisible()) {
      await this.auditTypeSelect.click();
      await this.auditTypeOptions.nth(1).click();
    }

    // Intercept create API
    const createPromise = this.page.waitForResponse(r => r.url().includes('/stock_audit/create') && r.request().method() === 'POST');
    await this.saveBtn.click();
    const response = await createPromise;
    expect(response.status()).toBe(200);
    const body = await response.json();
    return body.data.id;
  }

  async createStockAuditWithWarehouseAndDate() {
    await this.stockAuditsLink.click();
    await this.addBtn.click();
    await this.warehouseAutocomplete.click();
  

    await this.searchWarehouseInput.fill('dummy');
    await this.page.waitForTimeout(1000);

    await this.searchWarehouseInput.press('Enter');

    await this.scheduleDateBtn.click({ force: true });

    await this.thursdayBtn.click();

    await this.saveBtn.click();
    // Optionally, add an assertion for success message if available
    return true;
  }

  async editStockAudit() {
    await this.actionMenuBtn.click();
    await this.editMenuItem.click();
    await this.accountCircleIcon.first().click();
    await this.listItemText.first().click();
    await this.accountCircleIcon.nth(1).click();
    await this.listItemText.first().click();
    await this.saveBtn.click();
    await this.page.waitForTimeout(500);
    await this.page.getByRole('button', { name: 'Start' }).click();
    await this.page.waitForTimeout(500);
    await this.goBackBtn.click();
    await this.page.waitForTimeout(500);
    await this.actionMenuBtn.click();
    await this.editMenuItem.click();
    await this.page.waitForTimeout(500);
    await this.reviewStockBtn.click();
    await this.page.waitForTimeout(500);
    await this.addProductsBtn.click();
    await this.page.waitForTimeout(1000);

    if (await this.searchInput.isVisible()) {
      await this.searchInput.first().click();
      await this.autocompleteList.first().click();
    }

    if (await this.actualSpan.isVisible()) {
      const input = this.actualSpan.locator('xpath=..').locator('input');
      await input.click();
      await input.fill('10');
    }

    await this.saveBtn.click();
    await this.page.waitForTimeout(500);
    await this.reviewStocksBtn.click();
    await this.page.waitForTimeout(1000);
    await this.submitBtn.click();
    await this.page.waitForTimeout(500);
    await this.reconcileBtn.click();
    await this.goBackBtn.click();
  }

  async viewStockAudit() {
    await this.actionMenuBtn.click();
    await this.viewMenuItem.click();
    await this.goBackBtn.click();
  }

  async deleteStockAudit(saId, base_URL) {
    // Intercept soft delete
    await this.page.route(`${base_URL}/stock_audit/softDelete/*`, async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Soft delete intercepted and skipped.' }),
      });
    });

    await this.actionMenuBtn.click();
    await this.deleteMenuItem.click();
    await this.deleteConfirmBtn.click();

    // Hard delete
    const response = await this.page.request.delete(`${base_URL}/stock_audit/delete/${saId}`);
    expect(response.status()).toBe(200);
  }

  // Update viewStockDataByType to use the new tabs
  async viewStockDataByType() {
    await this.page.waitForTimeout(500);

    const viewInTab = async (tab) => {
      await tab.click();
      for (let i = 0; i < 10; i++) {
        const row = this.page.locator('table tbody tr').nth(i);
        if (await row.count() > 0 && await row.isVisible()) {
          const buttons = row.locator('td:last-child button');
          if (await buttons.count() > 0 && await buttons.first().isVisible()) {
            await buttons.first().click();
            const viewMenuItem = this.page.getByRole('menuitem', { name: 'View' });
            if (await viewMenuItem.count() > 0 && await viewMenuItem.isVisible()) {
              await viewMenuItem.click();
              await expect(this.page.getByRole('heading', { name: 'Stock Deviation Report' })).toBeVisible();
              await this.page.getByRole('button', { name: 'Go back' }).click();
            }
            break;
          }
        }
      }
    };

    // Use the new tabs
    await viewInTab(this.draftTab);
    await viewInTab(this.inProgressTab);
    await viewInTab(this.confirmedTab);
    await viewInTab(this.reconciledTab);

    return true;
  }

  async deleteStockAuditInStates() {

    // Delete in All tab
    await this.allProductText.click();
    const allRow = this.page.locator('table tbody tr >> td:last-child button').first();
    if (await allRow.isVisible()) {
      await allRow.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.page.getByRole('button', { name: 'Delete' }).click();
    }

    // Delete in In progress tab
    await this.inProgressTab.click();
    const inProgressRow = this.page.locator('table tbody tr >> td:last-child button').first();
    if (await inProgressRow.isVisible()) {
      await inProgressRow.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.page.getByRole('button', { name: 'Delete' }).click();
    }

    // Delete in Confirmed tab
    await this.confirmedTab.click();
    const confirmedActionsBtn = this.page.getByRole('cell', { name: 'More actions More actions' }).getByRole('button');
    if (await confirmedActionsBtn.isVisible()) {
      await confirmedActionsBtn.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.page.getByRole('button', { name: 'Delete' }).click();
    }

    // Delete in Reconcilled tab
    await this.reconciledTab.click();
    const reconcilledRow = this.page.getByRole('row', { name: 'Select row 68c2b302c876fc2214c431a4 dummy1 View Warehouse 12 Sep 2025' }).getByRole('button').nth(3);
    if (await reconcilledRow.isVisible()) {
      await reconcilledRow.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.page.getByRole('button', { name: 'Delete' }).click();
    }

    return true;
  }

  async deleteStockAuditInAllStates() {
    // Array of tab locators for all states
    const tabs = [
      this.allProductText,
      this.draftTab,
      this.inProgressTab,
      this.confirmedTab,
      this.reconciledTab,
      this.inTransitTab,
      this.wipTab,
      this.openDemandTab
    ];

    for (const tab of tabs) {
      if (await tab.count() > 0 && await tab.isVisible()) {
        await tab.click();
        await this.page.waitForTimeout(500);

        // Try up to 10 rows in each tab
        for (let i = 0; i < 10; i++) {
          const rowBtn = this.page.locator('table tbody tr').nth(i).locator('td:last-child button');
          if (await rowBtn.count() > 0 && await rowBtn.first().isVisible()) {
            await rowBtn.first().click();
            const deleteMenuItem = this.page.getByRole('menuitem', { name: 'Delete' });
            if (await deleteMenuItem.count() > 0 && await deleteMenuItem.isVisible()) {
              await deleteMenuItem.click();
              const deleteConfirmBtn = this.page.getByRole('button', { name: 'Delete' });
              if (await deleteConfirmBtn.count() > 0 && await deleteConfirmBtn.isVisible()) {
                await deleteConfirmBtn.click();
                  await this.page.waitForTimeout(500);

              }
            }
            break; // Only delete one per tab
          }
        }
      }
    }
    return true;
  }
}

module.exports = { StockAuditPage };
