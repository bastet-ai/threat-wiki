const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });
  const page = await ctx.newPage();
  const snap = async (label) => {
    const s = await page.evaluate(() => ({ url: location.href.slice(0, 80), body: document.body.innerText.slice(0, 200) })).catch(() => null);
    console.log(`[${label}]`, JSON.stringify(s));
  };
  const jsFill = async (selector, value) => {
    const ok = await page.evaluate(({sel, val}) => {
      const el = document.querySelector(sel);
      if (!el) return 'no-element:' + sel;
      el.focus();
      el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      return 'filled:' + el.value;
    }, { sel: selector, val: value });
    console.log('  jsFill', selector, '->', ok);
  };
  const clickNext = async () => {
    const btn = page.locator('button:has-text("Next")').last();
    if (await btn.count()) { await btn.click({ timeout: 10000 }); console.log('  Next clicked'); await page.waitForTimeout(6000); }
  };

  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  const gb = page.locator('text="Continue with Google"').first();
  await gb.click({ timeout: 10000 }).catch(() => console.log('google btn failed'));
  await page.waitForTimeout(6000);

  await jsFill('input[name="identifier"]', 'bastet20x6@gmail.com');
  await page.waitForTimeout(1000);
  await clickNext();

  await jsFill('input[type="password"]', 'T6tEC5K4QqnY');
  await page.waitForTimeout(1000);
  await clickNext();

  // 2FA recovery code
  const body = await page.evaluate(() => document.body.innerText).catch(() => '');
  if (body.includes('two-factor') || body.includes('2FA')) {
    const more = page.locator('text="More options"').first();
    if (await more.count()) { await more.click().catch(() => {}); await page.waitForTimeout(2000); }
    const recLink = page.locator('text="2FA recovery code"').first();
    if (await recLink.count()) { await recLink.click().catch(() => {}); await page.waitForTimeout(3000); }
    await jsFill('input[name="recovery_code"], input[placeholder*="code" i]', '91172-da7de');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
    await snap('after-recovery');
  }

  // Navigate to device code page
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);
  await snap('device-page');
  const codeInput = await page.$('input[name="user_code"]');
  if (codeInput) {
    await jsFill('input[name="user_code"]', '0A1B-1100');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
    await snap('after-device-code');
  }
  await browser.close();
})();
