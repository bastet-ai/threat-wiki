const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const snap = async (label) => {
    const s = await page.evaluate(() => ({ url: location.href.slice(0, 80), body: document.body.innerText.slice(0, 200) })).catch(() => null);
    console.log(`[${label}]`, JSON.stringify(s));
  };

  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  await snap('device-page');

  // Click "Continue with Google"
  const gb = page.locator('text="Continue with Google"').first();
  await gb.click({ timeout: 10000 }).catch(() => console.log('google btn failed'));
  await page.waitForTimeout(6000);
  await snap('after-google-btn');

  // Google email
  const em = await page.$('input[type="email"]');
  if (em) {
    await em.fill('bastet20x6@gmail.com');
    await page.waitForTimeout(1000);
    await page.locator('text="Next"').last().click({ timeout: 10000 }).catch(() => page.keyboard.press('Enter').catch(() => {}));
    await page.waitForTimeout(6000);
  }
  await snap('after-email');

  // Google password
  const pw = await page.$('input[type="password"]');
  if (pw) {
    await pw.fill('T6tEC5K4QqnY');
    await page.waitForTimeout(1000);
    await page.locator('text="Next"').last().click({ timeout: 10000 }).catch(() => page.keyboard.press('Enter').catch(() => {}));
    await page.waitForTimeout(6000);
  }
  await snap('after-password');

  // Device code entry
  const codeInput = await page.$('input[name="user_code"]');
  if (codeInput) {
    await codeInput.fill('A895-0047');
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
    await snap('after-code');
  }

  // 2FA recovery code
  const body = await page.evaluate(() => document.body.innerText).catch(() => '');
  if (body.includes('two-factor') || body.includes('2FA')) {
    const more = page.locator('text="More options"').first();
    if (await more.count()) { await more.click().catch(() => {}); await page.waitForTimeout(2000); }
    const recLink = page.locator('text="2FA recovery code"').first();
    if (await recLink.count()) { await recLink.click().catch(() => {}); await page.waitForTimeout(3000); }
    const recInput = await page.$('input[name="recovery_code"], input[placeholder*="code" i]');
    if (recInput) {
      await recInput.fill('60ba8-c4f59');
      await page.keyboard.press('Enter').catch(() => {});
      await page.waitForTimeout(5000);
      await snap('after-recovery');
    }
  }
  await browser.close();
})();
