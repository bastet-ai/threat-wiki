const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });
  const page = await ctx.newPage();
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  const gb = page.locator('text="Continue with Google"').first();
  await gb.click({ timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(6000);
  const inputs = await page.evaluate(() => [...document.querySelectorAll('input')].map(el => ({ type: el.type, name: el.name, id: el.id, autocomplete: el.autocomplete, ariaLabel: el.getAttribute('aria-label'), visible: !!(el.offsetWidth || el.offsetHeight) })));
  console.log('INPUTS:', JSON.stringify(inputs, null, 1));
  const buttons = await page.evaluate(() => [...document.querySelectorAll('button')].filter(el => el.offsetWidth || el.offsetHeight).map(el => ({ type: el.type, text: el.innerText.slice(0, 30), ariaLabel: el.getAttribute('aria-label') })));
  console.log('BUTTONS:', JSON.stringify(buttons, null, 1));
  await browser.close();
})();
