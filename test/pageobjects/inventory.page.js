import { browser } from '@wdio/globals';
import BasePage from './base.page.js';
import { InventoryXpath } from '../selectors/inventory.selectors.js';
import { click, exists, waitForDisplayed } from '../support/element.helper.js';

const MAX_OUT_OF_STOCK_CYCLES = 100;

class InventoryPage extends BasePage {
  async openInventory() {
    await click(InventoryXpath.INVENTORY_TAB, 30000);
    await this.pause(1500);
    await this.dismissGotItModal();
  }

  async dismissGotItModal() {
    if (await exists(InventoryXpath.GOT_IT_BTN)) {
      await click(InventoryXpath.GOT_IT_BTN, 15000);
      await this.pause(500);
    }
  }

  async openOutOfStock() {
    await click(InventoryXpath.OUT_OF_STOCK_TAB, 30000);
    await this.pause(1500);
  }

  async selectAllRows() {
    await click(InventoryXpath.SELECT_ALL_ROWS, 30000);
    await this.pause(500);
  }

  async pauseSelected() {
    await click(InventoryXpath.PAUSE_SELECTED_BTN, 30000);
    await this.pause(1500);
  }

  async refreshPage() {
    await browser.refresh();
    await this.pause(3000);
  }

  async isPauseSelectedVisible() {
    return exists(InventoryXpath.PAUSE_SELECTED_BTN);
  }

  async getOutOfStockCount() {
    const el = await waitForDisplayed(InventoryXpath.OUT_OF_STOCK_TAB, 30000);
    const text = await el.getText();
    const match = text.match(/\((\d+)\)/);
    return match ? parseInt(match[1], 10) : 0;
  }

  async resumeOutOfStockAfterRefresh() {
    await this.dismissGotItModal();
    if (!(await exists(InventoryXpath.OUT_OF_STOCK_TAB))) {
      await click(InventoryXpath.INVENTORY_TAB, 30000);
      await this.pause(1500);
      await this.dismissGotItModal();
    }
    await this.openOutOfStock();
  }

  async pauseOutOfStockWhileMoreThanOne() {
    let count = await this.getOutOfStockCount();
    let cycle = 0;

    while (count > 1) {
      cycle += 1;
      if (cycle > MAX_OUT_OF_STOCK_CYCLES) {
        throw new Error(
          `Out of Stock pause stopped after ${MAX_OUT_OF_STOCK_CYCLES} cycles (count still ${count})`,
        );
      }

      console.log(`[inventory] Out of Stock (${count}) — cycle ${cycle}: select all → pause → refresh`);
      await this.selectAllRows();
      await this.pauseSelected();
      await this.refreshPage();
      await this.resumeOutOfStockAfterRefresh();
      count = await this.getOutOfStockCount();
    }

    console.log(`[inventory] Done — Out of Stock count is ${count} (≤ 1)`);
  }
}

export default new InventoryPage();

