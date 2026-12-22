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

/** Parse every event in a collect request. gtag batches events as CRLF lines in POST. */
function parseCollectRequest(url, postData) {
  const base = new URL(url);
  const lines = postData ? String(postData).split(/\r?\n/).filter((line) => line.length > 0) : [''];
  const events = [];
  for (const line of lines) {
    const params = new URLSearchParams(base.search);
    if (line) {
      const body = new URLSearchParams(line);
      for (const [k, v] of body.entries()) {
        params.set(k, v);
      }
    }
    events.push({
      host: base.host,
      en: (params.get('en') || '').replace(/\r/g, ''),
      dl: (params.get('dl') || '').replace(/\r/g, ''),
      dt: (params.get('dt') || '').replace(/\r/g, ''),
      dp: (params.get('dp') || '').replace(/\r/g, ''),
      p: params.get('_p') || '',
      s: params.get('_s') || '',
      sid: params.get('sid') || '',
    });
  }
  return events;
}

function uniqueHits(hits) {
  const seen = new Set();
  const out = [];
  for (const h of hits) {
    const key = `${h.p}|${h.s}|${h.en}|${h.dl}|${h.dp}|${h.dt}|${h.sid}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(h);
  }
  return out;
}

function pathOf(hit) {
  try {
    if (hit.dp) return hit.dp;
    if (hit.dl) return new URL(hit.dl).pathname;
  } catch {
    // ignore
  }
  return '';
}

async function waitUntil(fn, timeoutMs = 10000) {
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
      rawHits.push(...parseCollectRequest(url, req.postData()));
      await route.fulfill({ status: 204, body: '' });
      return;
    }
    await route.continue();
  });

  const hits = () => uniqueHits(rawHits);
  const pageViews = () => hits().filter((h) => h.en === 'page_view');
  const results = [];

  async function settle(ms = 900) {
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(ms);
  }

  async function headerNav(href, waitRe) {
    const loc = page.locator(`header nav[aria-label="Main"] a[href="${href}"], header a[href="${href}"]`).first();
    await loc.hover();
    await page.waitForTimeout(350);
    await Promise.all([page.waitForURL(waitRe), loc.click()]);
  }

  // --- Landing ---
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

  // --- Single client nav ---
  let mark = pageViews().length;
  await headerNav('/westchester', /\/westchester\/?$/);
  await waitUntil(() => pageViews().slice(mark).some((h) => pathOf(h) === '/westchester'));
  await page.waitForTimeout(700);
  const westchesterTitle = await page.title();
  let navViews = pageViews().slice(mark);
  results.push({
    name: 'client_nav_one_page_view',
    pass:
      navViews.length === 1 &&
      pathOf(navViews[0]) === '/westchester' &&
      navViews[0].dt === westchesterTitle,
    detail: { westchesterTitle, navViews },
  });

  // --- Back ---
  mark = pageViews().length;
  await page.goBack();
  await page.waitForURL((url) => url.pathname === '/');
  await waitUntil(() => pageViews().slice(mark).some((h) => pathOf(h) === '/'));
  await page.waitForTimeout(700);
  const backViews = pageViews().slice(mark);
  results.push({
    name: 'back_one_page_view',
    pass: backViews.length === 1 && pathOf(backViews[0]) === '/',
    detail: { backViews, url: page.url(), title: await page.title() },
  });

  // --- Forward ---
  mark = pageViews().length;
  await page.goForward();
  await page.waitForURL((url) => url.pathname === '/westchester');
  await waitUntil(() => pageViews().slice(mark).some((h) => pathOf(h) === '/westchester'));
  await page.waitForTimeout(700);
  const forwardViews = pageViews().slice(mark);
  results.push({
    name: 'forward_one_page_view',
    pass: forwardViews.length === 1 && pathOf(forwardViews[0]) === '/westchester',
    detail: { forwardViews, url: page.url(), title: await page.title() },
  });

  // --- Production failure case ---
  // Real browser: load /privacy, dwell, header to /westchester, dwell, header to /advertise.
  // Earlier suite missed this: advertise_click was asserted without requiring the advertise page_view,
  // and collect batch POST bodies were only partially parsed.
  rawHits.length = 0;
  await page.goto(`${origin}/privacy`, { waitUntil: 'networkidle' });
  await waitUntil(() => pageViews().some((h) => pathOf(h) === '/privacy'));
  await settle(2000);
  const privacyTitle = await page.title();

  await headerNav('/westchester', /\/westchester\/?$/);
  await waitUntil(() => pageViews().some((h) => pathOf(h) === '/westchester'), 12000);
  await settle(1500);
  const westTitle = await page.title();

  await headerNav('/advertise', /\/advertise\/?$/);
  await waitUntil(
    () =>
      hits().some((h) => h.en === 'advertise_click') &&
      pageViews().some((h) => pathOf(h) === '/advertise'),
    12000,
  );
  await settle(2500);
  const advertiseTitle = await page.title();

  const prodViews = pageViews();
  const prodPaths = prodViews.map((h) => pathOf(h));
  const prodClicks = hits().filter((h) => h.en === 'advertise_click');
  results.push({
    name: 'privacy_westchester_advertise_header_nav_page_views',
    pass:
      prodPaths.filter((p) => p === '/privacy').length === 1 &&
      prodPaths.filter((p) => p === '/westchester').length === 1 &&
      prodPaths.filter((p) => p === '/advertise').length === 1 &&
      prodViews.length === 3 &&
      prodViews.find((h) => pathOf(h) === '/privacy')?.dt === privacyTitle &&
      prodViews.find((h) => pathOf(h) === '/westchester')?.dt === westTitle &&
      prodViews.find((h) => pathOf(h) === '/advertise')?.dt === advertiseTitle &&
      prodClicks.length === 1,
    detail: {
      prodPaths,
      prodViews,
      prodClicks,
      privacyTitle,
      westTitle,
      advertiseTitle,
    },
  });

  // --- Query param client nav ---
  await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
  const homeMark = pageViews().length;
  await waitUntil(() => pageViews().slice(homeMark).some((h) => pathOf(h) === '/'));
  await settle();
  mark = pageViews().length;
  const search = page.getByRole('combobox', { name: /town or zip/i }).first();
  await search.click();
  await search.fill('10501');
  await search.press('Enter');
  await page.waitForURL(/\/westchester\/somers/, { timeout: 10000 });
  await waitUntil(() => pageViews().slice(mark).some((h) => pathOf(h).startsWith('/westchester/somers') || /\/westchester\/somers/.test(h.dl)));
  await page.waitForTimeout(700);
  const queryUrl = page.url();
  const queryViews = pageViews().slice(mark);
  results.push({
    name: 'query_param_client_nav',
    pass:
      /\/westchester\/somers/.test(queryUrl) &&
      /[?&]from=10501/.test(queryUrl) &&
      queryViews.length === 1 &&
      (/\/westchester\/somers/.test(queryViews[0].dl) || pathOf(queryViews[0]).startsWith('/westchester/somers')) &&
      (/from=10501/.test(queryViews[0].dl) || pathOf(queryViews[0]).includes('from=10501')),
    detail: { queryUrl, queryViews, title: await page.title() },
  });

  // Same path, query only, through the App Router client router.
  await settle();
  mark = pageViews().length;
  await page.evaluate(() => {
    window.next.router.push('/westchester/somers');
  });
  await page.waitForURL((url) => url.pathname === '/westchester/somers' && !url.search);
  await waitUntil(() =>
    pageViews()
      .slice(mark)
      .some((h) => pathOf(h) === '/westchester/somers' || (/\/westchester\/somers/.test(h.dl) && !/from=/.test(h.dl))),
  );
  await page.waitForTimeout(700);
  const queryOnlyViews = pageViews().slice(mark);
  results.push({
    name: 'query_only_change',
    pass:
      queryOnlyViews.length === 1 &&
      (pathOf(queryOnlyViews[0]) === '/westchester/somers' || /\/westchester\/somers/.test(queryOnlyViews[0].dl)) &&
      !/from=/.test(queryOnlyViews[0].dl) &&
      !pathOf(queryOnlyViews[0]).includes('from='),
    detail: { url: page.url(), queryOnlyViews, title: await page.title() },
  });

  // --- Custom events ---
  await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
  await settle();
  mark = hits().length;
  await headerNav('/advertise', /\/advertise/);
  await waitUntil(() => hits().slice(mark).some((h) => h.en === 'advertise_click'));
  await page.waitForTimeout(800);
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
