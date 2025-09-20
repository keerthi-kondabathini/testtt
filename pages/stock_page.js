// pages/StockPage.js
class StockPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    // --- Table / results ---
    this.table = page.getByRole('table');
    this.tableBody = page.locator('tbody');
    this.tableHeaderCells = this.table.locator('thead th');
    this.tableRows = this.table.locator('tbody tr');

    // --- Global search (fallback) ---
    this.searchInput = page
      .getByPlaceholder(/item code|search/i)
      .or(page.getByRole('textbox'));

    // --- Export button ---
    // this.exportBtn =  page.getByRole('button', { name: 'Export' }).click();


    // --- Warehouse filter (generic/select) ---
    this.warehouseFilter = page
      .getByRole('combobox', { name: /warehouse|wh/i })
      .or(page.getByPlaceholder(/warehouse|wh/i));

    // --- Low stock indicator ---
    this.lowStockBadge = page.getByText(/low stock|below threshold/i);

    // --- NAV: left menu entry for Stock ---
    this.stockNavLink = page.getByRole('link', { name: 'Icon Stock', exact: true });

    // --- Product filter + autocomplete ---
    this.productComboboxByLabel = (label = 'Product') =>
      this.page.getByRole('combobox').filter({ hasText: new RegExp(`^${label}$`, 'i') });
    this.productDialogOption = (text = 'Product') =>
      this.page.getByRole('dialog').getByText(new RegExp(text, 'i'));
    this.productAutocompleteTrigger = this.page.getByTestId('testid-autocomplete-product');
    this.productSearchInput = this.page.getByPlaceholder('Search Product...');
    this.productOptionByName = (name) => this.page.getByRole('option', { name });

    // --- Warehouse autocomplete (ST-003) ---
    this.filterComboboxByLabel = (label) =>
      this.page.getByRole('combobox').filter({ hasText: new RegExp(`^${label}$`, 'i') });
    this.filterDialogOption = (text) =>
      this.page.getByRole('dialog').getByText(new RegExp(text, 'i'));
    this.whAutocompleteTrigger = this.page.getByTestId('testid-autocomplete-warehouse');
    this.whSearchInput = this.page.getByPlaceholder('Search Warehouse...');
    this.whOptionByName = (name) => this.page.getByRole('option', { name });

    // --- Top filter (dynamic). IMPORTANT: we don't rely on current label.
    this.topFilterTriggerGeneric = this.page.getByRole('combobox').first();

    // --- Locations & Alerts ---
    this.locationsTrigger = this.page.getByTestId('testid-autocomplete-locations');
    this.alertsSelectBtn = this.page.getByRole('button', { name: /select alerts/i });
    this.alertsOptionByName = (name) =>
      this.page.getByRole('option', { name: new RegExp(`^${name}$`, 'i') });
    this.alertsChipByName = (name) =>
      this.page.getByRole('button', { name: new RegExp(`^${name}$`, 'i') });
  }

  // ---------------- Navigation ----------------
  async open() {
    // Your real route appears to be /stocks
    await this.page.goto('/stocks');
    await this.page.waitForLoadState('networkidle');

    if (!(await this.table.isVisible().catch(() => false))) {
      await this.openViaIconLink();
    }
  }

  async openViaIconLink() {
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Item code search ----------------
  async searchByItemCode(code) {
    await this.searchInput.fill(code);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Product search via autocomplete ----------------
  async searchProductViaAutocomplete({ query, optionToPick, filterLabel = 'Product' }) {
    await this.openViaIconLink();
    await this.productComboboxByLabel(filterLabel).click();
    await this.productDialogOption(filterLabel).click();
    await this.productAutocompleteTrigger.click();
    await this.productSearchInput.fill(query);
    await this.productOptionByName(optionToPick).click();
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Warehouse filter (generic select) ----------------
  async filterByWarehouse(wh) {
    const visible = await this.warehouseFilter.isVisible().catch(() => false);
    if (visible) {
      try {
        await this.warehouseFilter.selectOption({ label: wh });
      } catch {
        await this.warehouseFilter.fill(wh);
        await this.page.keyboard.press('Enter');
      }
    }
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Warehouse filter via autocomplete ----------------
  async filterByWarehouseAutocomplete({ fromLabel = 'Product', toLabel = 'Warehouse', query, optionToPick }) {
    await this.openViaIconLink();
    await this.filterComboboxByLabel(fromLabel).click();
    await this.filterDialogOption(toLabel).click();
    await this.whAutocompleteTrigger.click();
    await this.whSearchInput.fill(query);
    await this.whOptionByName(optionToPick).click();
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Top filter switching (dynamic like Warehouses) ----------------
  /**
   * Always click the FIRST combobox (current chip), then choose the new field
   * from the dialog. This ignores whatever the current label is.
   */
  // AFTER (clean + deterministic)
async selectTopFilter(label) {
  // Always open the current chip (whatever it says now)
  await this.topFilterTriggerGeneric.click();

  // Pick the requested filter in the dialog
  await this.page.getByRole('dialog').getByText(new RegExp(`^${label}$`, 'i')).click();

  // Wait for the dynamic "Search <Label>..." input to appear (stabilizes numeric flows)
  const dynInput = this.page.getByRole('textbox', {
    name: new RegExp(`^Search\\s+${label}\\b`, 'i'),
  });
  await dynInput.waitFor({ state: 'visible', timeout: 5000 });

  await this.page.waitForLoadState('networkidle');
}


  /**
   * Fill the dynamic input whose placeholder becomes "Search <Label>..."
   * e.g., label='In hand' targets placeholder "Search In hand..."
   */
  async typeSearchQuery(label, value) {
    const input = this.page.getByRole('textbox', {
      name: new RegExp(`^Search\\s+${label}\\b`, 'i'),
    });
    await input.click();
    await input.fill(String(value));
    // Apply if button exists, else Enter
    const applyBtn = this.page.getByRole('button', { name: 'apply' });
    if (await applyBtn.isVisible().catch(() => false)) {
      await applyBtn.click();
    } else {
      await this.page.keyboard.press('Enter');
    }
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Numeric filter utilities ----------------
  async getColumnIndex(headerRegex) {
    const count = await this.tableHeaderCells.count();
    for (let i = 0; i < count; i++) {
      const txt = (await this.tableHeaderCells.nth(i).innerText()).trim();
      if (headerRegex.test(txt)) return i;
    }
    throw new Error(`Header not found for ${headerRegex}`);
  }

  async readTopNRows(limit, targetColIdx) {
    const out = [];
    const rowCount = Math.min(await this.tableRows.count(), limit);
    for (let r = 0; r < rowCount; r++) {
      const row = this.tableRows.nth(r);
      const cells = row.getByRole('cell');
      const product   = (await cells.nth(0).innerText()).trim();
      const warehouse = (await cells.nth(1).innerText()).trim();
      const raw = (await cells.nth(targetColIdx).innerText()).trim();
      const value = Number(raw.replace(/[^0-9.-]/g, ''));
      out.push({ product, warehouse, value, raw });
    }
    return out;
  }

  /**
   * Numeric filter workflow:
   * - switch to filter LABEL (e.g., 'In hand')
   * - type numeric threshold into its "Search <Label>..." input
   * - compute top 10 rows > and < threshold for the target column
   */
  async numericFilterTop10({ label, headerRegex, threshold, limit = 10 }) {
    await this.selectTopFilter(label);
    await this.typeSearchQuery(label, threshold);

    const colIdx = await this.getColumnIndex(headerRegex);
    const rows = await this.readTopNRows(100, colIdx);

    const greater = rows.filter(r => r.value > threshold).slice(0, limit);
    const less    = rows.filter(r => r.value < threshold).slice(0, limit);

    return { greater, less, usedColumnIndex: colIdx };
  }

  // ---------------- Locations & Alerts ----------------
  async pickLocation(optionValue) {
    await this.locationsTrigger.click();
    await this.page.getByRole('option', { name: optionValue }).first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectAlerts(alerts = []) {
    await this.alertsSelectBtn.click();
    for (const a of alerts) {
      await this.alertsOptionByName(a).click();
    }
    // If your flow needs toggling chips again, leave this; else remove the loop below.
    for (const a of alerts) {
      await this.alertsChipByName(a).click();
    }
    await this.page.waitForLoadState('networkidle');
  }

  // ---------------- Export ----------------
// Simplified ST-004 test: Focus on selecting export format and verifying download for each type.
// Removed unnecessary steps (e.g., template saving, column checks) to test only format selection and download.



// filepath: /Users/techpranee/Desktop/erp/pages/stock_page.js
// Simplified exportInFormat method: Focus on selecting the format and triggering/verifying download.
// Removed template saving, column checks, and extra clicks to align with your testing goal.

async exportInFormat(format) {
  // Click Export button
await  this.page.getByRole('button', { name: 'Export' }).click();
  
  // Click Options tab
  await this.page.getByRole('tab', { name: 'Options' }).click();
  
  // Click Export Format combobox
  await this.page.getByRole('combobox', { name: 'Export Format' }).click();
  
  // Select the export format option
  await this.page.getByRole('option', { name: format }).click();
  
  // Determine expected button text and message based on format
  const formatName = format.split(' ')[0]; // e.g., 'Excel' from 'Excel (.xlsx)'
  const expectedButtonText = `Export ${formatName.toUpperCase()}`;
  
  // Wait for download event
  const downloadPromise = this.page.waitForEvent('download');
  
  // Click the export button to download
  await this.page.getByRole('button', { name: expectedButtonText }).click();
  
  // Await the download
  const download = await downloadPromise;
  
  
  // Return download and expected success message
  return {
    download,
    expectedMessage: `Data exported successfully as ${formatName}`,
  };
}
  // ---------------- Helpers ----------------
  rowForItem(code) {
    return this.table.getByRole('row', { name: new RegExp(code, 'i') }).first();
  }

  async qtyForItem(code) {
    const row = await this.rowForItem(code);
    await row.waitFor();
    const lastCell = row.getByRole('cell').last();
    const raw = await lastCell.textContent();
    return Number(String(raw || '').replace(/[^0-9.-]/g, ''));
  }
}

module.exports = { StockPage };
