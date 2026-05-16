import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import loginPage from '../pageobjects/login.page.js';
import { pauseForDemo } from '../support/utils/pause.js';

Given('I am on the Meesho supplier login page', async () => {
  await loginPage.open();
  await pauseForDemo();
});

When('I sign in with credentials from environment', async () => {
  await loginPage.login(process.env.MEESHO_EMAIL, process.env.MEESHO_PASSWORD);
  await pauseForDemo();
});

Then('I should land on the supplier dashboard', async () => {
  await loginPage.waitForDashboard();
  expect(await loginPage.isDashboardVisible()).toBe(true);
  await pauseForDemo();
});
