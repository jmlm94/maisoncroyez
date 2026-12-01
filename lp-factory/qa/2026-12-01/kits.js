// Kits page QA: the page's own buttons, a real cart, the drawer. ONLY=0,1,... picks scenarios. Few requests on purpose.
const L = require('./lib.js'); const OUT = __dirname + '/out/'; L.fs.mkdirSync(OUT, { recursive: true });
const KIT = { 1: 68206141505645, 2: 68206141538413, 3: 68206141571181 }; const PLAN = { 30: 7883817069, 60: 7883849837, 90: 7883882605 };
const SC = [ // name, diffusers, scent taps or 'best', frequency, expected total (cents), then drawer steps
  ['kits 1 diffuser + Golden Blossom, refills every 30 days', 1, ['golden'], 30, 8900, []],
  ['kits 2 diffusers + Golden + Honey, no refills; then in the drawer: one more diffuser, pick the free scent, one less', 2, ['golden', 'honey'], 0, 13900, ['plus', 'chip', 'minus']],
  ['kits 3 diffusers + best sellers, refills every 60 days', 3, 'best', 60, 18900, []],
  ['kits 2 diffusers + 2 x Crisp Citrus, refills every 90 days; then remove the kit in the drawer', 2, ['crisp', 'crisp'], 90, 13900, ['removekit']]];
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null; const res = [];
const say = (c) => (c.items || []).map((it) => '          ' + it.q + ' x ' + it.title + (it.variant ? ' / ' + it.variant : '') + ' = ' + L.money(it.line) + ' (before ' + L.money(it.orig) + ')' + (it.plan ? ' | plan: ' + it.plan : ' | one-time') + (it.disc.length ? ' | ' + it.disc.join('; ') : '')).join('\n');
const dsay = (d) => '          drawer: ' + d.lines.map((l) => l.name + ' [' + l.sub.join(' / ') + '] x' + l.qty + ' ' + l.price + (l.was ? ' (was ' + l.was + ')' : '')).join(' | ') + '\n          ' + d.rows.join(' | ') + ' | button: ' + d.go + '\n          offer: ' + d.offer + ' | band: ' + d.band + ' | slot: ' + d.slot + (d.slotDrop ? ' (' + d.slotDrop + ')' : '') + ' | chips: ' + d.chips + ' | "' + d.moreH + '" rows: ' + d.more + ' | notice: ' + d.consent + ' | review: ' + d.quote + ' | ' + d.trust.join(', ') + ' | overflow ' + d.overflow;
(async () => { const { br, ctx, pg } = await L.start(); let fail = 0; const ok = (c, m) => { console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fail++; return c; };
  for (let i = 0; i < SC.length; i++) { if (only && !only.includes(i)) continue; const [name, n, picks, f, want, steps] = SC[i]; console.log('\n== ' + name);
    await L.open(pg, '/pages/diffuser-kits-2', '#mcr #cta'); console.log('  cart cleared:', await L.clear(pg)); await pg.waitForTimeout(1500);
    await L.tap(pg, `#mcr #diffs .cardb[data-n="${n}"]`); if (picks === 'best') await L.tap(pg, '#mcr #each1'); else for (const k of picks) await L.tap(pg, `#mcr #scents .row[data-k="${k}"] .inc`);
    await L.tap(pg, `#mcr #freqs .qtyb[data-f="${f}"]`); await pg.waitForTimeout(300); const cta = await pg.evaluate(() => document.querySelector('#mcr #cta').textContent.replace(/\s+/g, ' ').trim());
    ok(new RegExp('\\$' + (want / 100)).test(cta), 'page button: "' + cta + '"'); await L.tap(pg, '#mcr #cta');
    let c = await L.waitCart(pg, (c) => c.count === 1 + n); await pg.waitForTimeout(3000); c = await L.cart(pg);
    ok(c.total === want, 'cart total ' + L.money(c.total || 0) + ' (wanted ' + L.money(want) + '), before discounts ' + L.money(c.original || 0)); console.log(say(c));
    const kit = (c.items || []).filter((it) => it.vid === KIT[n]), sc = (c.items || []).filter((it) => !Object.values(KIT).includes(it.vid)); const units = sc.reduce((a, it) => a + it.q, 0);
    ok(kit.length === 1 && kit[0].q === 1 && units === n && sc.every((it) => it.line === 0), 'the ' + n + '-diffuser kit once, ' + units + ' scent bottles, each scent $0.00 today');
    ok(sc.every((it) => (f ? it.planId === PLAN[f] : !it.plan)), f ? 'each scent on the refill plan picked (every ' + f + ' days)' : 'no refill plan on any scent');
    let d = await L.drawer(pg); ok(d.present && d.isNew && d.open && d.full, 'drawer opened by itself, full screen: ' + d.title); console.log(dsay(d));
    ok(!d.offer && !d.band, 'no "one more diffuser" offer and no band at the top of the drawer'); ok(!d.slot, 'no free scent left to pick'); ok(/Diffuser Kit/.test((d.lines[0] || {}).name || ''), 'the kit is the first line');
    ok(new RegExp('\\' + L.money(want) + '$').test(d.go || ''), 'drawer button matches the cart: ' + d.go); if (f) ok(d.consent !== 'SHOWN', 'the "One or more of the items..." notice is not shown'); await pg.screenshot({ path: OUT + 'kits-' + i + '-drawer.png' });
    for (const st of steps) { await pg.waitForTimeout(2500);
      if (st === 'plus') { await L.tap(pg, '#cart-drawer .mcc-line--kit .mcc-qty button:last-child'); await pg.waitForTimeout(5000); c = await L.cart(pg); d = await L.drawer(pg); console.log('  -- one more diffuser from the kit line: cart ' + L.money(c.total || 0)); console.log(say(c)); console.log(dsay(d));
        ok((c.items || []).some((it) => it.vid === KIT[n + 1]) && !(c.items || []).some((it) => it.vid === KIT[n]), 'the cart now holds the ' + (n + 1) + '-diffuser kit and not the smaller one'); ok(/free scent/i.test(d.slot || '') && d.chips === 7, 'the drawer asks for the free scent: ' + d.slot + ' | ' + d.slotDrop); await pg.screenshot({ path: OUT + 'kits-' + i + '-slot.png' }); }
      if (st === 'chip') { await L.tap(pg, '#cart-drawer .mcc-chips button:nth-child(3)'); await pg.waitForTimeout(5000); c = await L.cart(pg); d = await L.drawer(pg); console.log('  -- free scent picked: cart ' + L.money(c.total || 0)); console.log(say(c)); console.log(dsay(d));
        ok(c.total === 18900 && !d.slot, '3 diffusers with 3 scents: total ' + L.money(c.total || 0) + ' (wanted $189.00), nothing left to pick'); await pg.screenshot({ path: OUT + 'kits-' + i + '-picked.png' }); }
      if (st === 'minus') { await L.tap(pg, '#cart-drawer .mcc-line--kit .mcc-qty button:first-child'); await pg.waitForTimeout(5000); c = await L.cart(pg); d = await L.drawer(pg); console.log('  -- one diffuser less: cart ' + L.money(c.total || 0)); console.log(say(c)); console.log(dsay(d)); }
      if (st === 'removekit') { await L.tap(pg, '#cart-drawer .mcc-line--kit .mcc-rm'); await pg.waitForTimeout(5000); c = await L.cart(pg); d = await L.drawer(pg); console.log('  -- kit removed: cart ' + L.money(c.total || 0) + ', ' + (c.count || 0) + ' items'); console.log(say(c)); if (d.lines) console.log(dsay(d)); ok(!(c.items || []).some((it) => Object.values(KIT).includes(it.vid)), 'the kit is gone'); ok(!d.band && !d.offer, 'no "add a kit" band'); } }
    res.push({ name, want, cart: c, drawer: d }); await pg.waitForTimeout(3000); }
  console.log('\nrefused cart requests: ' + (pg.bad.length ? pg.bad.join(' | ') : 'none') + ' | script errors: ' + (pg.errs.length ? pg.errs.join(' | ') : 'none')); console.log(fail ? fail + ' FAILED' : 'ALL OK');
  L.fs.writeFileSync(OUT + 'kits' + (only ? '-' + only.join('') : '') + '.json', JSON.stringify(res, null, 1)); await L.clear(pg).catch(() => {}); await br.close(); })().catch((e) => { console.error('RUN ERROR', e.message.slice(0, 400)); process.exit(1); });
