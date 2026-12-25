const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  const gb = page.locator('text="Continue with Google"').first();
  if (await gb.count()) { await gb.click().catch(()=>{}); await page.waitForTimeout(5000); }
  const em = await page.$('input[type="email"]');
  if (em) { await em.fill('bastet20x6@gmail.com'); await page.waitForTimeout(1000); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(5000); }
  const pw = await page.$('input[type="password"]');
  if (pw) { await pw.fill('T6tEC5K4QqnY'); await page.waitForTimeout(1000); await page.keyboard.press('Enter').catch(()=>{}); await page.waitForTimeout(6000); }
  console.log('AFTER LOGIN:', (await page.evaluate(() => location.href)).slice(0, 80));
  // Enter device code
  const codeInput = await page.$('input[name="user_code"]');
  if (codeInput) {
    await codeInput.fill('A895-0047');
    await page.keyboard.press('Enter').catch(()=>{});
    await page.waitForTimeout(5000);
    console.log('CODE ENTERED');
  }
  console.log('AFTER CODE:', (await page.evaluate(() => location.href)).slice(0, 80));
  // If at 2FA page, use recovery code
  const body = await page.evaluate(() => document.body.innerText).catch(() => '');
  if (body.includes('two-factor') || body.includes('2FA')) {
    console.log('At 2FA page, clicking recovery code option');
    const more = page.locator('text="More options"').first();
    if (await more.count()) { await more.click().catch(()=>{}); await page.waitForTimeout(2000); }
    const recLink = page.locator('text="2FA recovery code"').first();
    if (await recLink.count()) { await recLink.click().catch(()=>{}); await page.waitForTimeout(3000); }
    const recInput = await page.$('input[name="recovery_code"], input[placeholder*="code" i]');
    if (recInput) {
      await recInput.fill('60ba8-c4f59');
      await page.keyboard.press('Enter').catch(()=>{});
      await page.waitForTimeout(5000);
      console.log('RECOVERY CODE SUBMITTED');
    }
  }
  console.log('FINAL:', (await page.evaluate(() => location.href)).slice(0, 100));
  await browser.close();
})();
