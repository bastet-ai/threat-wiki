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
  const snap = async (label) => {
    const info = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      body: document.body.innerText.slice(0, 700)
    })).catch(() => null);
    console.log(`[${label}]`, JSON.stringify(info, null, 1));
  };
  const clickNext = async (label) => {
    await page.locator('text="Next"').last().click({ timeout: 10000 }).catch(() => console.log(`${label} Next failed`));
    await page.waitForTimeout(6000);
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

  await page.goto('https://console.cloud.google.com/auth/overview/create?project=bastet-gog', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(12000);

  // Step 1
  const appName = page.getByLabel(/App name/i);
  if (await appName.count()) await appName.first().fill('bastet-gog').catch(() => {});
  const combo = page.locator('cfc-select').first();
  if (await combo.count()) {
    const txt = await combo.innerText().catch(() => '');
    if (!txt.includes('@')) {
      await combo.click().catch(() => {});
      await page.waitForTimeout(2000);
      const opt = page.locator('text="bastet20x6@gmail.com"').first();
      if (await opt.count()) { await opt.click().catch(() => {}); await page.waitForTimeout(1500); }
    }
  }
  await clickNext('STEP1');

  // Step 2: External
  const ext = page.locator('text="External"').first();
  if (await ext.count()) { await ext.click().catch(() => {}); await page.waitForTimeout(1500); }
  await clickNext('STEP2');

  // Step 3: email
  const visibleInputs = await page.$$('input[type="text"], input[type="email"], input:not([type])');
  for (const inp of visibleInputs) {
    const vis = await inp.evaluate(el => !!(el.offsetWidth || el.offsetHeight) && !el.disabled);
    if (vis) {
      await inp.click().catch(() => {});
      await inp.fill('bastet20x6@gmail.com').catch(() => {});
      await page.keyboard.press('Enter').catch(() => {});
      await page.waitForTimeout(1000);
      break;
    }
  }
  await clickNext('STEP3');
  await snap('STEP4');

  // Step 4: check the User Data Policy checkbox, then Continue
  const checkbox = page.locator('input[type="checkbox"]').last();
  if (await checkbox.count()) {
    const isChecked = await checkbox.evaluate(el => el.checked || el.getAttribute('aria-checked') === 'true');
    if (!isChecked) { await checkbox.click({ timeout: 10000 }).catch(() => console.log('checkbox click failed')); await page.waitForTimeout(1500); }
  }
  const contBtn = page.locator('text="Continue"').last();
  if (await contBtn.count()) { await contBtn.click({ timeout: 10000 }).catch(() => console.log('continue failed')); await page.waitForTimeout(8000); }
  await snap('AFTER_CONTINUE');

  // Final Create button if present
  const createBtn = page.locator('text="Create"').last();
  if (await createBtn.count()) {
    const urlBefore = page.url();
    await createBtn.click({ timeout: 10000 }).catch(() => console.log('create failed'));
    await page.waitForTimeout(10000);
    if (page.url() !== urlBefore) console.log('URL CHANGED after Create');
  }
  await snap('DONE');
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/wizard-done.png' });
  await browser.close();
})();
