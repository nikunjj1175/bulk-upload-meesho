/** Pause between steps when SLOW_MODE=true so you can watch the browser */
export async function pauseForDemo(ms = 1500) {
  if (process.env.SLOW_MODE === 'true') {
    const { browser } = await import('@wdio/globals');
    await browser.pause(ms);
  }
}
