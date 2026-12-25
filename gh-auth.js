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
  const snap = async (label) => {
    const info = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      body: document.body.innerText.slice(0, 400)
    })).catch(() => null);
    console.log(`[${label}]`, JSON.stringify(info));
  };

  // Device code entry
  await page.goto('https://github.com/login/device', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(4000);
  await snap('device-page');

  // Enter code
  const codeInput = await page.$('input[name="user_code"], input[placeholder*="code" i]');
  if (codeInput) {
    await codeInput.fill('BCFC-C8AD');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
    await snap('after-code');
  }

  // Check if login needed
  const loginInput = await page.$('input[name="login"], input[type="text"]');
  const pwdInput = await page.$('input[name="password"], input[type="password"]');
  if (loginInput && pwdInput) {
    await snap('login-needed');
    // Try Google sign-in first
    const googleBtn = page.locator('text="Continue with Google"').first();
    if (await googleBtn.count()) {
      console.log('Found Google sign-in button');
      await googleBtn.click().catch(() => {});
      await page.waitForTimeout(5000);
      await snap('after-google-btn');
    }
  } else {
    await snap('no-login-needed');
  }

  // Google account picker / login if redirected
  const emailInput = await page.$('input[type="email"], input[name="identifier"]');
  if (emailInput) {
    await emailInput.fill('bastet20x6@gmail.com');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
  }
  const pwd2 = await page.$('input[type="password"], input[name="Passwd"]');
  if (pwd2) {
    await pwd2.fill('T6tEC5K4QqnY');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(6000);
    await snap('after-google-login');
  }

  // Authorize
  for (let i = 0; i < 4; i++) {
    const auth = page.locator('text="Authorize"').last();
    const cont = page.locator('text="Continue"').last();
    if (await auth.count()) { await auth.click({ timeout: 8000 }).catch(() => {}); await page.waitForTimeout(4000); }
    else if (await cont.count()) { await cont.click({ timeout: 8000 }).catch(() => {}); await page.waitForTimeout(4000); }
    else break;
  }
  await page.waitForTimeout(3000);
  await snap('final');
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/gh-auth.png' });
  await browser.close();
})();
