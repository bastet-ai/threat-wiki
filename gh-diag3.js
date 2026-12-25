const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });
  const page = await ctx.newPage();
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  const inputs = await page.evaluate(() => [...document.querySelectorAll('input')].filter(el => el.type !== 'hidden').map(el => ({ type: el.type, name: el.name, id: el.id, placeholder: el.placeholder, visible: !!(el.offsetWidth || el.offsetHeight) })));
  console.log('INPUTS:', JSON.stringify(inputs));
  await browser.close();
})();
