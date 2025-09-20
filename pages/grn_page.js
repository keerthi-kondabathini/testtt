// pages/GRNPage.js
const { expect } = require('@playwright/test');

class GRNPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    // Common buttons
    this.saveBtn = page.getByRole('button', { name: /^save$/i });
    this.goToProductsBtn = page.getByRole('button', { name: /go to products/i });

    // Product entries area
    this.expandChevron = page.getByTestId('KeyboardArrowRightIcon').locator('xpath=..').locator('xpath=..').locator('button').first();
    this.addEntryBtn = page.getByTestId('AddIcon').locator('xpath=..').locator('button').first();
    this.inputs = page.locator('.MuiInputBase-root input'); // batch & qty style inputs in your UI
    this.firstCombobox = page.locator('[role="combobox"]').first();
    this.option = page.locator('[role="option"]');

    // Autocomplete inputs
    this.whInput = page.locator('input[name="warehouse"]');
    this.poInput = page.locator('input[name="purchase_order"]');
    this.autocompleteList = page.locator('.MuiAutocomplete-listbox li');

    // New locators for GRN creation steps
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.grnHeading = page.locator('h1');  // For 'GRN (Goods Receipt)'
    this.setupTab = page.getByRole('tab', { name: 'Setup' });
    this.purchaseOrderAutocomplete = page.getByTestId('testid-autocomplete-purchase_order');
    this.purchaseOrderOption = (name) => page.getByRole('option', { name });  // Dynamic for any PO name
    this.confirmAutoFillHeading = page.getByRole('heading');  // For 'Confirm Auto-Fill'
    this.yesProceedBtn = page.getByRole('button', { name: 'Yes, Proceed' });
    this.continueToItemsBtn = page.getByRole('button', { name: 'Continue to Items Received' });

    // New locators for full GRN process
    this.itemsReceivedTab = page.locator('[id="radix-:ram:-trigger-items-received"]');
    this.showBatchesBtn = page.getByRole('cell', { name: 'Show Batches & Cost Breakdown' }).getByRole('button');
    this.addBatchBtn = page.getByRole('button', { name: 'Add Batch' });
    this.quantityInput = page.getByPlaceholder('Enter quantity');
    this.conditionCombobox = page.locator('[id=":rdt:-form-item"]');  // First condition
    this.conditionOption = (name) => page.getByRole('option', { name });
    this.secondQuantityInput = page.getByRole('row', { name: 'B-02 0', exact: true }).getByPlaceholder('Enter quantity');
    this.secondConditionCombobox = page.locator('[id=":reb:-form-item"]');
    this.nextChargesBtn = page.getByRole('button', { name: 'Next: Charges' });
    this.chargesTab = page.locator('[id="radix-:ram:-trigger-indirect-charges"]');
    this.addChargeBtn = page.getByRole('button', { name: 'Add Charge' });
    this.chargeTypeCombobox = page.getByRole('combobox').filter({ hasText: 'Select type' });
    this.chargeTypeOption = (name) => page.getByRole('option', { name });
    this.chargeAmountInput = page.getByRole('spinbutton').first();
    this.secondChargeAmountInput = page.getByRole('spinbutton').nth(2);
    this.thirdChargeAmountInput = page.getByRole('row', { name: 'INR 0.00' }).getByRole('spinbutton').first();
    this.saveContinueBtn = page.getByRole('button', { name: 'Save and Continue' });
    this.qualityTab = page.locator('[id="radix-:ram:-trigger-quality-check"]');
    this.skipQCRadio = page.locator('div').filter({ hasText: /^Skip QC$/ }).getByRole('radio');
    this.proceedStoreBtn = page.getByRole('button', { name: 'Proceed to Store Acceptance' });
    this.storeAcceptanceLabel = page.getByLabel('Store Acceptance');
    this.reviewSubmitBtn = page.getByRole('button', { name: 'Review and Submit' });
    this.reviewSubmitTab = page.locator('[id="radix-:ram:-trigger-review-submit"]');
    this.sendApprovalBtn = page.getByRole('button', { name: 'Send For Approval' });
    this.dashboardLink = page.getByRole('link', { name: 'Icon Dashboard' });
    this.approvalLink = page.locator('div')
      .filter({ hasText: /Approval needed for Grn/ })
      .filter({ hasText: /Requested by:\s*srinivas/i })
      .first()
      .getByRole('link');
    this.manageApprovalBtn = page.getByRole('button', { name: 'Manage Approval Actions' });
    this.grnListLink = page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' });

    // Edit GRN with QC locators
    this.editMenuItem = page.getByRole('menuitem', { name: 'Edit' });
    this.backToStoreAcceptanceBtn = page.getByRole('button', { name: 'Back to Store Acceptance' });
    this.backToQualityCheckBtn = page.getByRole('button', { name: 'Back to Quality Check' });
    this.performQCRadio = page.locator('div').filter({ hasText: /^Perform QC$/ }).getByRole('radio');
    this.qcSpinbutton = page.getByRole('spinbutton');
    this.confirmBtn = page.getByRole('button', { name: 'Confirm' });
    this.notificationsListitem = page.getByLabel('Notifications alt+T').getByRole('listitem');

    // New locators for viewing GRN
    this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
    this.rootLocator = page.locator('#root');
    this.handlingChargeText = page.getByText('Handling Charge per unit :');

    // Add new locators for the delete GRN in draft state steps
    this.draftTab = page.getByRole('tab', { name: 'Draft' });
    this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
    this.deleteConfirmBtn = page.getByRole('button', { name: 'Delete' });

    // Add new locators for the different GRN state tabs
    this.qcPendingTab = page.getByRole('tab', { name: 'Qc pending' });
    this.qcSkippedTab = page.getByRole('tab', { name: 'Qc skipped' });
    this.qcCompletedTab = page.getByRole('tab', { name: 'Qc completed' });
    this.acceptedTab = page.getByRole('tab', { name: 'Accepted' });
    this.completedTab = page.getByRole('tab', { name: 'Completed', exact: true });
    this.cancelledTab = page.getByRole('tab', { name: 'Cancelled' });

    this.closeAndReviewBtn = page.getByRole('button', { name: 'Close and review' });
  }

  async clickAdd() {
    await this.addButton.click();
    await this.page.waitForTimeout(300); // small settle
  }

  async pickFirstFromAutocomplete(input) {
    await input.click();
    await expect(this.autocompleteList.first()).toBeVisible();
    await this.autocompleteList.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectWarehouseFirst() {
    if (await this.whInput.count()) {
      await this.pickFirstFromAutocomplete(this.whInput);
    }
  }

  async selectPurchaseOrderFirst() {
    if (await this.poInput.count()) {
      await this.pickFirstFromAutocomplete(this.poInput);
    }
  }

  async goToProducts() {
    await this.goToProductsBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async expandFirstProduct() {
    // click the chevron button near KeyboardArrowRightIcon
    await this.expandChevron.click();
    await this.page.waitForTimeout(200);
  }

  async clickAddEntry() {
    await this.addEntryBtn.click();
    await this.page.waitForTimeout(200);
  }

  async fillEntry({ batchPrefix = 'batch_', qty = '1', conditionIndex = 0 }) {
    // Batch id (first input)
    const randomName = `${batchPrefix}${Math.random().toString(36).slice(2, 7)}`;
    await this.inputs.first().click();
    await this.inputs.first().fill(randomName);

    // Quantity (second input)
    await this.inputs.nth(1).click();
    await this.inputs.nth(1).fill(String(qty));

    // Received condition combobox (first combobox in the entry row)
    await this.firstCombobox.click();
    await expect(this.option.first()).toBeVisible();
    // pick by index (0,1, last)
    if (conditionIndex === -1) {
      await this.option.last().click();
    } else {
      await this.option.nth(conditionIndex).click();
    }
  }

  async saveLine() {
    await this.page.getByRole('button', { name: /^save$/i }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async saveGRN() {
    await this.saveBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  // Add a new method for the full GRN creation process with validations
  async createFullGRN() {
    // Navigate and add GRN
    await this.page.goto('https://staging.erpz.in/login');
    await this.page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' }).click();
    await this.addButton.click();
    await expect(this.grnHeading).toContainText('GRN (Goods Receipt)');
    await expect(this.setupTab).toContainText('Setup');

    // Select purchase order
    await this.purchaseOrderAutocomplete.click();
    await this.page.getByText('PO/25-26/274').click();
    await expect(this.confirmAutoFillHeading).toContainText('Confirm Auto-Fill');
    await this.yesProceedBtn.click();
    await this.continueToItemsBtn.click();
    await expect(this.page.getByRole('tab', { name: 'Items' })).toBeVisible();

    // Add batches
// Locate by row content (Metal Rod) → then Actions dropdown
  await this.page.getByLabel('Items').locator('div').filter({ hasText: 'Items Received' }).first().click();
    await this.addBatchBtn.click();
    await this.quantityInput.click();
    await this.quantityInput.fill('5');
  await this.page.getByRole('combobox').click();
    await this.conditionOption('Defective').click();
    await this.addBatchBtn.click();
    await this.secondQuantityInput.click();
    await this.secondQuantityInput.fill('3');

    // Next to Charges
    await this.nextChargesBtn.click();

    // Add charges
    await this.addChargeBtn.click();
    await this.chargeTypeCombobox.click();
    await this.chargeTypeOption('Shipping').click();
    await this.chargeAmountInput.click();
    await this.chargeAmountInput.fill('0.98');
    await this.addChargeBtn.click();
    await this.chargeTypeCombobox.click();
    await this.page.getByText('Handling').click();
    await this.page.getByRole('row', { name: 'INR 0.00' }).getByPlaceholder('Description...').click();
    await this.secondChargeAmountInput.click();
    await this.secondChargeAmountInput.fill('2');
    await this.addChargeBtn.click();
    await this.chargeTypeCombobox.click();
    await this.page.getByText('Insurance').click();
    await this.thirdChargeAmountInput.click();
    await this.thirdChargeAmountInput.fill('1');
    await expect(this.page.getByLabel('Charges')).toMatchAriaSnapshot(`- cell "8"`);

    // Save and Continue
    await this.saveContinueBtn.click();

    // Skip QC
    await this.skipQCRadio.click();
    await this.proceedStoreBtn.click();
    await expect(this.storeAcceptanceLabel).toContainText('Accepted Items for StorageBatch DetailsStorage LocationMetal RodQC SKIPPEDBatch: B-01Qty: 5 numberLocation splitting is unavailable because this warehouse does not support location-level storage. The entire quantity will be stored at the warehouse level.Metal RodQC SKIPPEDBatch: B-02Qty: 3 numberLocation splitting is unavailable because this warehouse does not support location-level storage. The entire quantity will be stored at the warehouse level.');

    // Review and Submit
    await this.reviewSubmitBtn.click();
    await this.sendApprovalBtn.click();

    // // Approval process
    // await this.dashboardLink.click();
    // await this.approvalLink.click();
    // await this.manageApprovalBtn.click();
    // await this.page.getByRole('button', { name: 'Approve' }).click();
    // await this.page.getByRole('button', { name: 'Confirm' }).click();
  }

  // Add a new method for editing GRN with QC
  async editGRNWithQC(grnRowName = 'Select row 68c80419101115972a142989 GRN/25-09/0442 PO/25-26/274 View Purchase') {
    await this.page.goto('https://staging.erpz.in/login');
    await this.page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' }).click();
    await this.page.getByRole('row', { name: grnRowName }).getByRole('button').nth(2).click();
    await this.editMenuItem.click();
    await this.backToStoreAcceptanceBtn.click();
    await this.backToQualityCheckBtn.click();
    await this.performQCRadio.click();
    await this.qcSpinbutton.click();
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('button', { name: 'Proceed to Store Acceptance' }).click();
    await this.confirmBtn.click();
    await this.page.waitForTimeout(10000); // small settle
    await this.page.getByRole('button', { name: 'Proceed to Store Acceptance' }).click();
    await expect(this.notificationsListitem).toContainText('Quality check is still pending for one or more batches. Please wait until the QC team completes their review before proceeding.');
  }

  // Add a new method for viewing GRN with validations
  async viewGRN(grnRowName = 'Select row 68c802c47dbec2977d349817 GRN/25-09/0441 PO/25-26/274 View Purchase') {
    await this.page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' }).click();
    await this.page.getByRole('row', { name: grnRowName }).getByRole('button').nth(2).click();
    await this.viewMenuItem.click();
    await expect(this.rootLocator).toContainText('Additional Details');
    await this.handlingChargeText.click();
  }

  // Add a new method for deleting GRN in draft state
  async deleteGRNInDraft(grnRowName = 'Select row 68c7f68c101115972a14041d GRN/25-09/0425 PO/25-26/274 View Purchase') {
    await this.page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' }).click();
    await this.draftTab.click();
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    await this.deleteMenuItem.click();
    await this.deleteConfirmBtn.click();
    await expect(this.notificationsListitem).toContainText('Your request is successfully executed');
  }

  // Add a generic method for deleting GRN in a specific state
  async deleteGRNInState(tabLocator, grnRowName) {
    await this.page.getByRole('link', { name: 'Icon GRN (Goods Receipt)' }).click();
    await tabLocator.click();
    await this.page.locator('table tbody tr >> td:last-child button').first().click();
    await this.deleteMenuItem.click();
    await this.closeAndReviewBtn.click();
  }
}

module.exports = { GRNPage };
