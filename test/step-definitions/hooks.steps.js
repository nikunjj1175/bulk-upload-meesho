import path from 'node:path';
import { Before, After } from '@wdio/cucumber-framework';
import { browser } from '@wdio/globals';
import { validateEnv, ensureDir, resolveFromRoot, getRootDir } from '../support/utils/env.js';
import { getAllUploadFiles } from '../support/utils/file-picker.js';

Before(async function () {
  validateEnv();
  ensureDir(resolveFromRoot('./screenshots'));
  ensureDir(resolveFromRoot(process.env.UPLOAD_FOLDER || './upload-files'));

  this.uploadFiles = getAllUploadFiles();
  this.uploadResults = [];

  const fileCount = this.uploadFiles.length;
  const perFileMs = Number(process.env.UPLOAD_SUCCESS_TIMEOUT_MS) || 180000;
  const minTimeout = fileCount * (perFileMs + 60000);

  if (Number(process.env.TEST_TIMEOUT) < minTimeout) {
    console.log(
      `[setup] ${fileCount} file(s) in queue. Recommend TEST_TIMEOUT >= ${minTimeout}ms`,
    );
  }

  console.log(`[setup] Upload queue (${fileCount}):`);
  this.uploadFiles.forEach((f, i) => console.log(`  ${i + 1}. ${f.name}`));
});

After(async function () {
  if (this.result?.status !== 'FAILED') return;

  const safeName = (this.pickle?.name || 'scenario')
    .replace(/[^\w-]+/g, '-')
    .toLowerCase();
  const screenshotPath = path.join(
    getRootDir(),
    'screenshots',
    `fail-${safeName}-${Date.now()}.png`,
  );
  await browser.saveScreenshot(screenshotPath);
  console.log(`[screenshot] ${screenshotPath}`);
});
