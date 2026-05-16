import { $, browser } from '@wdio/globals';
import BasePage from './base.page.js';
import { BulkCatalogXpath, BulkCatalogUrls } from '../selectors/bulk-catalog.selectors.js';
import { CommonXpath } from '../selectors/common.selectors.js';
import { click, exists } from '../support/element.helper.js';
import { deleteUploadedFile } from '../support/utils/file-picker.js';

class BulkCatalogPage extends BasePage {
  get bulkUploadUrl() {
    return process.env.MEESHO_BULK_UPLOAD_URL || BulkCatalogUrls.defaultPage;
  }

  get successTimeout() {
    return Number(process.env.UPLOAD_SUCCESS_TIMEOUT_MS) || 180000;
  }

  get categoryXpath() {
    const name = process.env.BULK_CATEGORY_NAME?.trim();
    return name
      ? `//*[normalize-space(text())="${name}"]`
      : BulkCatalogXpath.CATEGORY_KURTI_BOTTOMWEAR;
  }

  async openBulkUploadPage() {
    await super.open(this.bulkUploadUrl);
    await this.pause(2000);
    await this.clickAddCatalogInBulk();
  }

  async clickAddCatalogInBulk() {
    await click(BulkCatalogXpath.ADD_CATALOG_IN_BULK_BTN, 20000);
    await this.pause(1500);
  }

  async waitForYourCategories() {
    await browser.waitUntil(
      async () => await exists(BulkCatalogXpath.YOUR_CATEGORIES),
      { timeout: 30000, timeoutMsg: 'Your Categories section not visible' },
    );
  }

  async selectCategoryAndOpenUpload() {
    await this.waitForYourCategories();
    await click(this.categoryXpath, 20000);
    await this.pause(1500);
    await this.waitForUploadTemplateArea();
  }

  async waitForUploadTemplateArea() {
    await browser.waitUntil(
      async () =>
        (await exists(BulkCatalogXpath.FILE_INPUT)) ||
        (await exists(BulkCatalogXpath.UPLOAD_TEMPLATE)),
      { timeout: 45000, timeoutMsg: 'Upload area not visible' },
    );
  }

  async uploadExcelFile(filePath) {
    const remotePath = await browser.uploadFile(filePath);

    if (await exists(BulkCatalogXpath.CHOOSE_FILE_BTN)) {
      await click(BulkCatalogXpath.CHOOSE_FILE_BTN);
    }

    const input = await $(BulkCatalogXpath.FILE_INPUT);
    await input.waitForExist({ timeout: 15000 });
    await input.setValue(remotePath);
  }

  async clickUploadButton() {
    if (await exists(BulkCatalogXpath.UPLOAD_BTN)) {
      await click(BulkCatalogXpath.UPLOAD_BTN);
    }
  }

  async waitForFileUploadSuccess(fileName) {
    await browser.waitUntil(
      async () => await exists(BulkCatalogXpath.FILE_UPLOAD_SUCCESS),
      {
        timeout: this.successTimeout,
        interval: 1000,
        timeoutMsg: `"File uploaded successfully." not shown for: ${fileName}`,
      },
    );
    console.log(`[upload] ✓ ${fileName} — success message visible`);
  }

  /** Next file માટે: refresh → Add Catalog in Bulk → category → upload area */
  async refreshAndStartNextUpload() {
    await browser.refresh();
    await this.pause(3000);
    await this.clickAddCatalogInBulk();
    await this.selectCategoryAndOpenUpload();
  }

  async prepareForUpload(index) {
    if (index === 0) {
      await this.selectCategoryAndOpenUpload();
      return;
    }
    await this.refreshAndStartNextUpload();
  }

  async uploadFilesSequentially(files) {
    const results = [];
    const stopOnFail = process.env.STOP_ON_UPLOAD_FAILURE !== 'false';

    for (let i = 0; i < files.length; i++) {
      const { name, fullPath } = files[i];
      console.log(`\n[${i + 1}/${files.length}] ${name}`);

      try {
        await this.prepareForUpload(i);
        await this.uploadExcelFile(fullPath);
        await this.clickUploadButton();
        await this.waitForFileUploadSuccess(name);
        deleteUploadedFile(fullPath);
        results.push({ name, status: 'success', index: i + 1 });
      } catch (err) {
        console.error(`[${i + 1}/${files.length}] ✗ ${err.message}`);
        results.push({ name, status: 'failed', index: i + 1, error: err.message });
        if (stopOnFail) throw err;
      }
    }

    return results;
  }

  async getPageText() {
    return $(CommonXpath.BODY).getText();
  }
}

export default new BulkCatalogPage();
