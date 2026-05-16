import { browser } from '@wdio/globals';
import BasePage from './base.page.js';
import { LoginXpath, LoginUrls } from '../selectors/login.selectors.js';
import { click, typeText, exists } from '../support/element.helper.js';

class LoginPage extends BasePage {
  get url() {
    return process.env.MEESHO_LOGIN_URL;
  }

  async open() {
    await super.open(this.url);
    await browser.waitUntil(
      async () =>
        (await exists(LoginXpath.EMAIL_INPUT)) || (await exists(LoginXpath.LOGIN_BUTTON)),
      { timeout: 30000, timeoutMsg: 'Login page did not load' },
    );
  }

  async login(email, password) {
    await typeText(LoginXpath.EMAIL_INPUT, email);
    await typeText(LoginXpath.PASSWORD_INPUT, password);
    await click(LoginXpath.LOGIN_BUTTON);
  }

  async waitForDashboard() {
    await this.waitUntilUrlExcludes(
      LoginUrls.loginPathFragments,
      60000,
      'Still on login page (OTP/CAPTCHA?)',
    );
  }

  async isDashboardVisible() {
    const url = await this.getCurrentUrl();
    return LoginUrls.loginPathFragments.every((f) => !url.includes(f));
  }
}

export default new LoginPage();
