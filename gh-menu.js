const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(4000);
  const ci = await page.$('input[name="user_code"]');
  if (ci) { await ci.fill('2E23-04C6'); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(5000); }
  const gb = page.locator('text="Continue with Google"').first();
  if (await gb.count()) { await gb.click().catch(()=>{}); await page.waitForTimeout(5000); }
  const em = await page.$('input[type="email"]');
  if (em) { await em.fill('bastet20x6@gmail.com'); await page.waitForTimeout(1000); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(5000); }
  const pw = await page.$('input[type="password"]');
  if (pw) { await pw.fill('T6tEC5K4QqnY'); await page.waitForTimeout(1000); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(6000); }
  const more = page.locator('text="More options"').first();
  await more.click({ timeout: 8000 });
  await page.waitForTimeout(3000);
  const items = await page.evaluate(() => [...document.querySelectorAll('a, button, [role="menuitem"], [role="option"]')].filter(el => el.offsetWidth || el.offsetHeight).map(el => el.innerText.trim()).filter(t => t && t.length < 80));
  console.log('MENU ITEMS:', JSON.stringify(items));
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/gh-menu.png' });
  await browser.close();
})();
