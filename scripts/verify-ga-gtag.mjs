/**
 * Load real gtag.js against a local production build by mapping
 * www.dogrunnearme.com to 127.0.0.1. Collect requests are fulfilled locally
 * and never reach the live GA property.
 *
 * Usage: node scripts/verify-ga-gtag.mjs [origin]
 */
import { chromium } from 'playwright';

const origin = (process.argv[2] || 'http://www.dogrunnearme.com:3010').replace(/\/$/, '');

function isHitUrl(url) {
  return /\/g\/collect|\/j\/collect|\/collect\?/i.test(url) && /google/i.test(url);
}

function parseHit(url, postData) {
  const params = new URL(url).searchParams;
  if (postData) {
    const body = new URLSearchParams(String(postData).split('\n')[0]);
    for (const [k, v] of body.entries()) {
      if (!params.has(k)) params.set(k, v);
    }
  }
  return {
    host: new URL(url).host,
    en: params.get('en') || '',
    dl: params.get('dl') || '',
    dt: params.get('dt') || '',
    p: params.get('_p') || '',
    s: params.get('_s') || '',
    sid: params.get('sid') || '',
  };
}

function uniqueHits(hits) {
  const seen = new Set();
  const out = [];
  for (const h of hits) {
    const key = `${h.p}|${h.s}|${h.en}|${h.dl}|${h.sid}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(h);
  }
  return out;
}

async function waitUntil(fn, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (fn()) return true;
    await new Promise((r) => setTimeout(r, 120));
  }
  return false;
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--host-resolver-rules=MAP www.dogrunnearme.com 127.0.0.1, MAP dogrunnearme.com 127.0.0.1'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const rawHits = [];
  const blocked = [];

  await page.route('**/*', async (route) => {
    const req = route.request();
    const url = req.url();
    if (isHitUrl(url)) {
      blocked.push(url);
      rawHits.push(parseHit(url, req.postData()));
      await route.fulfill({ status: 204, body: '' });
      return;
    }
    await route.continue();
  });

  const hits = () => uniqueHits(rawHits);
  const pageViews = () => hits().filter((h) => h.en === 'page_view');
  const results = [];

  async function settle() {
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(900);
  }

  await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
  await waitUntil(() => pageViews().length >= 1);
  await settle();
  const homeTitle = await page.title();
  const historyActive = await page.evaluate(() => {
    const src = Function.prototype.toString.call(history.pushState);
    return { src: src.slice(0, 180), native: src.includes('[native code]'), next: src.includes('__NA') || src.includes('_N') };
  });
  results.push({
    name: 'first_load_one_page_view',
    pass: pageViews().length === 1 && pageViews()[0].dt === homeTitle,
    detail: { homeTitle, pageViews: pageViews(), historyActive },
  });

  let mark = pageViews().length;
  await Promise.all([
    page.waitForURL(/\/westchester\/?$/),
    page.locator('header nav[aria-label="Main"] a[href="/westchester"]').click(),
  ]);
  await waitUntil(() => pageViews().slice(mark).some((h) => /\/westchester/.test(h.dl)));
  await page.waitForTimeout(700);
  const westchesterTitle = await page.title();
  let navViews = pageViews().slice(mark);
  results.push({
    name: 'client_nav_one_page_view',
    pass: navViews.length === 1 && /\/westchester\/?(\?|$)/.test(new URL(navViews[0].dl).pathname) && navViews[0].dt === westchesterTitle,
    detail: { westchesterTitle, navViews },
  });

  mark = pageViews().length;
  await page.goBack();
  await page.waitForURL((url) => url.pathname === '/');
  await waitUntil(() => pageViews().length > mark);
  await page.waitForTimeout(700);
  const backViews = pageViews().slice(mark);
  results.push({
    name: 'back_one_page_view',
    pass: backViews.length === 1 && new URL(backViews[0].dl).pathname === '/',
    detail: { backViews, url: page.url(), title: await page.title() },
  });

  await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
  const homeMark = pageViews().length;
  await waitUntil(() => pageViews().slice(homeMark).some((h) => new URL(h.dl).pathname === '/'));
  await settle();
  mark = pageViews().length;
  const search = page.getByRole('combobox', { name: /town or zip/i }).first();
  await search.click();
  await search.fill('10501');
  await search.press('Enter');
  await page.waitForURL(/\/westchester\/somers/, { timeout: 10000 });
  await waitUntil(() => pageViews().slice(mark).some((h) => /\/westchester\/somers/.test(h.dl)));
  await page.waitForTimeout(700);
  const queryUrl = page.url();
  const queryViews = pageViews().slice(mark);
  results.push({
    name: 'query_param_client_nav',
    pass:
      /\/westchester\/somers/.test(queryUrl) &&
      /[?&]from=10501/.test(queryUrl) &&
      queryViews.length === 1 &&
      /\/westchester\/somers/.test(queryViews[0].dl) &&
      /from=10501/.test(queryViews[0].dl),
    detail: { queryUrl, queryViews, title: await page.title() },
  });

  // Same path, query only, through the App Router client router.
  await settle();
  mark = pageViews().length;
  await page.evaluate(() => {
    window.next.router.push('/westchester/somers');
  });
  await page.waitForURL((url) => url.pathname === '/westchester/somers' && !url.search);
  await waitUntil(() => pageViews().slice(mark).some((h) => /\/westchester\/somers/.test(h.dl) && !/from=/.test(h.dl)));
  await page.waitForTimeout(700);
  const queryOnlyViews = pageViews().slice(mark);
  results.push({
    name: 'query_only_change',
    pass:
      queryOnlyViews.length === 1 &&
      /\/westchester\/somers/.test(queryOnlyViews[0].dl) &&
      !/from=/.test(queryOnlyViews[0].dl),
    detail: { url: page.url(), queryOnlyViews, title: await page.title() },
  });

  await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
  await settle();
  mark = hits().length;
  await Promise.all([page.waitForURL(/\/advertise/), page.locator('header a[href="/advertise"]').first().click()]);
  await waitUntil(() => hits().slice(mark).some((h) => h.en === 'advertise_click'));
  await page.waitForTimeout(500);
  let recent = hits().slice(mark);
  results.push({
    name: 'advertise_click_once',
    pass: recent.filter((h) => h.en === 'advertise_click').length === 1,
    detail: recent.filter((h) => h.en === 'advertise_click' || h.en === 'page_view'),
  });

  await page.goto(`${origin}/dog-runs/white-plains/bark-dog-park`, { waitUntil: 'networkidle' });
  await settle();
  mark = hits().length;
  const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
  await page.locator('a', { hasText: 'Get directions' }).first().click();
  const popup = await popupPromise;
  if (popup) await popup.close().catch(() => {});
  await waitUntil(() => hits().slice(mark).some((h) => h.en === 'directions_click'));
  await page.waitForTimeout(400);
  recent = hits().slice(mark);
  results.push({
    name: 'directions_click_once',
    pass: recent.filter((h) => h.en === 'directions_click').length === 1 && recent.filter((h) => h.en === 'outbound_click').length === 0,
    detail: recent.filter((h) => /click/.test(h.en)),
  });

  mark = hits().length;
  const sourceLink = page.locator('#sources-heading').locator('xpath=..').locator('a[href^="http"]').first();
  const p2Promise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
  await sourceLink.click();
  const p2 = await p2Promise;
  if (p2) await p2.close().catch(() => {});
  await waitUntil(() => hits().slice(mark).some((h) => h.en === 'outbound_click'));
  await page.waitForTimeout(400);
  recent = hits().slice(mark);
  results.push({
    name: 'outbound_click_once',
    pass: recent.filter((h) => h.en === 'outbound_click').length === 1 && recent.filter((h) => h.en === 'directions_click').length === 0,
    detail: recent.filter((h) => /click/.test(h.en)),
  });

  await page.goto(`${origin}/advertise`, { waitUntil: 'networkidle' });
  await page.waitForSelector('form[data-form-mode="mailto"]');
  await settle();
  await page.locator('input[autocomplete="organization"]').fill('Test Groomer LLC');
  await page.locator('input[autocomplete="name"]').fill('Jane Doe');
  await page.locator('input[autocomplete="email"]').fill('jane@example.com');
  await page.locator('input[autocomplete="tel"]').fill('9145550100');
  await page.locator('form[data-form-mode="mailto"] select').first().selectOption({ index: 1 });
  mark = hits().length;
  try {
    await page.locator('form[data-form-mode="mailto"] button[type="submit"]').click({ noWaitAfter: true });
  } catch {
    // mailto
  }
  await waitUntil(() => hits().slice(mark).some((h) => h.en === 'sponsor_inquiry_submit'));
  await page.waitForTimeout(400);
  recent = hits().slice(mark);
  const inquiryHits = recent.filter((h) => h.en === 'sponsor_inquiry_submit');
  const pii = inquiryHits.some((h) => /jane|example\.com|914555|Test Groomer|Doe/i.test(JSON.stringify(h)));
  results.push({
    name: 'sponsor_inquiry_submit_once_no_pii',
    pass: inquiryHits.length === 1 && !pii,
    detail: { inquiryHits, pii },
  });

  results.push({
    name: 'all_hits_blocked_from_google',
    pass: blocked.length > 0,
    detail: { blocked: blocked.length },
  });

  await browser.close();
  const failed = results.filter((r) => !r.pass);
  console.log(
    JSON.stringify(
      {
        origin,
        passed: results.length - failed.length,
        failed: failed.length,
        uniqueHits: hits().length,
        pageViewHits: pageViews(),
        eventNames: [...new Set(hits().map((h) => h.en))],
        results,
      },
      null,
      2,
    ),
  );
  process.exit(failed.length ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
