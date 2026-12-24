const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1400,950']
  });
  const ctx = await browser.newContext({
    userAgent: 'Mozilla/5.0 (X11; Linux aarch64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1400, height: 950 },
    locale: 'en-US',
    timezoneId: 'America/Los_Angeles'
  });
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });
  const page = await ctx.newPage();
  const state = async (label) => {
    const info = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      body: document.body.innerText.slice(0, 500)
    })).catch(() => null);
    console.log(`[${label}]`, JSON.stringify(info, null, 1));
  };

  // Log in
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
  await state('POST_LOGIN');

  // Skip any home-address onboarding
  const skip = await page.$('button:has-text("Skip")');
  if (skip) { await skip.click().catch(() => {}); await page.waitForTimeout(4000); }

  // Go to Cloud Console API credentials
  await page.goto('https://console.cloud.google.com/apis/credentials?project=bastet20x6', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(8000);
  await state('CLOUD_CONSOLE');
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/cloud-console.png' });
  await browser.close();
})();
