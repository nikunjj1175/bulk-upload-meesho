import { $, $$, browser } from '@wdio/globals';

export { $, $$, browser };

export async function waitForDisplayed(selector, timeout = 15000) {
  const el = await $(selector);
  await el.waitForDisplayed({ timeout });
  return el;
}

export async function waitForClickable(selector, timeout = 15000) {
  const el = await $(selector);
  await el.waitForClickable({ timeout });
  return el;
}

export async function click(selector, timeout = 15000) {
  const el = await waitForClickable(selector, timeout);
  await el.click();
  return el;
}

export async function typeText(selector, value, timeout = 15000) {
  const el = await waitForDisplayed(selector, timeout);
  await el.clearValue();
  await el.setValue(value);
  return el;
}

export async function exists(selector) {
  return (await $(selector)).isExisting();
}

export async function bodyContainsAny(keywords, bodySelector = 'body') {
  const text = (await $(bodySelector).getText()).toLowerCase();
  return keywords.some((word) => text.includes(word.toLowerCase()));
}
