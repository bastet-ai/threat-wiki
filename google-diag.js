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
    timezoneId: 'America/Los_Angeles',
    acceptDownloads: true
  });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });
  const page = await ctx.newPage();

  // Login
  await page.goto('https://accounts.google.com/signin/v2/identifier?flowName=GlifWebSignIn&flowEntry=ServiceLogin', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(4000);
  const emailInput = await page.$('input[type="email"], input[name="identifier"]');
  if (emailInput) {
    await emailInput.fill('bastet20x6@gmail.com');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(5000);
  }
  const pwdInput = await page.$('input[type="password"], input[name="Passwd"]');
  if (pwdInput) {
    await pwdInput.fill('T6tEC5K4QqnY');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(6000);
  }
  for (const label of ['Not now', 'Skip', 'No thanks']) {
    const b = await page.$(`button:has-text("${label}")`);
    if (b) { await b.click().catch(() => {}); await page.waitForTimeout(3000); }
  }

  // Navigate and capture state at several intervals
  await page.goto('https://console.cloud.google.com/auth/overview?project=bastet-gog', { waitUntil: 'domcontentloaded', timeout: 60000 });
  for (const wait of [5000, 10000, 20000]) {
    await page.waitForTimeout(wait);
    const info = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      hasGetStarted: [...document.querySelectorAll('button')].some(b => b.innerText.includes('Get started')),
      buttonCount: document.querySelectorAll('button').length,
      bodySnippet: document.body.innerText.slice(0, 300)
    })).catch(() => null);
    console.log(`[t+${wait}ms]`, JSON.stringify(info));
  }
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/overview-state.png' });
  await browser.close();
})();
