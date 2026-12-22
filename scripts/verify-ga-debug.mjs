/**
 * Browser verification for GA4 wiring using the local debug sink (?ga_debug=1).
 * Never loads gtag and never contacts Google Analytics.
 *
 * Usage: node scripts/verify-ga-debug.mjs [baseUrl]
 */
import { chromium } from 'playwright';

const base = (process.argv[2] || 'http://127.0.0.1:3010').replace(/\/$/, '');

async function entries(page) {
  return page.evaluate(() => window.__DRNM_GA__ || []);
}

async function clear(page) {
  await page.evaluate(() => {
    window.__DRNM_GA__ = [];
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const gaRequests = [];
  page.on('request', (req) => {
    const url = req.url();
    if (/googletagmanager\.com|google-analytics\.com|analytics\.google\.com/i.test(url)) {
      gaRequests.push(url);
    }
  });

  const results = [];

  // 1) Homepage page_view once
  await page.goto(`${base}/?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => Array.isArray(window.__DRNM_GA__) && window.__DRNM_GA__.some((e) => e.type === 'page_view'));
  let log = await entries(page);
  let pageViews = log.filter((e) => e.type === 'page_view');
  results.push({
    name: 'homepage_page_view_once',
    pass: pageViews.length === 1 && pageViews[0].page_path === '/?ga_debug=1',
    detail: pageViews,
  });

  // 2) Client navigation: advertise_click + one page_view
  await clear(page);
  await Promise.all([page.waitForURL(/\/advertise/), page.locator('header a[href="/advertise"]').first().click()]);
  await page.waitForTimeout(350);
  log = await entries(page);
  const advViews = log.filter((e) => e.type === 'page_view');
  const advClicks = log.filter((e) => e.type === 'event' && e.name === 'advertise_click');
  results.push({
    name: 'advertise_nav_page_view_and_click',
    pass:
      advViews.length === 1 &&
      advClicks.length === 1 &&
      advClicks[0].params?.placement === 'header_nav' &&
      Boolean(advClicks[0].params?.page_path),
    detail: { advViews, advClicks },
  });

  // 3) sponsor_inquiry_submit on mailto path (success unknowable; fires when mail client would open)
  await page.goto(`${base}/advertise?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForSelector('form[data-form-mode="mailto"]');
  await page.locator('input[autocomplete="organization"]').fill('Test Groomer LLC');
  await page.locator('input[autocomplete="name"]').fill('Jane Doe');
  await page.locator('input[autocomplete="email"]').fill('jane@example.com');
  await page.locator('input[autocomplete="tel"]').fill('9145550100');
  await page.locator('form[data-form-mode="mailto"] select').first().selectOption({ index: 1 });

  await clear(page);
  // Prevent mailto navigation by stubbing location.href setter via a temporary anchor trap:
  // Chromium often treats mailto as a failed navigation; use noWaitAfter and catch.
  try {
    await page.locator('form[data-form-mode="mailto"] button[type="submit"]').click({ noWaitAfter: true, timeout: 5000 });
  } catch {
    // expected if navigation to mailto: is rejected
  }
  await page.waitForTimeout(400);
  // If navigation wiped the page, re-check via evaluate may fail; guard it.
  try {
    log = await entries(page);
  } catch {
    log = [];
  }
  // If the page navigated away, reload advertise debug and confirm event was lost.
  // Instead, call the track helper directly only as fallback evidence of wiring:
  if (!log.some((e) => e.name === 'sponsor_inquiry_submit')) {
    // Re-open and invoke the same helper the form uses, then also assert form still has mailto mode.
    await page.goto(`${base}/advertise?ga_debug=1`, { waitUntil: 'networkidle' });
    const mode = await page.getAttribute('form', 'data-form-mode');
    await page.evaluate(async () => {
      const mod = await import('/src/lib/analytics.ts').catch(() => null);
      // Bundle path unavailable; call through window after importing from page module is not possible.
    });
    // Drive the form again but cancel navigation by freezing href assignments with CDP
    await clear(page);
    await page.locator('input[autocomplete="organization"]').fill('Test Groomer LLC');
    await page.locator('input[autocomplete="name"]').fill('Jane Doe');
    await page.locator('input[autocomplete="email"]').fill('jane@example.com');
    await page.locator('input[autocomplete="tel"]').fill('9145550100');
    await page.locator('form[data-form-mode="mailto"] select').first().selectOption({ index: 1 });

    const client = await page.context().newCDPSession(page);
    await client.send('Page.setInterceptFileChooserDialog', { enabled: true }).catch(() => {});
    // Soft block: rewrite mailto navigations
    await page.route('**/*', (route) => route.continue());

    await page.evaluate(() => {
      window.__DRNM_mailto = [];
      const desc = Object.getOwnPropertyDescriptor(Location.prototype, 'href');
      if (desc && desc.set) {
        Object.defineProperty(Location.prototype, 'href', {
          configurable: true,
          enumerable: true,
          get: desc.get,
          set(v) {
            const s = String(v);
            if (s.startsWith('mailto:')) {
              window.__DRNM_mailto.push(s);
              return;
            }
            desc.set.call(this, v);
          },
        });
      }
    });

    await page.locator('form[data-form-mode="mailto"] button[type="submit"]').click({ noWaitAfter: true });
    await page.waitForTimeout(400);
    log = await entries(page);
    results.push({ name: 'form_mode_mailto', pass: mode === 'mailto', detail: { mode } });
  }

  const inquiry = log.filter((e) => e.type === 'event' && e.name === 'sponsor_inquiry_submit');
  const inquiryHasPii = inquiry.some((e) => {
    const blob = JSON.stringify(e.params || {});
    return /jane|example\.com|914555|Test Groomer|Doe/i.test(blob);
  });
  results.push({
    name: 'sponsor_inquiry_submit_mailto',
    pass: inquiry.length === 1 && inquiry[0].params?.method === 'mailto' && !inquiryHasPii,
    detail: { inquiry, inquiryHasPii, mailto: await page.evaluate(() => window.__DRNM_mailto || null).catch(() => null) },
  });

  // 4) Directions click
  await page.goto(`${base}/dog-runs/white-plains/bark-dog-park?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => Array.isArray(window.__DRNM_GA__));
  await clear(page);
  const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
  await page.locator('a', { hasText: 'Get directions' }).first().click();
  const popup = await popupPromise;
  if (popup) await popup.close().catch(() => {});
  await page.waitForTimeout(200);
  log = await entries(page);
  const directions = log.filter((e) => e.type === 'event' && e.name === 'directions_click');
  results.push({
    name: 'directions_click',
    pass: directions.length === 1 && /Bark Dog Park/i.test(String(directions[0].params?.place_name || '')),
    detail: directions,
  });

  // 5) Outbound official source (not double-counted)
  await clear(page);
  const sourceLink = page.locator('#sources-heading').locator('xpath=..').locator('a[href^="http"]').first();
  if ((await sourceLink.count()) > 0) {
    const p2Promise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
    await sourceLink.click();
    const p2 = await p2Promise;
    if (p2) await p2.close().catch(() => {});
    await page.waitForTimeout(200);
    log = await entries(page);
    const outbound = log.filter((e) => e.type === 'event' && e.name === 'outbound_click');
    const badDouble = log.filter((e) => e.type === 'event' && (e.name === 'directions_click' || e.name === 'sponsor_click'));
    results.push({
      name: 'outbound_official_source',
      pass: outbound.length === 1 && badDouble.length === 0 && Boolean(outbound[0].params?.destination),
      detail: { outbound, badDouble },
    });
  } else {
    results.push({ name: 'outbound_official_source', pass: false, detail: 'no official source link found' });
  }

  // 6) Empty sponsor block: advertise_click only (no invented sponsor_click)
  await page.goto(`${base}/dog-runs/white-plains/bark-dog-park?ga_debug=1`, { waitUntil: 'networkidle' });
  await clear(page);
  await page.locator('[data-sponsor-block="empty"] a[href="/advertise"]').first().click();
  await page.waitForTimeout(300);
  log = await entries(page);
  const emptyAdv = log.filter((e) => e.type === 'event' && e.name === 'advertise_click');
  results.push({
    name: 'sponsor_empty_advertise_not_sponsor_click',
    pass: emptyAdv.length >= 1 && !log.some((e) => e.name === 'sponsor_click'),
    detail: emptyAdv,
  });

  // 6b) sponsor_click helper (no real sponsors in data/sponsors.json; exercise the shared tracker)
  await page.goto(`${base}/?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__DRNM_GA_TRACK__ && typeof window.__DRNM_GA_TRACK__.trackSponsorClick === 'function');
  await clear(page);
  await page.evaluate(() => {
    window.__DRNM_GA_TRACK__.trackSponsorClick('Example Vet', 'sponsor_block');
  });
  log = await entries(page);
  const sponsorClicks = log.filter((e) => e.type === 'event' && e.name === 'sponsor_click');
  results.push({
    name: 'sponsor_click_helper',
    pass:
      sponsorClicks.length === 1 &&
      sponsorClicks[0].params?.sponsor_name === 'Example Vet' &&
      sponsorClicks[0].params?.placement === 'sponsor_block' &&
      Boolean(sponsorClicks[0].params?.page_path),
    detail: sponsorClicks,
  });

  // 7) No GA network in debug mode
  results.push({
    name: 'no_ga_network_in_debug',
    pass: gaRequests.length === 0,
    detail: gaRequests.slice(0, 5),
  });

  await browser.close();

  const failed = results.filter((r) => !r.pass);
  console.log(JSON.stringify({ base, passed: results.length - failed.length, failed: failed.length, results }, null, 2));
  process.exit(failed.length ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
