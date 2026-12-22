/**
 * Debug-sink checks for custom events (?ga_debug=1). Does not load gtag.
 * Page views are verified separately with scripts/verify-ga-gtag.mjs.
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

  await page.goto(`${base}/?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__DRNM_GA_TRACK__);
  await page.waitForFunction(() => (window.__DRNM_GA__ || []).some((e) => e.type === 'page_view'));
  let boot = await entries(page);
  const bootViews = boot.filter((e) => e.type === 'page_view');
  results.push({
    name: 'debug_homepage_page_view_once',
    pass: bootViews.length === 1,
    detail: bootViews,
  });
  await clear(page);
  await Promise.all([page.waitForURL(/\/advertise/), page.locator('header a[href="/advertise"]').first().click()]);
  await page.waitForTimeout(350);
  let log = await entries(page);
  const advClicks = log.filter((e) => e.type === 'event' && e.name === 'advertise_click');
  const advViews = log.filter((e) => e.type === 'page_view');
  results.push({
    name: 'advertise_click',
    pass: advClicks.length === 1 && advClicks[0].params?.placement === 'header_nav' && advViews.length === 1,
    detail: { advClicks, advViews },
  });

  await page.goto(`${base}/advertise?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForSelector('form[data-form-mode="mailto"]');
  await page.locator('input[autocomplete="organization"]').fill('Test Groomer LLC');
  await page.locator('input[autocomplete="name"]').fill('Jane Doe');
  await page.locator('input[autocomplete="email"]').fill('jane@example.com');
  await page.locator('input[autocomplete="tel"]').fill('9145550100');
  await page.locator('form[data-form-mode="mailto"] select').first().selectOption({ index: 1 });
  await clear(page);
  try {
    await page.locator('form[data-form-mode="mailto"] button[type="submit"]').click({ noWaitAfter: true, timeout: 5000 });
  } catch {
    // mailto navigation may be rejected
  }
  await page.waitForTimeout(400);
  try {
    log = await entries(page);
  } catch {
    log = [];
  }
  const inquiry = log.filter((e) => e.type === 'event' && e.name === 'sponsor_inquiry_submit');
  const inquiryHasPii = inquiry.some((e) => /jane|example\.com|914555|Test Groomer|Doe/i.test(JSON.stringify(e.params || {})));
  results.push({
    name: 'sponsor_inquiry_submit_mailto',
    pass: inquiry.length === 1 && inquiry[0].params?.method === 'mailto' && !inquiryHasPii,
    detail: { inquiry, inquiryHasPii },
  });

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

  await page.goto(`${base}/?ga_debug=1`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__DRNM_GA_TRACK__);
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
      sponsorClicks[0].params?.placement === 'sponsor_block',
    detail: sponsorClicks,
  });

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
