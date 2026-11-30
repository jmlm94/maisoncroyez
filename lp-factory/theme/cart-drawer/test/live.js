// The published drawer on the real store with a real cart (cleared at the end). Nothing is bought: the run stops at the checkout page.
// usage: node live.js   (through the session proxy when HTTPS_PROXY is set; PREVIEW=<theme id> checks an unpublished theme)
const { chromium } = require('playwright'); const fs = require('fs');
const OUT = (process.env.OUT || __dirname) + '/live'; fs.mkdirSync(OUT, { recursive: true });
const SITE = 'https://maisoncroyez.com'; const K = [68206141505645, 68206141538413, 68206141571181]; const V = { golden: 41212020457581, midnight: 41212019933293, euphoric: 41212020752493 }; const P30 = 7883817069;
const TRACK = [['meta', /facebook\.com\/tr|connect\.facebook\.net/], ['triplewhale', /triplewhale|config-security\.com|trkn\.us|api\.triplewhale/], ['klaviyo', /klaviyo\.com/], ['postscript', /postscript\.io/], ['shopify', /monorail|\/api\/collect|\/wpm@|web-pixels|\.well-known\/shopify\/monorail|sf_private_access_tokens|shop\.app\/pay/], ['google', /google-analytics|googletagmanager|doubleclick|googleadservices/], ['tiktok', /tiktok/], ['subi', /subi\.co/]];
(async () => {
  const br = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {}); let fail = 0; const log = []; const say = (s) => { console.log(s); log.push(s); };
  const ok = (c, m) => { if (!c) fail++; say((c ? '  ok   ' : '  FAIL ') + m); };
  async function ctx(w, h) { const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700 }); const pg = await c.newPage(); pg.reqs = []; pg.errs = [];
    c.on('request', (q) => { const u = q.url(); for (const [n, re] of TRACK) if (re.test(u)) { let ev = ''; try { const U = new URL(u); ev = U.searchParams.get('ev') || ''; if (!ev && q.postData()) { const m = /"event_name":"([^"]+)"|[?&]ev=([A-Za-z]+)|"event":"([^"]+)"|"name":"([a-z_]+)"/.exec(q.postData()); if (m) ev = m[1] || m[2] || m[3] || m[4]; } } catch (e) {} pg.reqs.push([n, new URL(u).host, ev, Date.now()]); break; } });
    pg.on('pageerror', (e) => { if (/mcc|MCCart|cart-drawer/i.test(e.stack || '')) pg.errs.push(e.message); });
    if (process.env.PREVIEW) { await pg.goto(SITE + '/?preview_theme_id=' + process.env.PREVIEW + '&pb=0', { waitUntil: 'domcontentloaded', timeout: 60000 }); say('theme in this browser: ' + JSON.stringify(await pg.evaluate(() => window.Shopify && Shopify.theme && { id: Shopify.theme.id, name: Shopify.theme.name, role: Shopify.theme.role }))); }
    return pg; }
  const api = async (pg, path, body) => { await pg.waitForTimeout(PACE); return api1(pg, path, body); };
  const api1 = (pg, path, body) => pg.evaluate(async ([p, b]) => { const r = await fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(b || {}) }); let j = null; try { j = await r.json(); } catch (e) {} return { status: r.status, j }; }, [path, body]);
  const cart1 = (pg) => pg.evaluate(async () => { const c = await (await fetch('/cart.js', { headers: { Accept: 'application/json' } })).json(); return { total: c.total_price, n: c.item_count, items: c.items.map((i) => ({ v: i.variant_id, q: i.quantity, line: i.final_line_price, plan: i.selling_plan_allocation ? i.selling_plan_allocation.selling_plan.id : 0, disc: (i.line_level_discount_allocations || []).map((d) => d.discount_application && d.discount_application.title) })) }; });
  // human pace between cart reads; if the store answers with a page in place of the cart (its bot check), wait once, then stop: the check is not worked around
  const cart = async (pg) => { await pg.waitForTimeout(1500); try { return await cart1(pg); } catch (e) { say('  (the store answered a cart read with a page, waiting 45 s once)'); await pg.waitForTimeout(45000); return cart1(pg); } };
  const read = (pg) => pg.evaluate(() => { const d = document.getElementById('cart-drawer'); if (!d) return { missing: true }; const q = (s) => [...d.querySelectorAll(s)].map((e) => e.innerText.replace(/\s+/g, ' ').trim()); const R = (e) => e.getBoundingClientRect(); const r = R(d), ft = d.querySelector('.mcc-foot'); const terms = d.querySelector('.mcc-terms'), fast = d.querySelector('.mcc-fast');
    return { isNew: d.classList.contains('mcc'), open: d.hasAttribute('open'), rect: [r.left, r.top, r.width, r.height].map(Math.round), vw: innerWidth, vh: innerHeight, title: q('.mcc-title')[0], offer: q('.mcc-offer')[0] || q('.mcc-band')[0] || null, offerBtn: q('.mcc-btn')[0] || null, lines: q('.mcc-line'),
      slot: q('.mcc-slot .mcc-h')[0] || null, slotP: q('.mcc-slot-p')[0] || null, drop: q('.mcc-slot-drop')[0] || null, chips: q('.mcc-chips button'), moreH: q('.mcc-more .mcc-h')[0] || null, more: q('.mcc-up b'), moreSub: q('.mcc-up span'), rows: q('.mcc-rows > *'), go: q('.mcc-go')[0] || null, empty: q('.mcc-empty-t')[0] || null,
      footGap: ft ? Math.round(r.bottom - R(ft).bottom) : null, footH: ft ? Math.round(R(ft).height) : null, terms: terms ? { h: Math.round(R(terms).height), html: terms.innerHTML.replace(/\s+/g, ' ').slice(0, 160) } : null, fast: fast ? { h: Math.round(R(fast).height), kids: fast.querySelectorAll('*').length, html: fast.innerHTML.replace(/\s+/g, ' ').slice(0, 200) } : null,
      thumbs: [...d.querySelectorAll('.mcc-thumb img, .mcc-up img')].filter((i) => i.complete && !i.naturalWidth).length, over: document.documentElement.scrollWidth - innerWidth, text: d.innerText }; });
  const settle = async (pg) => { await pg.waitForTimeout(250); await pg.waitForFunction(() => !document.getElementById('cart-drawer').classList.contains('mcc-busy'), null, { timeout: 20000 }); await pg.waitForTimeout(700); };
  const PACE = +process.env.PACE || 0;   // extra pause before each cart action, to stay at a person's pace
  const tap = async (pg, sel) => { await pg.waitForTimeout(PACE); await pg.locator('#cart-drawer ' + sel).first().click(); await settle(pg); };
  const pixels = (pg, since) => { const m = {}; for (const [n, h, ev, t] of pg.reqs) if (t >= since) { const k = n + (n === 'shopify' ? '' : '@' + h) + (ev ? ':' + ev : ''); m[k] = (m[k] || 0) + 1; } return JSON.stringify(m); };

  // ---- phone ----
  let pg = await ctx(390, 844);
  let res = await pg.goto(SITE + '/pages/diffuser-kits-2', { waitUntil: 'domcontentloaded', timeout: 60000 }); say('kits page ' + res.status());
  await pg.waitForFunction(() => window.customElements && customElements.get('cart-drawer'), null, { timeout: 30000 }); await pg.waitForTimeout(2500);
  say('pixels loaded on the kits page: ' + pixels(pg, 0));
  let r = await read(pg), a, t0, c; ok(r.isNew === true, 'the new drawer is on the page'); ok(await pg.evaluate(() => !!(window.MCCart && window.MCCart.open)), 'window.MCCart.open is there for the pages');
  if (process.env.PART !== '2') {
  a = await api(pg, '/cart/clear.js'); say('clear ' + a.status);
  t0 = Date.now(); a = await api(pg, '/cart/add.js', { items: [{ id: K[0], quantity: 1 }, { id: V.golden, quantity: 1 }] }); say('add kit + scent: ' + a.status + (a.status !== 200 ? ' ' + JSON.stringify(a.j).slice(0, 200) : ''));
  if (a.status !== 200) { say('STOP: the store refused the cart request (' + a.status + '), nothing more can be read from here.'); fs.writeFileSync(OUT + '/live.txt', log.join('\n')); await br.close(); process.exit(2); }
  await pg.waitForTimeout(2500); say('after a plain cart/add.js: ' + pixels(pg, t0));
  c = await cart(pg); say('cart: ' + JSON.stringify(c)); ok(c.total === 8900 && c.items.some((i) => i.v === V.golden && i.line === 0), 'store rule: the scent is free with the kit, total $89');
  const opened = await pg.evaluate(() => window.MCCart.open()); await pg.waitForTimeout(1800); r = await read(pg); ok(opened && r.open && r.lines.length === 2, 'MCCart.open() opens the drawer on the kits page with the cart in it: ' + r.lines.length + ' lines');
  await pg.screenshot({ path: OUT + '/1-kits-page-drawer.png' });
  await pg.goto(SITE + '/cart', { waitUntil: 'domcontentloaded', timeout: 60000 }); await pg.waitForFunction(() => { const d = document.getElementById('cart-drawer'); return d && d.hasAttribute('open'); }, null, { timeout: 30000 }).catch(() => {}); await pg.waitForTimeout(2500);
  r = await read(pg); say('A ' + JSON.stringify({ ...r, text: undefined }));
  ok(r.open, 'the cart page opens the drawer'); ok(r.rect.join() === [0, 0, r.vw, r.vh].join(), 'full screen on a phone: ' + r.rect); ok(r.footGap === 0, 'pay bar at the bottom edge (height ' + r.footH + ')');
  ok(/Add Diffuser \/ \$70/.test(r.offerBtn || ''), 'offer button: ' + r.offerBtn); ok(/^Maison Croyez Diffuser Kits Includes 1 Free Scent on your order\./.test(r.lines[0] || ''), 'kit line (the Shopify product title): ' + r.lines[0]);
  ok(/100ml, free with your kit\. FREE \$39\.95/.test(r.lines[1] || ''), 'scent line: ' + r.lines[1]); ok(r.more.length === 7 && r.moreSub.every((x) => /^Smells like/.test(x)), 'seven scents with smells like: ' + r.more.join(', '));
  ok(r.go === 'Checkout | $89.00' && r.rows.some((x) => /You save \$39\.95/.test(x)), 'totals: ' + r.rows.join(' || ') + ' / ' + r.go); ok(r.thumbs === 0, 'pictures load'); ok(r.over <= 0, 'no sideways scroll');
  say('Shop Pay banner: ' + JSON.stringify(r.terms)); say('fast pay: ' + JSON.stringify(r.fast)); await pg.screenshot({ path: OUT + '/2-cart-kit1.png' });
  t0 = Date.now(); await tap(pg, '.mcc-btn'); await pg.waitForTimeout(2500); r = await read(pg); c = await cart(pg); say('after the offer: ' + JSON.stringify(c)); say('tracking after "+ Add Diffuser": ' + pixels(pg, t0));
  ok(c.items.some((i) => i.v === K[1]) && !c.items.some((i) => i.v === K[0]), 'offer: the cart now holds the 2 diffuser kit, total for now ' + c.total); ok(r.slot === 'Pick your free scent' && r.chips.length === 7 && !r.offerBtn, 'free scent slot with 7 scents takes the top: ' + r.slot); ok(r.drop === 'Once picked, your scents are free and your total drops to $159.00.', 'note on the total: ' + r.drop);
  await pg.screenshot({ path: OUT + '/3-kit2-slot.png' });
  t0 = Date.now(); await tap(pg, '.mcc-chips button:nth-child(2)'); await pg.waitForTimeout(2000); r = await read(pg); c = await cart(pg); say('tracking after picking the free scent: ' + pixels(pg, t0));
  ok(c.total === 15900 && c.items.filter((i) => i.line === 0).length === 2 && !r.slot, 'second scent is free too, still $159: ' + JSON.stringify(c.items.map((i) => [i.v, i.line])));
  ok(r.rows.some((x) => /You save \$98\.90/.test(x)), 'you save: ' + r.rows.join(' || ')); say('fast pay after re-render: ' + JSON.stringify(r.fast)); say('Shop Pay banner after re-render: ' + JSON.stringify(r.terms));
  await tap(pg, '.mcc-up:nth-of-type(3) .mcc-add'); c = await cart(pg); ok(c.total === 19895, 'a third scent is paid: ' + c.total);
  await tap(pg, '.mcc-line--kit .mcc-qty button:first-child'); c = await cart(pg); ok(c.items.some((i) => i.v === K[0]) && c.total === 16890, 'minus: back to one diffuser, one scent free: ' + c.total);
  await pg.screenshot({ path: OUT + '/4-kit1-three-scents.png' });
  } else { await pg.goto(SITE + '/cart', { waitUntil: 'domcontentloaded', timeout: 60000 }); await pg.waitForTimeout(3000); }
  // ---- refills ----
  await api(pg, '/cart/clear.js'); a = await api(pg, '/cart/add.js', { items: [{ id: K[1], quantity: 1 }, { id: V.golden, quantity: 1, selling_plan: P30 }, { id: V.midnight, quantity: 1, selling_plan: P30 }] }); say('add kit of two + two refill scents: ' + a.status); if (a.status !== 200) { say('STOP: the store refused the cart request (' + a.status + ').'); fs.writeFileSync(OUT + '/live.txt', log.join('\n')); await br.close(); process.exit(2); }
  await pg.waitForTimeout(1500); await pg.evaluate(() => document.dispatchEvent(new CustomEvent('cart:refresh'))); await pg.waitForTimeout(3000); r = await read(pg); c = await cart(pg); say('D ' + JSON.stringify({ ...r, text: undefined })); say('refill cart: ' + JSON.stringify(c));
  ok(c.total === 15900, 'refill cart is $159 today'); ok(!r.moreH && !r.slot, 'refill cart: no add a scent, no slot'); ok(r.lines.filter((x) => /Refills every 30 days, \$29\.95/.test(x) && /Qty 1/.test(x)).length === 2, 'two locked refill scents: ' + r.lines[1]);
  ok(r.rows.some((x) => /Then \$59\.90 every 30 days for your refills/.test(x)), 'refill line: ' + r.rows.join(' || ')); await pg.screenshot({ path: OUT + '/5-refills.png' });
  await tap(pg, '.mcc-btn'); r = await read(pg); ok(r.slot === 'Pick your free scent' && /refill plan, every 30 days/.test(r.slotP || ''), 'third diffuser: slot on the plan: ' + r.slotP);
  await tap(pg, '.mcc-chips button:nth-child(3)'); c = await cart(pg); r = await read(pg); ok(c.items.filter((i) => i.plan === P30).length === 3 && c.total === 23900 && !r.slot, 'slot scent went on the plan, $239 today: ' + JSON.stringify(c.items.map((i) => [i.v, i.plan, i.line])));
  await tap(pg, '.mcc-line--kit .mcc-qty button:first-child'); c = await cart(pg); ok(c.items.filter((i) => i.plan === P30).length === 2 && c.total === 15900, 'one diffuser less took its refill scent: ' + JSON.stringify(c.items.map((i) => [i.v, i.q])));
  await tap(pg, '.mcc-line--kit .mcc-rm'); c = await cart(pg); r = await read(pg); ok(c.n === 0 && r.empty === 'Your cart is empty.', 'kit removed: refill scents left with it, empty cart shows');
  await pg.screenshot({ path: OUT + '/6-empty.png' });
  // ---- checkout hand-off ----
  await tap(pg, '.mcc-up .mcc-add'); a = await api(pg, '/cart/add.js', { items: [{ id: K[0], quantity: 1 }] }); await pg.evaluate(() => document.dispatchEvent(new CustomEvent('cart:refresh'))); await pg.waitForTimeout(2500);
  t0 = Date.now(); await Promise.all([pg.waitForURL(/checkouts|checkout/, { timeout: 45000 }).catch(() => {}), pg.locator('#cart-drawer .mcc-go').click()]); await pg.waitForTimeout(5000);
  say('checkout url: ' + pg.url().replace(/\?.*/, '').replace(/[0-9a-f]{20,}/i, '<token>')); ok(/checkout/.test(pg.url()), 'the Checkout button lands on the checkout');
  const co = await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 2000)); ok(/Maison Croyez Diffuser Kit/i.test(co) && /89\.00/.test(co), 'checkout shows the kit and $89.00: ' + (/(Subtotal.{0,80})/.exec(co) || [co.slice(0, 160)])[0]);
  say('tracking on the way to checkout: ' + pixels(pg, t0)); await pg.screenshot({ path: OUT + '/7-checkout.png' });
  await pg.goto(SITE + '/cart', { waitUntil: 'domcontentloaded', timeout: 60000 }); await pg.waitForTimeout(1500); a = await api(pg, '/cart/clear.js'); say('cart cleared: ' + a.status); ok(!pg.errs.length, 'no drawer script errors: ' + pg.errs.join(' | ')); await pg.context().close();
  // ---- desktop: cart icon and a product page ----
  pg = await ctx(1440, 900); await pg.goto(SITE + '/products/golden-blossom-harmony-for-love-100ml', { waitUntil: 'domcontentloaded', timeout: 60000 }); await pg.waitForFunction(() => window.customElements && customElements.get('cart-drawer'), null, { timeout: 30000 }); await pg.waitForTimeout(2500);
  t0 = Date.now(); const btn = pg.locator('form[action*="/cart/add"] button[type="submit"]:visible').first(); if (await btn.count()) { await btn.click(); await pg.waitForTimeout(4500); r = await read(pg); c = await cart(pg); say('product page add: ' + JSON.stringify(c)); ok(r.open && r.lines.length >= 1, 'a product page add to cart opens the new drawer: open ' + r.open + ', lines ' + r.lines.length); ok(r.rect[2] === 480 && r.rect[3] === r.vh && r.rect[0] + 480 === r.vw, 'desktop: full-height 480 px panel on the right ' + r.rect); say('tracking after the product page add: ' + pixels(pg, t0)); await pg.screenshot({ path: OUT + '/8-desktop-product.png' }); await pg.locator('#cart-drawer .mcc-x').click(); await pg.waitForTimeout(800); r = await read(pg); ok(!r.open, 'the X closes it'); } else say('  (no add to cart button found on the product page)');
  const icon = pg.locator('header a[href$="/cart"]:visible, .header a[href$="/cart"]:visible').first(); if (await icon.count()) { await icon.click(); await pg.waitForTimeout(1500); r = await read(pg); ok(r.open && !/\/cart$/.test(pg.url()), 'the header cart icon opens the drawer'); } else say('  (no header cart icon found)');
  a = await api(pg, '/cart/clear.js'); say('cart cleared: ' + a.status); ok(!pg.errs.length, 'no drawer script errors on desktop: ' + pg.errs.join(' | ')); await pg.context().close(); await br.close();
  say(fail ? fail + ' CHECK(S) FAILED' : 'ALL LIVE CHECKS PASSED'); fs.writeFileSync(OUT + '/live.txt', log.join('\n'));
})().catch((e) => { console.error('RUN ERROR', e); process.exit(1); });
