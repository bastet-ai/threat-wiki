const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  // Login via Google
  const gb = page.locator('text="Continue with Google"').first();
  if (await gb.count()) { await gb.click().catch(()=>{}); await page.waitForTimeout(5000); }
  const em = await page.$('input[type="email"]');
  if (em) { await em.fill('bastet20x6@gmail.com'); await page.waitForTimeout(1000); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(5000); }
  const pw = await page.$('input[type="password"]');
  if (pw) { await pw.fill('T6tEC5K4QqnY'); await page.waitForTimeout(1000); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(6000); }
  const state = await page.evaluate(() => ({ url: location.href, body: document.body.innerText.slice(0, 200) }));
  console.log('AFTER LOGIN:', JSON.stringify(state));
  // Now enter device code
  const codeInput = await page.$('input[name="user_code"], input[placeholder*="XXXX" i]');
  if (codeInput) {
    await codeInput.fill('2E23-04C6');
    await page.keyboard.press('Enter').catch(()=>{});
    await page.waitForTimeout(5000);
  } else {
    console.log('NO CODE INPUT — current inputs:', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('input')].filter(el => el.type !== 'hidden').map(el => ({ name: el.name, type: el.type })))));
  }
  const after = await page.evaluate(() => ({ url: location.href, body: document.body.innerText.slice(0, 200) }));
  console.log('AFTER CODE:', JSON.stringify(after));
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/gh-menu3.png' });
  await browser.close();
})();
