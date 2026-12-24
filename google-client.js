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

  await page.goto('https://console.cloud.google.com/auth/clients/create?project=bastet-gog', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(15000);

  // Open Application type dropdown
  const dropdown = page.getByRole('combobox', { name: /Application type/i });
  if (await dropdown.count()) {
    await dropdown.first().click({ timeout: 10000 }).catch(() => console.log('dropdown click failed'));
    await page.waitForTimeout(3000);
  }
  // Select Desktop app option
  const opt = page.getByRole('option', { name: /Desktop app/i });
  if (await opt.count()) {
    await opt.first().click({ timeout: 10000 }).catch(() => console.log('opt click failed'));
  } else {
    const opt2 = page.locator('text="Desktop app"').first();
    if (await opt2.count()) await opt2.click({ timeout: 10000 }).catch(() => {});
  }
  await page.waitForTimeout(4000);
  await snap('AFTER_TYPE_SELECT');

  // Fill name
  const nameField = page.getByLabel(/Name/i);
  if (await nameField.count()) {
    const tag = await nameField.first().evaluate(el => el.tagName);
    if (tag === 'INPUT') await nameField.first().fill('gog-cli').catch(() => console.log('name failed'));
    else console.log('name field is', tag);
  }
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/client-form-filled.png' });

  // Create
  const createBtn = page.locator('text="Create"').last();
  await createBtn.click({ timeout: 10000 }).catch(() => console.log('create failed'));
  await page.waitForTimeout(9000);
  await snap('CREATED');
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/client-created.png' });

  // Download JSON
  const dlBtn = page.locator('text="Download JSON"').first();
  if (await dlBtn.count()) {
    const dlPromise = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);
    await dlBtn.click({ timeout: 10000 }).catch(() => console.log('dl click failed'));
    const download = await dlPromise;
    if (download) {
      const path = '/home/user/.config/gogcli/client_secret.json';
      await download.saveAs(path);
      console.log('DOWNLOADED:', path);
    } else console.log('NO DOWNLOAD EVENT');
  } else console.log('NO DOWNLOAD BUTTON');
  await browser.close();
})();
