/**
 * Verifies the built site in a real browser.
 *
 * Serves out/ over http and drives it with Chromium, asserting the things that
 * have actually broken on this project before:
 *
 *   - content stuck invisible after a client-side navigation
 *   - heading levels skipping, images without alt text, controls without names
 *   - internal links 404ing
 *   - the mobile menu not opening
 *   - content missing with JavaScript disabled or reduced motion on
 *   - horizontal overflow
 *
 * Exits non-zero on any failure, so CI can gate on it.
 *
 *   node scripts/verify.mjs
 */

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '..', 'out');
const PORT = Number(process.env.VERIFY_PORT ?? 4321);
const BASE = `http://127.0.0.1:${PORT}`;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};

/* -------------------------------------------------------------------------- */

async function serve() {
  const server = createServer(async (req, res) => {
    try {
      const url = decodeURIComponent(new URL(req.url, BASE).pathname);
      let file = join(ROOT, url);
      const info = await stat(file).catch(() => null);
      if (info?.isDirectory()) file = join(file, 'index.html');
      else if (!info && !extname(url)) file = join(ROOT, `${url}.html`);

      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('not found');
    }
  });
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  return server;
}

/* -------------------------------------------------------------------------- */

const failures = [];
const fail = (msg) => failures.push(msg);
const step = (name) => process.stdout.write(`  ${name.padEnd(52)}`);
const done = (before) => console.log(failures.length === before ? 'ok' : 'FAILED');

const ROUTES = [
  '/',
  '/work/agentdebuggerenv/',
  '/work/joyverse/',
  '/work/intelliinspect/',
  '/work/reconciliation-agent/',
  '/archive/',
];

/** How many [data-reveal] elements currently inside the viewport are invisible. */
const stuckInView = (page) =>
  page.evaluate(
    () =>
      [...document.querySelectorAll('[data-reveal]')].filter((el) => {
        const r = el.getBoundingClientRect();
        const onScreen = r.top < window.innerHeight && r.bottom > 0;
        return onScreen && getComputedStyle(el).opacity === '0';
      }).length,
  );

async function run() {
  const server = await serve();
  const browser = await chromium.launch();

  try {
    /* --- static output present ------------------------------------------- */
    {
      const before = failures.length;
      step('static export present');
      for (const route of ROUTES) {
        const res = await fetch(BASE + route);
        if (!res.ok) fail(`route ${route} returned ${res.status}`);
      }
      done(before);
    }

    /* --- accessibility ---------------------------------------------------- */
    {
      const before = failures.length;
      step('accessibility');
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      for (const route of ROUTES) {
        await page.goto(BASE + route, { waitUntil: 'networkidle' });
        const r = await page.evaluate(() => {
          const out = { levels: [], noAlt: [], unlabelled: [], lang: document.documentElement.lang };
          document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach((h) => out.levels.push(+h.tagName[1]));
          document.querySelectorAll('img').forEach((i) => {
            if (!i.hasAttribute('alt')) out.noAlt.push(i.getAttribute('src') ?? '?');
          });
          document.querySelectorAll('a, button').forEach((el) => {
            const name = (el.innerText || el.getAttribute('aria-label') || '').trim();
            if (!name) out.unlabelled.push(el.tagName + (el.getAttribute('href') ?? ''));
          });
          return out;
        });

        const h1s = r.levels.filter((l) => l === 1).length;
        if (h1s !== 1) fail(`${route}: expected one h1, found ${h1s}`);
        for (let i = 1; i < r.levels.length; i++) {
          if (r.levels[i] - r.levels[i - 1] > 1) {
            fail(`${route}: heading jumps h${r.levels[i - 1]} to h${r.levels[i]}`);
          }
        }
        if (r.lang !== 'en') fail(`${route}: html lang is "${r.lang}"`);
        if (r.noAlt.length) fail(`${route}: images without alt: ${r.noAlt.join(', ')}`);
        if (r.unlabelled.length) fail(`${route}: unlabelled controls: ${r.unlabelled.join(', ')}`);
      }
      await page.close();
      done(before);
    }

    /* --- responsive: no horizontal overflow -------------------------------- */
    {
      const before = failures.length;
      step('no horizontal overflow');
      for (const width of [390, 834, 1512]) {
        const page = await browser.newPage({ viewport: { width, height: 900 } });
        for (const route of ROUTES) {
          await page.goto(BASE + route, { waitUntil: 'networkidle' });
          const o = await page.evaluate(() => ({
            s: document.documentElement.scrollWidth,
            c: document.documentElement.clientWidth,
          }));
          if (o.s > o.c + 1) fail(`${route} at ${width}px overflows: ${o.s} > ${o.c}`);
        }
        await page.close();
      }
      done(before);
    }

    /* --- client-side navigation keeps content visible ---------------------- */
    {
      const before = failures.length;
      step('content visible after soft navigation');
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });

      const check = async (label) => {
        await page.waitForTimeout(1500);
        const n = await stuckInView(page);
        if (n > 0) fail(`${label}: ${n} on-screen elements stuck invisible`);
      };

      await page.locator('a[href="/work/agentdebuggerenv/"]').first().click();
      await page.waitForURL('**/agentdebuggerenv/**');
      await check('soft nav into case study');

      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.locator('a[href="/work/joyverse/"]').last().click();
      await page.waitForURL('**/joyverse/**');
      await check('soft nav between case studies');

      await page.goBack();
      await check('browser back');

      await page.locator('header a[href="/archive/"]').first().click();
      await page.waitForURL('**/archive/**');
      await check('soft nav to archive');

      await page.close();
      done(before);
    }

    /* --- internal links resolve -------------------------------------------- */
    {
      const before = failures.length;
      step('internal links resolve');
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      const seen = new Set();
      for (const route of ROUTES) {
        await page.goto(BASE + route, { waitUntil: 'networkidle' });
        const hrefs = await page.locator('a[href]').evaluateAll((as) =>
          as
            .map((a) => a.getAttribute('href'))
            .filter((h) => h && !h.startsWith('http') && !h.startsWith('mailto') && !h.startsWith('#')),
        );
        hrefs.forEach((h) => seen.add(h.split('#')[0]));
      }
      for (const href of seen) {
        if (!href) continue;
        const res = await fetch(BASE + href);
        if (!res.ok) fail(`internal link ${href} returned ${res.status}`);
      }
      await page.close();
      done(before);
    }

    /* --- mobile menu -------------------------------------------------------- */
    {
      const before = failures.length;
      step('mobile menu opens, closes and navigates');
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(BASE + '/work/joyverse/', { waitUntil: 'networkidle' });

      if (await page.locator('#mobile-menu').isVisible()) fail('mobile menu visible before opening');
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.waitForTimeout(300);
      if (!(await page.locator('#mobile-menu').isVisible())) fail('mobile menu did not open');

      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
      if (await page.locator('#mobile-menu').isVisible()) fail('Escape did not close the mobile menu');

      await page.getByRole('button', { name: 'Menu' }).click();
      await page.locator('#mobile-menu a', { hasText: 'Archive' }).click();
      await page
        .waitForURL('**/archive/**', { timeout: 8000 })
        .catch(() => fail('mobile menu link did not navigate'));

      await page.close();
      done(before);
    }

    /* --- degrades without JS, and under reduced motion ---------------------- */
    {
      const before = failures.length;
      step('degrades without JS and under reduced motion');

      const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
      const a = await noJs.newPage();
      await a.goto(BASE + '/work/agentdebuggerenv/', { waitUntil: 'domcontentloaded' });
      const text = await a.locator('body').innerText();
      if (!text.includes('remote-code-execution')) fail('case study content missing with JS disabled');
      const hiddenNoJs = await a.evaluate(
        () => [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length,
      );
      if (hiddenNoJs > 0) fail(`${hiddenNoJs} elements hidden with JS disabled`);
      await noJs.close();

      const reduced = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
      await reduced.goto(BASE + '/', { waitUntil: 'networkidle' });
      await reduced.waitForTimeout(1200);
      const hiddenReduced = await reduced.evaluate(
        () => [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length,
      );
      if (hiddenReduced > 0) fail(`${hiddenReduced} elements hidden under prefers-reduced-motion`);
      await reduced.close();

      done(before);
    }

    /* --- house style -------------------------------------------------------- */
    {
      const before = failures.length;
      step('no em dashes or emoji in rendered copy');
      const page = await browser.newPage();
      for (const route of ROUTES) {
        await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
        const body = await page.locator('body').innerText();
        if (body.includes('—')) fail(`${route} contains an em dash`);
        if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(body)) fail(`${route} contains an emoji`);
      }
      await page.close();
      done(before);
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log('');
  if (failures.length) {
    console.error(`${failures.length} check(s) failed:\n`);
    failures.forEach((f) => console.error(`  - ${f}`));
    process.exit(1);
  }
  console.log('All checks passed.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
