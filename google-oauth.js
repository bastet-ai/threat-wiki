const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const authUrl = fs.readFileSync('/home/user/.hermes/cache/scratch/auth_url.txt', 'utf8').trim();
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

  // Open the OAuth URL
  await page.goto(authUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  // Login if prompted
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

  // Dismiss any onboarding
  for (const label of ['Not now', 'Skip', 'No thanks']) {
    const b = await page.$(`button:has-text("${label}")`);
    if (b) { await b.click().catch(() => {}); await page.waitForTimeout(3000); }
  }

  // Click Allow / Continue on consent screen
  for (let i = 0; i < 3; i++) {
    const allow = page.locator('text="Allow"').last();
    const cont = page.locator('text="Continue"').last();
    if (await allow.count()) { await allow.click({ timeout: 8000 }).catch(() => {}); await page.waitForTimeout(4000); }
    else if (await cont.count()) { await cont.click({ timeout: 8000 }).catch(() => {}); await page.waitForTimeout(4000); }
    else break;
  }

  // Wait for redirect to 127.0.0.1 callback with code
  let codeUrl = null;
  for (let i = 0; i < 15; i++) {
    await page.waitForTimeout(2000);
    const url = page.url();
    if (url.includes('127.0.0.1') && url.includes('code=')) { codeUrl = url; break; }
    if (url.includes('oauth2/callback')) { codeUrl = url; break; }
  }
  console.log('REDIRECT_URL:', codeUrl || page.url());
  fs.writeFileSync('/home/user/.hermes/cache/scratch/code_url.txt', codeUrl || '');
  await page.screenshot({ path: '/home/user/.hermes/cache/scratch/oauth-done.png' });
  await browser.close();
})();
