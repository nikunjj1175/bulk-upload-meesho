/**
 * Bulk Catalog Upload — XPath only
 */

export const BulkCatalogXpath = {
  ADD_CATALOG_IN_BULK_BTN: '//button/*[text()="Add Catalog in Bulk"]',

  YOUR_CATEGORIES: '//*[normalize-space(text())="Your Categories"]',
  CATEGORY_KURTI_BOTTOMWEAR: '//*[normalize-space(text())="Kurti With Bottomwear"]',

  FILE_INPUT: '//input[@type="file"]',
  UPLOAD_TEMPLATE: '//*[contains(normalize-space(text()),"Upload template")]',
  CHOOSE_FILE_BTN: '//button[contains(normalize-space(text()),"Choose")]',

  UPLOAD_BTN: '//button/*[normalize-space(text())="Upload"]',

  UPLOAD_ERROR_MSG: '//p[text()="Something went wrong. Please try again."]',
  FILE_UPLOAD_SUCCESS: '//p[contains(text(),"File uploaded successfully.")]',
};

export const BulkCatalogUrls = {
  defaultPage: 'https://supplier.meesho.com/panel/v3/new/cataloging/bulk',
};
