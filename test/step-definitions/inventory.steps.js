import { When, Then } from '@wdio/cucumber-framework';
import inventoryPage from '../pageobjects/inventory.page.js';
import { pauseForDemo } from '../support/utils/pause.js';

When('I go to Inventory tab', async () => {
  await inventoryPage.openInventory();
  await pauseForDemo();
});

When('I open Out of Stock', async () => {
  await inventoryPage.openOutOfStock();
  await pauseForDemo();
});

When('I select all rows', async () => {
  await inventoryPage.selectAllRows();
  await pauseForDemo();
});

When('I pause selected rows', async () => {
  await inventoryPage.pauseSelected();
  await pauseForDemo();
});

When('I pause all out of stock items until one or fewer remain', async () => {
  await inventoryPage.pauseOutOfStockWhileMoreThanOne();
  await pauseForDemo();
});

Then('I refresh the page', async () => {
  await inventoryPage.refreshPage();
  await pauseForDemo();
});

