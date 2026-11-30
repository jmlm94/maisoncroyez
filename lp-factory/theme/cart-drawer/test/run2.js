// Entry points on a theme that already holds the new drawer (PREVIEW=<theme id> for an unpublished one): a product page's own
// add to cart button and the header cart icon. Pages are the store's real ones; only the cart endpoints are simulated.
// needs: npm i liquidjs
const { chromium } = require('playwright'); const fs = require('fs'); const M = require('./render.js');
const OUT = (process.env.OUT || __dirname) + '/shots'; fs.mkdirSync(OUT, { recursive: true }); const SITE = 'https://maisoncroyez.com';
(async () => {
  const br = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {}); let fail = 0; const ok = (c, m) => { if (!c) fail++; console.log((c ? '  ok   ' : '  FAIL ') + m.slice(0, 260)); };
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700 }); const pg = await ctx.newPage(); const state = []; const posts = []; const errs = []; let sid = null;
    pg.on('pageerror', (e) => { if (/mcc|MCCart|cart-drawer/i.test(e.stack || '')) errs.push(e.message); });
    const wrap = () => '<div id="shopify-section-' + sid + '" class="shopify-section">' + M.render(state) + '</div>';
    const json = (route, withSections) => { const c = M.cartOf(state); if (withSections && sid) c.sections = { [sid]: wrap() }; return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(c) }); };
    await pg.route(/\/cart\/(add|change|update)(\.js)?(\?|$)/, (route) => { const raw = route.request().postData() || ''; let b; try { b = JSON.parse(raw); } catch (e) { const f = (n) => { const m = new RegExp('name="' + n + '"\\r?\\n\\r?\\n([^\\r\\n]*)').exec(raw) || new RegExp('(?:^|&)' + n + '=([^&]*)').exec(raw); return m ? decodeURIComponent(m[1]) : ''; }; b = { items: [{ id: +f('id'), quantity: +(f('quantity') || 1), selling_plan: +f('selling_plan') || 0 }] }; }
      posts.push([new URL(route.request().url()).pathname, JSON.stringify(b).slice(0, 160)]); M.apply(state, route.request().url(), b); return json(route, true); });
    await pg.route(/\/cart\.js/, (route) => json(route, false));
    await pg.route(/section_id=[^&]*cart-drawer/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: wrap() }));
    if (process.env.PREVIEW) await pg.goto(SITE + '/?preview_theme_id=' + process.env.PREVIEW + '&pb=0', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await pg.goto(SITE + '/products/golden-blossom-harmony-for-love-100ml', { waitUntil: 'domcontentloaded', timeout: 60000 }); await pg.waitForFunction(() => window.customElements && customElements.get('cart-drawer'), null, { timeout: 30000 }); await pg.waitForTimeout(2500);
    const info = await pg.evaluate(() => { const d = document.getElementById('cart-drawer'); return { theme: window.Shopify && Shopify.theme && Shopify.theme.id, isNew: d.classList.contains('mcc'), sid: d.closest('.shopify-section').id.replace('shopify-section-', ''), mc: !!window.MCCart }; }); sid = info.sid;
    console.log(w + 'x' + h, JSON.stringify(info)); ok(info.isNew && info.mc, 'the new drawer is on the product page');
    const read = () => pg.evaluate(() => { const d = document.getElementById('cart-drawer'); const r = d.getBoundingClientRect(); return { open: d.hasAttribute('open'), rect: [r.left, r.top, r.width, r.height].map(Math.round), vw: innerWidth, vh: innerHeight, lines: [...d.querySelectorAll('.mcc-line')].map((e) => e.innerText.replace(/\s+/g, ' ').trim()), band: (d.querySelector('.mcc-band') || {}).innerText || null, go: (d.querySelector('.mcc-go') || {}).innerText || null, count: [...document.querySelectorAll('cart-count, .header__cart-count, [class*="cart-count"]')].map((e) => e.innerText.trim()).filter(Boolean)[0] || null }; });
    const btn = pg.locator('form[action*="/cart/add"] button[type="submit"]:visible').first(); const n = await btn.count(); console.log('  add to cart buttons found:', n, n ? JSON.stringify((await btn.innerText()).replace(/\s+/g, ' ').trim()) : '');
    if (n) { await btn.scrollIntoViewIfNeeded(); await btn.click(); await pg.waitForTimeout(3500); let r = await read(); console.log('  ', JSON.stringify(posts), JSON.stringify(r));
      ok(posts.some((p) => /cart\/add/.test(p[0])), 'the product page posted its own add to cart'); ok(r.open && r.lines.length === 1 && /Golden Blossom Harmony/.test(r.lines[0]), 'the new drawer opens with the scent in it: ' + r.lines[0]);
      ok(w < 700 ? r.rect.join() === [0, 0, r.vw, r.vh].join() : r.rect[2] === 480 && r.rect[3] === r.vh && r.rect[0] + 480 === r.vw, 'full size: ' + r.rect); await pg.screenshot({ path: OUT + '/P-' + w + '-product-add.png' });
      await pg.locator('#cart-drawer .mcc-x').click(); await pg.waitForTimeout(900); r = await read(); ok(!r.open, 'the X closes it'); }
    const icon = pg.locator('a[href$="/cart"][aria-controls="cart-drawer"]:visible, header a[href$="/cart"]:visible').first(); const ni = await icon.count(); console.log('  header cart links found:', ni);
    if (ni) { await icon.click(); await pg.waitForTimeout(1500); const r = await read(); ok(r.open && !/\/cart$/.test(new URL(pg.url()).pathname), 'the header cart icon opens the drawer (no trip to the cart page)'); }
    ok(!errs.length, 'no drawer script errors: ' + errs.join(' | ')); await ctx.close();
  }
  await br.close(); console.log(fail ? fail + ' CHECK(S) FAILED' : 'ALL CHECKS PASSED');
})().catch((e) => { console.error('RUN ERROR', e); process.exit(1); });
