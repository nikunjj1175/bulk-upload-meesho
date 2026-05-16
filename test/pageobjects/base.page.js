import { browser } from '@wdio/globals';

export default class BasePage {
  async open(url) {
    await browser.url(url);
  }

  async getCurrentUrl() {
    return browser.getUrl();
  }

  async waitUntilUrlExcludes(fragments, timeout = 60000, timeoutMsg) {
    await browser.waitUntil(
      async () => {
        const url = await this.getCurrentUrl();
        return fragments.every((fragment) => !url.includes(fragment));
      },
      { timeout, timeoutMsg },
    );
  }

  async pause(ms = 2000) {
    await browser.pause(ms);
  }
}
