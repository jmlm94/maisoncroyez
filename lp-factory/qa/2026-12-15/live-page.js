// Live QA of the kits page as deployed: the page's own buttons, a real cart, the theme's drawer. usage: node live.js <1|2|3|once> <prefix>
const { chromium } = require('playwright'); const opt = process.argv[2] || '2'; const pre = process.argv[3] || 'live';
(async () => {
  const br = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const pg = await ctx.newPage();
  const errs = [], bad = []; pg.on('pageerror', (e) => { if (!/Failed to fetch|Load failed|web-pixel|importScripts/.test(e.message)) errs.push(e.message.slice(0, 200)); });
  pg.on('response', (r) => { const u = new URL(r.url()); if (u.hostname === 'maisoncroyez.com' && (/^\/cart|^\/checkout/.test(u.pathname) || /mc-dkr/.test(u.pathname)) && r.status() >= 400) bad.push(r.request().method() + ' ' + u.pathname + ' ' + r.status()); });
  const res = await pg.goto('https://maisoncroyez.com/pages/diffuser-kits-2', { waitUntil: 'domcontentloaded', timeout: 60000 }); console.log('page', res.status());
  await pg.waitForSelector('#mcr #cta', { timeout: 30000 }); await pg.waitForTimeout(3000);
  const key = await pg.evaluate(() => [...document.querySelectorAll('script[src*="mc-dkr-app"],link[href*="mc-dkr.css"]')].map((e) => (e.src || e.href).split('/').pop()));
  console.log('files', JSON.stringify(key));
  if (pre.endsWith('top')) await pg.screenshot({ path: pre + '.png' });
  const imgs = await pg.evaluate(async () => { const a = [...document.querySelectorAll('#mcr #track img, #mcr #diffs img')]; a.forEach((i) => { i.loading = 'eager'; }); await new Promise((r) => setTimeout(r, 2500)); return a.map((i) => [i.currentSrc.split('/').pop().split('?')[0], i.naturalWidth]); });
  console.log('pictures', JSON.stringify(imgs));
  await pg.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST', headers: { Accept: 'application/json' } }); });
  const sel = opt === 'once' ? '#once' : '#diffs .cardb[data-o="' + opt + '"]'; await pg.locator(sel).scrollIntoViewIfNeeded(); await pg.locator(sel).click(); await pg.waitForTimeout(400);
  await pg.screenshot({ path: pre + '-step1.png' });
  const before = await pg.evaluate(() => ({ cta: document.querySelector('#cta').innerText.replace(/\s+/g, ' '), h: document.querySelector('#s2-h').innerText, cost: document.querySelector('#s-cost').innerText, stick: document.querySelector('#stick-sum').innerText, charge: document.querySelector('#charge').innerText.slice(0, 220), over: document.documentElement.scrollWidth - innerWidth }));
  console.log(JSON.stringify(before));
  await pg.locator('#cta').scrollIntoViewIfNeeded(); await pg.locator('#cta').click(); await pg.waitForTimeout(5500);
  const cart = await pg.evaluate(async () => { const r = await fetch('/cart.js', { headers: { Accept: 'application/json' }, cache: 'no-store' }); if (!r.ok) return { err: r.status }; const c = await r.json(); return { total: c.total_price / 100, discount: c.total_discount / 100, items: c.items.map((i) => [i.product_title.slice(0, 30), i.quantity, i.final_line_price / 100, (i.selling_plan_allocation || {}).selling_plan ? i.selling_plan_allocation.selling_plan.name : 'one-time']) }; });
  console.log('CART', JSON.stringify(cart));
  const dr = await pg.evaluate(() => { const d = document.querySelector('#cart-drawer'); if (!d) return null; const t = d.innerText.replace(/\n\s*\n+/g, '\n'); return { open: d.hasAttribute('open'), head: t.slice(0, 420), foot: t.slice(t.indexOf('Subtotal'), t.indexOf('Subtotal') + 260) }; });
  console.log('DRAWER', JSON.stringify(dr)); await pg.screenshot({ path: pre + '-drawer.png' });
  console.log('errors', JSON.stringify(errs), 'bad', JSON.stringify(bad)); await br.close();
})().catch((e) => { console.error('ERROR', e.message.slice(0, 400)); process.exit(1); });
