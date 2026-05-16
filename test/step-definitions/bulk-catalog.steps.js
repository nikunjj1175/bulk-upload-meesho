import { When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import bulkCatalogPage from '../pageobjects/bulk-catalog.page.js';
import { pauseForDemo } from '../support/utils/pause.js';

When('I navigate to the bulk catalog upload page', async () => {
  await bulkCatalogPage.openBulkUploadPage();
  await pauseForDemo();
});

When(
  'I upload each excel file one by one waiting for success before the next',
  async function () {
    this.uploadResults = await bulkCatalogPage.uploadFilesSequentially(this.uploadFiles);
    await pauseForDemo(2000);
  },
);

Then('all files from the upload folder should be uploaded successfully', async function () {
  const results = this.uploadResults || [];
  const failed = results.filter((r) => r.status === 'failed');
  const passed = results.filter((r) => r.status === 'success');

  console.log('\n--- Upload summary ---');
  results.forEach((r) => {
    console.log(`  ${r.status === 'success' ? '✓' : '✗'} [${r.index}] ${r.name}`);
  });
  console.log(`  Total: ${results.length} | Success: ${passed.length} | Failed: ${failed.length}`);

  expect(results.length).toBe(this.uploadFiles.length);
  expect(failed.length).toBe(0);
});
