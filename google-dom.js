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

  await page.goto('https://console.cloud.google.com/auth/audience?project=bastet-gog', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(15000);
  await page.locator('text="Add users"').first().scrollIntoViewIfNeeded().catch(() => {});
  await page.locator('text="Add users"').first().click({ timeout: 10000 });
  await page.waitForTimeout(6000);

  const dom = await page.evaluate(() => {
    const els = [...document.querySelectorAll('input, textarea, [contenteditable]')].filter(el => el.offsetWidth || el.offsetHeight);
    return els.map(el => ({
      tag: el.tagName,
      type: el.type || null,
      placeholder: el.placeholder || null,
      ariaLabel: el.getAttribute('aria-label'),
      role: el.getAttribute('role'),
      class: (el.className || '').slice(0, 80),
      html: el.outerHTML.slice(0, 300)
    }));
  });
  console.log(JSON.stringify(dom, null, 1));
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/audience-dialog.png' });
  await browser.close();
})();
