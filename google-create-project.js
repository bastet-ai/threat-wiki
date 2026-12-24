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
  await ctx.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });
  const page = await ctx.newPage();
  const snap = async (label) => {
    const info = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      body: document.body.innerText.slice(0, 500)
    })).catch(() => null);
    console.log(`[${label}]`, JSON.stringify(info, null, 1));
  };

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

  // Go straight to project create
  await page.goto('https://console.cloud.google.com/projectcreate', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(8000);
  await snap('CREATE_PAGE');

  // Dismiss Welcome modal if present
  const modalAgree = page.getByRole('button', { name: /Agree and continue/i });
  if (await modalAgree.count()) {
    const cb = page.locator('input[type="checkbox"]');
    if (await cb.count()) { await cb.first().click().catch(() => {}); await page.waitForTimeout(1000); }
    await modalAgree.click().catch(() => {});
    await page.waitForTimeout(5000);
  }
  await snap('AFTER_MODAL');

  // Fill project name
  const nameField = page.getByLabel(/Project name/i);
  if (await nameField.count()) {
    await nameField.first().fill('bastet-gog');
    await page.waitForTimeout(1500);
  } else {
    const inputs = await page.$$('input[type="text"]');
    for (const inp of inputs) {
      const vis = await inp.evaluate(el => !!(el.offsetWidth || el.offsetHeight));
      if (vis) { await inp.fill('bastet-gog'); break; }
    }
  }
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/create-filled.png' });

  const createBtn = page.getByRole('button', { name: /^Create$/i });
  if (await createBtn.count()) { await createBtn.first().click().catch(() => {}); await page.waitForTimeout(10000); }
  await snap('AFTER_CREATE');
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/after-create.png' });
  await browser.close();
})();
