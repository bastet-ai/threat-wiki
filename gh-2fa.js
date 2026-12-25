const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,900']
  });
  const ctx = await browser.newContext({
    userAgent: 'Mozilla/5.0 (X11; Linux aarch64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1440, height: 900 },
    locale: 'en-US',
    timezoneId: 'America/Los_Angeles'
  });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });
  const page = await ctx.newPage();

  // Go directly to device page (gh login still waiting in tmux)
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(4000);

  const codeInput = await page.$('input[name="user_code"], input[placeholder*="code" i]');
  if (codeInput) {
    await codeInput.fill('BCFC-C8AD');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
  }

  const googleBtn = page.locator('text="Continue with Google"').first();
  if (await googleBtn.count()) {
    await googleBtn.click().catch(() => {});
    await page.waitForTimeout(5000);
  }
  const emailInput = await page.$('input[type="email"], input[name="identifier"]');
  if (emailInput) {
    await emailInput.fill('bastet20x6@gmail.com');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
  }
  const pwd = await page.$('input[type="password"], input[name="Passwd"]');
  if (pwd) {
    await pwd.fill('T6tEC5K4QqnY');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(6000);
  }

  // Should be at 2FA page now
  const url = page.url();
  console.log('At URL:', url.slice(0, 80));

  // Click More options
  const moreOpts = page.locator('text="More options"').first();
  if (await moreOpts.count()) {
    await moreOpts.click({ timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(3000);
    const opts = await page.evaluate(() => {
      const els = [...document.querySelectorAll('a, button, [role="option"], [role="menuitem"]')].filter(el => el.offsetWidth || el.offsetHeight);
      return els.map(el => el.innerText.trim()).filter(t => t.length > 0 && t.length < 60);
    });
    console.log('OPTIONS:', JSON.stringify(opts));
    await page.screenshot({ path: '/home/user/.hermes/cache/scratch/gh-2fa-options.png' });
  }
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/gh-2fa-state.png' });
  await browser.close();
})();
