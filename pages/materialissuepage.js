// pages/MaterialIssuePage.js
const { expect } = require('@playwright/test');

class MaterialIssuePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    // Navigation
    this.menuIcon = page.getByTestId('MenuTwoToneIcon');
    this.materialIssueLink = page.getByRole('link', { name: 'Icon Material Issue', exact: true });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.stockAuditsLink = page.getByRole('link', { name: 'Icon Stock Audits' });

    // Form elements
    this.warehouseInput = page.locator('input[name="warehouse"]');
    this.statusSelect = page.locator('#mui-component-select-status');
    this.addRowBtn = page.locator('.MuiStack-root > .MuiBox-root > .MuiButtonBase-root');
    this.itemInput = (index) => page.locator(`input[name="items[${index}].product"]`);
    this.qtyInput = (index) => page.locator(`input[name="items[${index}].qty"]`);
    this.uomInput = (index) => page.locator(`input[name="items[${index}].uom"]`);
    this.autocompleteList = page.locator('.MuiAutocomplete-listbox li');
    this.listbox = page.locator('ul[role="listbox"] li');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.materialRequestAutocomplete = page.getByTestId('testid-autocomplete-material_request');
    this.materialRequestOption = (name) => page.getByRole('option', { name });
    this.yesProceedBtn = page.getByRole('button', { name: 'Yes, Proceed' });
    this.workOrderAutocomplete = page.getByTestId('testid-autocomplete-work_order');
    this.workOrderOption = (name) => page.getByRole('option', { name });

    // Edit
    this.editMenuBtn = page.locator(':nth-child(1) > .css-1n91c92 > .MuiStack-root > #action-option-manu > [data-testid="MoreVertIcon"]');

    this.addMoreBtn = page.getByRole('button', { name: 'Add More' });
    this.markAsIssuedMenuItem = page.getByRole('menuitem', { name: 'Mark as issued' });

    // View
    this.viewLink = page.getByRole('link', { name: 'View' });
    this.backBtn = page.getByTestId('ArrowBackTwoToneIcon');

    // Delete
    this.deleteMenuItem = page.locator('.MuiPaper-root > .MuiList-root > :nth-child(3)');
    this.deleteConfirmBtn = page.locator('.css-1egf66k > .MuiDialog-container > .MuiPaper-root > .MuiDialogActions-root > .MuiStack-root > .MuiButton-contained');

    // Success message
    this.successMessage = page.getByText('Your request is successfully');

    // Tabs and Notifications
    this.draftTab = page.getByRole('tab', { name: 'Draft' });
    this.cancelledTab = page.getByRole('tab', { name: 'Cancelled' });
    this.issuedTab = page.getByRole('tab', { name: 'Issued' });
    this.rejectedTab = page.getByRole('tab', { name: 'Rejected' });
    this.completeTab = page.getByRole('tab', { name: 'Complete' });
    this.acceptedTab = page.getByRole('tab', { name: 'Accepted' });
    this.moreActionsBtn = page.getByRole('cell', { name: 'More actions More actions' }).getByRole('button');
    this.closeAndReviewBtn = page.getByRole('button', { name: 'Close and review' });
    this.notificationsListitem = page.getByLabel('Notifications alt+T').getByRole('listitem');
    this.noDataCell = page.getByRole('cell', { name: 'No data available There are' }).locator('div').first();

    // Authorized Signatory
    this.authorizedSignatory = page.getByText('Authorized Signatory');
  }

  async open() {
    await this.menuIcon.click();
    await this.materialIssueLink.click({ force: true });
  }

  async createMaterialIssue() {
    await this.materialIssueLink.click();
    await this.addBtn.click();
    await this.materialRequestAutocomplete.click();
    await this.materialRequestOption('MR/13/09/25/217').click();
    await this.yesProceedBtn.click();
    await this.workOrderAutocomplete.click();
    await this.workOrderOption('sample product WO-502').click();
    await this.saveBtn.click();

    // Mark as issued
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    await this.markAsIssuedMenuItem.click();

    // Assert success message
    await expect(this.successMessage).toBeVisible();

    return true;  // For test assertion
  }

  async editMaterialIssue() {
    await this.materialIssueLink.click();
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
  await this.page.getByRole('menuitem', { name: 'Edit' }).click();
    await this.workOrderAutocomplete.click();
    await this.workOrderOption('sample product WO-501').click();
    await this.saveBtn.click();

    // Assert success message
    await expect(this.successMessage).toBeVisible();

    return true;  // For test assertion
  }

  async viewMaterialIssue() {
    await this.editMenuBtn.click();
    await this.viewLink.click();
    await this.backBtn.click();

    return true;
  }

  async deleteMaterialIssue(miID, base_URL) {
    // Intercept Soft Delete
    await this.page.route(`${base_URL}/issue_material/softDelete/*`, async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Soft delete intercepted and skipped.' }),
      });
    });

    // Click Delete
    await this.editMenuBtn.click();
    await this.deleteMenuItem.click();
    await this.deleteConfirmBtn.click();

    // Hard Delete
    const hardDeleteResponse = await this.page.request.delete(`${base_URL}/issue_material/delete/${miID}`);
    expect(hardDeleteResponse.status()).toBe(200);

    return true;
  }

  async deleteMaterialIssueInStates() {
    await this.stockAuditsLink.click();
    await this.materialIssueLink.click();

    // Delete in Draft state if row exists
    await this.draftTab.click();
    const row =  this.page.locator('table tbody tr >> td:last-child button').first()

    if (await row.isVisible()) {
    await row.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      // await this.deleteConfirmBtn.click();
      await this.page.getByRole('button', { name: 'Delete' }).click();

  await expect(this.page.getByLabel('Notifications alt+T').getByRole('listitem')).toContainText('Your request is successfully executed');
    }

    // Delete in Cancelled state - skip if no data
    await this.cancelledTab.click();
    if (await this.noDataCell.isVisible()) {
      // No data, skip
    } else {
      // If there are items, add delete logic here
    }

    // For Issued state
    const issuedrow = this.page.locator('table tbody tr >> td:last-child button').first();
    await this.issuedTab.click();
    if (await issuedrow.isVisible()) {
      await issuedrow.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.closeAndReviewBtn.click();
    }

    // For Rejected state
    const rejectedrow = this.page.locator('table tbody tr >> td:last-child button').first();
    await this.rejectedTab.click();
    if (await rejectedrow.isVisible()) {
      await rejectedrow.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.closeAndReviewBtn.click();
    }

    // Delete in Complete state - skip if no data
    await this.completeTab.click();
    if (await this.noDataCell.isVisible()) {
      // No data, skip
    } else {
      // If there are items, add delete logic here
    }

    // For Accepted state
    const acceptedrow = this.page.locator('table tbody tr >> td:last-child button').first();
    await this.acceptedTab.click();
    if (await acceptedrow.isVisible()) {
      await acceptedrow.click();
      await this.page.getByRole('menuitem', { name: 'Delete' }).click();
      await this.closeAndReviewBtn.click();
    }

    return true;  // For test assertion
  }

  async listMaterialIssues() {
    await this.open();
    // Add logic to list issues if needed
    return [];  // Placeholder
  }

  async viewMaterialIssueInStates() {
    await this.materialIssueLink.click();

    // View in Draft state if row exists
    await this.draftTab.click();
    const draftRow = this.page.locator('table tbody tr >> td:last-child button').first();
    if (await draftRow.isVisible()) {
      await draftRow.click();
      await this.page.getByRole('menuitem', { name: 'View' }).click();
      await this.authorizedSignatory.click();
      await this.backBtn.click();
    }

    // View in Cancelled state - skip if no data
    await this.cancelledTab.click();
    if (await this.noDataCell.isVisible()) {
      // No data, skip
    } else {
      // If there are items, add view logic here
    }

    // View in Issued state if row exists
    await this.issuedTab.click();
    const issuedRow = this.page.locator('table tbody tr >> td:last-child button').first();
    if (await issuedRow.isVisible()) {
      await issuedRow.click();
      await this.page.getByRole('menuitem', { name: 'View' }).click();
      await this.authorizedSignatory.click();
      await this.backBtn.click();
    }

    // View in Rejected state if row exists
    await this.rejectedTab.click();
    const rejectedRow = this.page.locator('table tbody tr >> td:last-child button').first();
    if (await rejectedRow.isVisible()) {
      await rejectedRow.click();
      await this.page.getByRole('menuitem', { name: 'View' }).click();
      await this.authorizedSignatory.click();
      await this.backBtn.click();
    }

    // View in Complete state - skip if no data
    await this.completeTab.click();
    if (await this.noDataCell.isVisible()) {
      // No data, skip
    } else {
      // If there are items, add view logic here
    }

    // View in Accepted state if row exists
    await this.acceptedTab.click();
    const acceptedRow = this.page.locator('table tbody tr >> td:last-child button').first();
    if (await acceptedRow.isVisible()) {
      await acceptedRow.click();
      await this.page.getByRole('menuitem', { name: 'View' }).click();
      await this.authorizedSignatory.click();
      await this.backBtn.click();
    }

    return true;  // For test assertion
  }
}

module.exports = { MaterialIssuePage };