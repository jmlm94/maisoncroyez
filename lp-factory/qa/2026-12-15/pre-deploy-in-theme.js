// Pre-deploy test: the LIVE kits page with the NEW body, script, styles and pictures swapped in by the browser (nothing on the
// store changes). Real theme, real cart, the page's own buttons. usage: node pre.js <option: 1|2|3|once> <shot.png>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const R = '/home/user/maisoncroyez/lp-factory/pages/diffuser-kits-rebrand/'; const opt = process.argv[2] || '2'; const shot = process.argv[3] || 'pre.png';
(async () => {
  const br = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const pg = await ctx.newPage();
  const errs = [], bad = []; pg.on('pageerror', (e) => { if (!/Failed to fetch|Load failed|web-pixel|importScripts/.test(e.message)) errs.push(e.message.slice(0, 200)); });
  pg.on('response', (r) => { const u = new URL(r.url()); if (u.hostname === 'maisoncroyez.com' && /^\/cart|^\/checkout/.test(u.pathname) && r.status() >= 400) bad.push(r.request().method() + ' ' + u.pathname + ' ' + r.status()); });
  const body = fs.readFileSync(R + 'store/page-body.html', 'utf8');
  await pg.route('https://maisoncroyez.com/pages/diffuser-kits-2*', async (route) => {
    const res = await route.fetch(); let h = await res.text();
    const a = h.indexOf('<style>.shopify-section--main-page .page > h1'); const m = /mc-dkr-app\.js\?v=[a-z0-9-]+"><\/script>/.exec(h);
    if (a < 0 || !m) { console.log('COULD NOT FIND THE OLD BODY', res.status(), h.length); return route.fulfill({ response: res }); }
    h = h.slice(0, a) + body + h.slice(m.index + m[0].length); route.fulfill({ response: res, body: h });
  });
  await pg.route(/\/cdn\/shop\/files\/mc-dkr(-app\.js|\.css)/, (route) => { const f = /app\.js/.test(route.request().url()) ? 'mc-dkr-app.js' : 'mc-dkr.css'; route.fulfill({ path: R + 'store/' + f, contentType: f.endsWith('js') ? 'application/javascript' : 'text/css' }); });
  await pg.route(/\/cdn\/shop\/files\/mc-dkr-(g3-0\d|cut-[a-z]+)\.webp/, (route) => { const n = /mc-dkr-(g3-0\d|cut-[a-z]+)\.webp/.exec(route.request().url())[1]; route.fulfill({ path: R + 'img/' + n.replace('g3-', 'g-') + '.webp', contentType: 'image/webp' }); });
  const res = await pg.goto('https://maisoncroyez.com/pages/diffuser-kits-2', { waitUntil: 'domcontentloaded', timeout: 60000 }); console.log('page', res.status());
  await pg.waitForSelector('#mcr #cta', { timeout: 30000 }); await pg.waitForTimeout(2500);
  await pg.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST', headers: { Accept: 'application/json' } }); });
  const sel = opt === 'once' ? '#once' : '#diffs .cardb[data-o="' + opt + '"]'; await pg.locator(sel).scrollIntoViewIfNeeded(); await pg.locator(sel).click(); await pg.waitForTimeout(300);
  const before = await pg.evaluate(() => ({ cta: document.querySelector('#cta').innerText.replace(/\s+/g, ' '), h: document.querySelector('#s2-h').innerText, cost: document.querySelector('#s-cost').innerText, stick: document.querySelector('#stick-sum').innerText, tiles: [...document.querySelectorAll('#diffs .cardb')].map((b) => b.innerText.replace(/\s+/g, ' ')), cut: [...document.querySelectorAll('#diffs img')].map((i) => i.naturalWidth), over: document.documentElement.scrollWidth - innerWidth }));
  console.log(JSON.stringify(before));
  await pg.locator('#cta').scrollIntoViewIfNeeded(); await pg.locator('#cta').click(); await pg.waitForTimeout(5000);
  const cart = await pg.evaluate(async () => { const r = await fetch('/cart.js', { headers: { Accept: 'application/json' }, cache: 'no-store' }); if (!r.ok) return { err: r.status }; const c = await r.json(); return { total: c.total_price / 100, discount: c.total_discount / 100, items: c.items.map((i) => [i.product_title.slice(0, 30), i.quantity, i.final_line_price / 100, (i.selling_plan_allocation || {}).selling_plan ? i.selling_plan_allocation.selling_plan.name : 'one-time']) }; });
  console.log('CART', JSON.stringify(cart));
  const dr = await pg.evaluate(() => { const d = document.querySelector('#cart-drawer'); if (!d) return null; return { open: d.hasAttribute('open'), text: d.innerText.replace(/\n\s*\n+/g, '\n').slice(0, 1800) }; });
  console.log('DRAWER open:', dr && dr.open); console.log(dr && dr.text); console.log('toast:', await pg.evaluate(() => document.querySelector('#toast').className + ' | ' + document.querySelector('#toast').innerText));
  await pg.screenshot({ path: shot }); console.log('errors', JSON.stringify(errs), 'bad', JSON.stringify(bad)); await br.close();
})().catch((e) => { console.error('ERROR', e.message.slice(0, 400)); process.exit(1); });
