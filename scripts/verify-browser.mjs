/** Local browser acceptance. No new dependency: esbuild comes from Vite.
 * PLAYWRIGHT_MODULE may point to an existing Playwright module supplied by the host.
 * --offline bundles a separate local-file harness: it does NOT certify the HTTP server.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const root = path.resolve(import.meta.dirname, '..');
const offline = process.argv.includes('--offline');
const require = createRequire(import.meta.url);
const bundled = 'C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1207-868-0_26.1207.868.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright';
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || bundled);
const output = path.join(root, 'work', 'browser-check');
await fs.mkdir(output, { recursive: true });
const assets = JSON.parse(await fs.readFile(path.join(root, 'src/data/project-assets.json'), 'utf8'));
let base = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:5173/';
if (offline) {
  await build({
    absWorkingDir: root, entryPoints: ['src/main.jsx'], bundle: true,
    outfile: path.join(output, 'offline.js'), format: 'iife', jsx: 'automatic',
    define: { 'import.meta.env.BASE_URL': JSON.stringify(pathToFileURL(path.join(root, 'public')).href + '/'),
      'process.env.NODE_ENV': '"production"' },
  });
  await fs.writeFile(path.join(output, 'offline.html'), '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="offline.css"><title>Offline verification</title><div id="root"></div><script src="offline.js"></script></html>');
  base = pathToFileURL(path.join(output, 'offline.html')).href;
}
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
const results = [];
try {
  const slugs = Object.keys(assets);
  const routes = ['/', ...slugs.flatMap(slug => [`/projects/${slug}`, `/projects/${slug}/case-study`])];
  for (const route of routes) {
    await page.goto(`${base}#${route}`);
    await page.locator('h1').waitFor();
    if (route !== '/') {
      const slug = route.split('/')[2];
      const heading = await page.locator('h1').innerText();
      assert.ok(heading.length > 0 && !heading.includes('页面未找到'));
      // Load and inspect every image, including below-fold lazy pages.
      for (const img of await page.locator('main img').all()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate(image => image.decode());
        assert.ok(await img.evaluate(image => image.naturalWidth > 0));
      }
      if (route.endsWith('/case-study')) {
        assert.equal(await page.locator('main figure').count(), assets[slug].pages.length);
        await page.getByRole('link', { name: '← 返回项目精华' }).click();
        await page.waitForURL(`**#/projects/${slug}`);
      } else {
        await page.getByText('交互演示待设计', { exact: false }).waitFor();
        await page.getByRole('link', { name: '查看完整 Case Study →' }).click();
        await page.waitForURL(`**#/projects/${slug}/case-study`);
      }
      await page.goBack();
      await page.reload();
      assert.equal(await page.locator('h1').innerText(), heading);
      await page.goForward();
      await page.locator('h1').waitFor();
    }
    results.push({ route, passed: true });
  }
  await page.goto(`${base}#/`);
  assert.equal(await page.locator('.project-list > li').count(), 5);
  for (const slug of slugs) {
    await page.locator(`.project-list a[href="#/projects/${slug}"]`).click();
    await page.waitForURL(`**#/projects/${slug}`);
    await page.getByRole('link', { name: '返回目录', exact: true }).click();
    await page.waitForURL('**#/?section=projects');
  }
  for (const variant of ['', '/case-study']) {
    await page.goto(`${base}#/projects/music-blind-box${variant}`);
    await page.getByRole('link', { name: /下一个项目/ }).click();
    await page.waitForURL(`**#/projects/repose${variant}`);
    await page.getByRole('link', { name: /上一个项目/ }).click();
    await page.waitForURL(`**#/projects/music-blind-box${variant}`);
  }
  for (const section of ['about', 'contact']) {
    await page.goto(`${base}#/projects/repose`);
    await page.locator(`header a[href="#/?section=${section}"]`).click();
    assert.equal(await page.evaluate(() => document.activeElement.id), section);
  }
  for (const route of ['/missing', '/projects/missing', '/projects/missing/case-study']) {
    await page.goto(`${base}#${route}`);
    await page.getByRole('heading', { name: '页面未找到' }).waitFor();
    await page.getByRole('link', { name: '返回首页', exact: true }).last().click();
    await page.waitForURL('**#/');
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of routes) {
    await page.goto(`${base}#${route}`);
    await page.locator('h1').waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Mobile overflow: ${route}`);
  }
  await page.goto(`${base}#/`);
  await page.keyboard.press('Tab');
  assert.ok(await page.locator(':focus').count());
  await page.screenshot({ path: path.join(output, 'home-mobile.png'), fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${base}#/projects/repose`);
  await page.screenshot({ path: path.join(output, 'repose-desktop.png'), fullPage: true });
  assert.deepEqual(errors, [], 'Browser console/runtime errors');
  const report = { mode: offline ? 'offline-local-file' : 'live-http', routes: results,
    navigation: 'passed', pageRefresh: 'passed', backForward: 'passed', projectWraparound: 'passed',
    sectionFocus: 'passed', notFound: 'passed', mobileOverflow: 'passed', images: 'passed', errors,
    caveat: offline ? 'Local-file source bundle tested. HTTP, Vite HMR and deployed chunk loading are NOT certified.' : null };
  await fs.writeFile(path.join(output, `${offline ? 'offline' : 'live'}-report.json`), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
