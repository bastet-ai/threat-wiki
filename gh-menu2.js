const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  const state = await page.evaluate(() => ({ url: location.href, body: document.body.innerText.slice(0, 300) }));
  console.log('STATE:', JSON.stringify(state));
  const inputs = await page.evaluate(() => [...document.querySelectorAll('input')].map(el => ({ name: el.name, type: el.type, placeholder: el.placeholder })));
  console.log('INPUTS:', JSON.stringify(inputs));
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/gh-device.png' });
  await browser.close();
})();
