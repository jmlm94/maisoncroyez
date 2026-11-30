// The new drawer inside the real store page (live theme script and CSS), with the cart endpoints answered by the simulator.
const { chromium } = require('playwright'); const fs = require('fs'); const M = require('./render.js'); // needs: npm i liquidjs
const OUT = (process.env.OUT || __dirname) + '/shots'; fs.mkdirSync(OUT, { recursive: true });
const K = M.KIT.variants.map((v) => v.id); const V = Object.fromEntries(M.SCENTS.map((s) => [s.key, s.product.variants[0].id])); const P30 = 7883817069;
(async () => {
  const br = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } }); let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('  FAIL', m); } else console.log('  ok  ', m.slice(0, 110)); };
  async function open(w, h, lines, path) {
    const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700 }); const pg = await ctx.newPage(); pg.state = lines; pg.errs = []; pg.posts = [];
    pg.on('pageerror', (e) => { if (/mcc|MCCart|cart-drawer/i.test(e.stack || '') || !/Failed to fetch|Load failed|web-pixel|importScripts/.test(e.message)) pg.errs.push(e.message + ' @ ' + String(e.stack).split('\n').slice(0, 3).join(' < ')); else pg.noise = (pg.noise || 0) + 1; });
    let sid = null;
    const json = (route, withSections) => { const c = M.cartOf(pg.state); if (withSections && sid) c.sections = { [sid]: '<div id="shopify-section-' + sid + '" class="shopify-section">' + M.render(pg.state) + '</div>' }; return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(c) }); };
    await pg.route(/\/cart\/(add|change|update)(\.js)?(\?|$)/, (route) => { const b = JSON.parse(route.request().postData() || '{}'); pg.posts.push([new URL(route.request().url()).pathname, b]); M.apply(pg.state, route.request().url(), b); return json(route, true); });
    await pg.route(/\/cart\.js/, (route) => json(route, false));
    await pg.route(/section_id=[^&]*cart-drawer/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<div id="shopify-section-' + sid + '" class="shopify-section">' + M.render(pg.state) + '</div>' }));
    await pg.goto('https://maisoncroyez.com' + (path || '/cart'), { waitUntil: 'domcontentloaded', timeout: 60000 });
    await pg.waitForFunction(() => window.customElements && customElements.get('cart-drawer'), null, { timeout: 30000 });
    sid = await pg.evaluate(() => document.getElementById('cart-drawer').closest('.shopify-section').id.replace('shopify-section-', ''));
    const html = M.render(pg.state); const script = html.split('<script>')[1].split('</script>')[0];
    await pg.evaluate((h) => { document.getElementById('cart-drawer').closest('.shopify-section').innerHTML = h; }, html);
    await pg.addScriptTag({ content: script }); await pg.waitForTimeout(900); return pg;
  }
  const read = (pg) => pg.evaluate(() => { const d = document.getElementById('cart-drawer'); const q = (s) => [...d.querySelectorAll(s)].map((e) => e.innerText.replace(/\s+/g, ' ').trim()); const R = (e) => e.getBoundingClientRect(); const r = R(d), ft = d.querySelector('.mcc-foot');
    return { open: d.hasAttribute('open') || d.open === true, rect: [r.left, r.top, r.width, r.height].map(Math.round), vw: innerWidth, vh: innerHeight, title: q('.mcc-title')[0], offer: q('.mcc-offer')[0] || q('.mcc-band')[0] || null, offerBtn: q('.mcc-btn')[0] || null,
      lines: q('.mcc-line'), slot: q('.mcc-slot .mcc-h')[0] || null, slotP: q('.mcc-slot-p')[0] || null, drop: q('.mcc-slot-drop')[0] || null, chips: q('.mcc-chips button').length, chipPlan: d.querySelector('.mcc-chips button') ? d.querySelector('.mcc-chips button').getAttribute('data-plan') : null,
      moreH: q('.mcc-more .mcc-h')[0] || null, more: q('.mcc-up b'), moreSub: q('.mcc-up span'), addBg: d.querySelector('.mcc-up .mcc-add') ? getComputedStyle(d.querySelector('.mcc-up .mcc-add')).backgroundColor + ' / ' + getComputedStyle(d.querySelector('.mcc-up .mcc-add')).color : null,
      rows: q('.mcc-rows > *'), go: q('.mcc-go')[0] || null, empty: q('.mcc-empty-t')[0] || null, footGap: ft ? Math.round(r.bottom - R(ft).bottom) : null, footH: ft ? Math.round(R(ft).height) : null, fast: !!d.querySelector('.mcc-fast [data-stub]'), terms: !!d.querySelector('.mcc-terms [data-stub]'),
      small: [...d.querySelectorAll('button')].filter((e) => R(e).height && R(e).height < 40).map((e) => (e.className || e.getAttribute('data-mcc')) + ' ' + Math.round(R(e).height)), over: document.documentElement.scrollWidth - innerWidth, text: d.innerText }; });
  const settle = (pg) => pg.waitForFunction(() => !document.getElementById('cart-drawer').classList.contains('mcc-busy'), null, { timeout: 10000 }).then(() => pg.waitForTimeout(350));
  const tap = async (pg, sel) => { await pg.locator('#cart-drawer ' + sel).first().click(); await settle(pg); };

  // A. kit of one + one scent, on the cart page: the drawer opens by itself, full size
  let pg = await open(390, 844, [{ id: K[0], q: 1 }, { id: V.golden, q: 1 }]); let r = await read(pg); console.log('A', JSON.stringify({ ...r, text: undefined }));
  ok(r.open, 'cart page opens the drawer by itself'); ok(r.rect[0] === 0 && r.rect[1] === 0 && r.rect[2] === r.vw && r.rect[3] === r.vh, 'phone: drawer fills the screen ' + r.rect + ' of ' + r.vw + 'x' + r.vh);
  ok(r.footGap === 0, 'pay bar sits at the bottom edge, gap ' + r.footGap + ' height ' + r.footH);
  ok(/Add Diffuser \/ \$70/.test(r.offerBtn || ''), 'offer button: ' + r.offerBtn); ok(/\$70 instead of \$89/.test(r.offer || ''), 'offer text');
  ok(/^Maison Croyez Diffuser Kits Includes 1 Free Scent on your order\. \$89\.00/.test(r.lines[0]), 'kit line (the Shopify product title): ' + r.lines[0]);
  ok(/^Golden Blossom Harmony 100ml, free with your kit\. FREE \$39\.95/.test(r.lines[1]), 'scent line: ' + r.lines[1]);
  ok(r.moreH === 'Add a scent:' && r.more.length === 7 && r.moreSub.every((x) => /^Smells like/.test(x)), 'add a scent: 7 scents with smells like: ' + r.more.length);
  ok(/rgb\(22, 18, 16\) \/ rgb\(255, 255, 255\)/.test(r.addBg), 'add buttons black with white text: ' + r.addBg);
  ok(r.go === 'Checkout | $89.00' && r.rows.some((x) => /You save \$39\.95/.test(x)) && r.rows.some((x) => /\$128\.95 ?\$89\.00/.test(x)), 'totals: ' + r.rows.join(' || ') + ' ' + r.go);
  ok(r.fast && r.terms, 'fast pay and Shop Pay banner places are in the pay bar'); ok(r.over <= 0, 'no sideways scroll'); ok(!r.small.length, 'tap targets: ' + r.small);
  await pg.screenshot({ path: OUT + '/A-phone-kit1.png' });
  await pg.evaluate(() => { const b = document.querySelector('#cart-drawer .mcc-body'); (b.closest('[part]') || b.parentNode).scrollTop = 99999; document.getElementById('cart-drawer').shadowRoot.querySelectorAll('*').forEach((e) => { e.scrollTop = 99999; }); }); await pg.waitForTimeout(300); await pg.screenshot({ path: OUT + '/A-phone-kit1-scrolled.png' });
  const r2 = await read(pg); ok(r2.footGap === 0, 'pay bar still at the bottom after scrolling');
  // B. the offer: kit of two, a free slot opens, one tap fills it
  await tap(pg, '.mcc-btn'); r = await read(pg); ok(pg.posts[0][0] === '/cart/add.js' && pg.posts[0][1].items[0].id === K[1] && pg.posts[1][0] === '/cart/change.js' && pg.posts[1][1].id === K[0] + ':once' && pg.posts[1][1].quantity === 0, 'offer adds the bigger kit with cart/add.js, then removes the smaller: ' + JSON.stringify(pg.posts.slice(0, 2)).slice(0, 200));
  ok(r.slot === 'Pick your free scent' && r.chips === 7 && r.go === 'Checkout | $198.95' && /Includes 2 Free Scents on your order\./.test(r.lines.join(' ')) && !r.offerBtn && r.drop === 'Once picked, your scents are free and your total drops to $159.00.', 'two diffusers: the slot takes the top, the note says the total drops: ' + r.go + ' / ' + r.drop);
  ok(await pg.evaluate(() => { const d = document.getElementById('cart-drawer'); return d.querySelector('.mcc-slot').getBoundingClientRect().top < d.querySelector('.mcc-lines').getBoundingClientRect().top; }), 'the slot sits above the lines');
  await pg.screenshot({ path: OUT + '/B-phone-kit2-slot.png' });
  await tap(pg, '.mcc-chips button:nth-child(2)'); r = await read(pg); ok(!r.slot && r.lines.length === 3 && r.go === 'Checkout | $159.00' && r.rows.some((x) => /You save \$98\.90/.test(x)) && r.moreH === 'Add a scent:' && /One more room\?/.test(r.offer) && /Add Diffuser \/ \$80/.test(r.offerBtn), 'slot filled: ' + r.lines.length + ' lines, ' + r.rows.join(' || ') + ', next offer ' + r.offerBtn);
  await tap(pg, '.mcc-up:nth-of-type(3) .mcc-add'); r = await read(pg); ok(r.go === 'Checkout | $198.95' && r.lines.length === 4, 'a third scent is paid: ' + r.go);
  // C. minus on the kit, plus on a scent, remove
  await tap(pg, '.mcc-line--kit .mcc-qty button:first-child'); r = await read(pg); ok(r.go === 'Checkout | $168.90' && /Includes 1 Free Scent/.test(r.lines[0]), 'back to one diffuser: ' + r.go);
  await tap(pg, '.mcc-line:not(.mcc-line--kit) .mcc-qty button:last-child'); r = await read(pg); ok(r.go === 'Checkout | $208.85', 'scent plus: ' + r.go);
  await tap(pg, '.mcc-line:not(.mcc-line--kit) .mcc-rm'); r = await read(pg); ok(r.lines.length === 3, 'scent removed: ' + r.lines.length);
  await tap(pg, '.mcc-line--kit .mcc-rm'); r = await read(pg); ok(r.lines.length === 2 && /Add a diffuser kit/.test(r.offer || '') && /Add a kit, \$89/.test(r.offer), 'kit removed, scents stay, kit band shows: ' + r.offer);
  await pg.screenshot({ path: OUT + '/C-phone-scents-only.png' });
  await tap(pg, '.mcc-band .mcc-add'); r = await read(pg); ok(r.lines.length === 3 && /Add Diffuser \/ \$70/.test(r.offerBtn || ''), 'kit added from the band');
  ok(!pg.errs.length, 'no script errors: ' + pg.errs.join(' | ')); ok(!r.text.includes('·') && !/\{\{|undefined|NaN/.test(r.text), 'no middle dot or leftovers'); await pg.context().close();

  // D. refills picked on the kits page: two diffusers, two scents on a 30 day plan
  pg = await open(390, 844, [{ id: K[1], q: 1 }, { id: V.golden, q: 1, plan: P30 }, { id: V.midnight, q: 1, plan: P30 }]); r = await read(pg); console.log('D', JSON.stringify({ ...r, text: undefined }));
  ok(!r.moreH && !r.slot, 'refill cart: no add a scent, no slot'); ok(r.lines.filter((x) => /Refills every 30 days, \$29\.95/.test(x) && /Qty 1/.test(x)).length === 2, 'two locked refill scents: ' + r.lines[1]);
  ok(r.rows.some((x) => /Then \$59\.90 every 30 days for your refills\. Cancel any time\./.test(x)) && r.rows.some((x) => /You save \$98\.90/.test(x)) && r.lines.filter((x) => /FREE \$39\.95/.test(x)).length === 2 && r.go === 'Checkout | $159.00', 'refill line in the pay bar: ' + r.rows.join(' || '));
  await pg.screenshot({ path: OUT + '/D-phone-refills.png' });
  await tap(pg, '.mcc-btn'); r = await read(pg); ok(r.slot === 'Pick your free scent' && String(r.chipPlan) === String(P30) && /It comes on your refill plan, every 30 days\./.test(r.slotP) && !r.drop, 'third diffuser: slot on the same plan: ' + r.slotP + ' plan ' + r.chipPlan);
  await tap(pg, '.mcc-chips button:nth-child(3)'); r = await read(pg); const last = pg.posts[pg.posts.length - 1]; ok(last[0] === '/cart/add.js' && last[1].items[0].selling_plan === P30 && r.lines.length === 4 && !r.slot && r.rows.some((x) => /Then \$89\.85/.test(x)), 'slot scent goes on the plan: ' + JSON.stringify(last[1].items) + ' ' + r.rows.join(' || '));
  ok(/Three rooms covered\. You save \$28 on the diffusers and get 3 free scents\./.test(r.offer || ''), 'largest kit band: ' + r.offer);
  await tap(pg, '.mcc-line--kit .mcc-qty button:first-child'); r = await read(pg); ok(r.lines.length === 3 && r.go === 'Checkout | $159.00' && r.rows.some((x) => /Then \$59\.90/.test(x)), 'one diffuser less takes its refill scent: ' + r.lines.length + ' ' + JSON.stringify(pg.posts[pg.posts.length - 1][1].updates));
  await tap(pg, '.mcc-line--kit .mcc-rm'); r = await read(pg); ok(r.empty === 'Your cart is empty.' && !r.lines.length, 'kit removed: refill scents go with it: ' + r.empty);
  await pg.screenshot({ path: OUT + '/D-phone-empty.png' });
  await tap(pg, '.mcc-up .mcc-add'); r = await read(pg); ok(r.lines.length === 1 && r.go === 'Checkout | $39.95', 'best seller added from the empty cart: ' + r.go);
  ok(!pg.errs.length, 'no script errors: ' + pg.errs.join(' | ')); await pg.context().close();

  // E. desktop: a full-height panel on the right; and a page that is not the cart opens it with MCCart.open()
  pg = await open(1440, 900, [{ id: K[0], q: 1 }, { id: V.golden, q: 1 }], '/'); r = await read(pg); ok(!r.open, 'not opened by itself on other pages');
  const opened = await pg.evaluate(() => window.MCCart.open()); await pg.waitForTimeout(1200); r = await read(pg);
  ok(opened === true && r.open && r.rect[2] === 480 && r.rect[1] === 0 && r.rect[3] === r.vh && r.rect[0] + r.rect[2] === r.vw, 'desktop: MCCart.open() opens a full-height 480 px panel ' + r.rect); ok(r.footGap === 0 && r.over <= 0, 'desktop pay bar at the bottom');
  await pg.screenshot({ path: OUT + '/E-desktop.png' });
  await pg.locator('#cart-drawer .mcc-x').click(); await pg.waitForTimeout(700); r = await read(pg); ok(!r.open, 'the X closes it'); ok(!pg.errs.length, 'no script errors: ' + pg.errs.join(' | '));
  await pg.context().close(); await br.close(); console.log(fail ? fail + ' CHECK(S) FAILED' : 'ALL CHECKS PASSED');
})().catch((e) => { console.error('RUN ERROR', e); process.exit(1); });
