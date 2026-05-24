/**
 * Inventory / Out of Stock — XPath only
 * DevTools → Copy XPath → અહીં paste કરો
 */

export const InventoryXpath = {
  // Inventory tab (update if needed)
  INVENTORY_TAB: '//*[normalize-space(text())="Inventory"]',

  // Popup after Inventory tab
  GOT_IT_BTN: '//button[text()="GOT IT"]',

  // Out of Stock section/tab (update if needed)
  OUT_OF_STOCK_TAB: '//p[contains(text(),"Out of Stock (")]',

  // Select all rows
  SELECT_ALL_ROWS: '//label/input[@aria-label="select all rows"]/..',

  // Pause Selected
  PAUSE_SELECTED_BTN: '//button[text()="Pause Selected"]',
};

