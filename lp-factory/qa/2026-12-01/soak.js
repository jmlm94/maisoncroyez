// Bath soak page QA: the page's own buttons, a real cart, the drawer, then the checkout. One scenario per run of S().
const L = require('./lib.js'); const OUT = __dirname + '/out/'; L.fs.mkdirSync(OUT, { recursive: true });
const SC = [ // name, bags, picks, plan, expected total in cents, expected price per bag
  ['soak 1 bag, one-time', 1, { unwind: 1 }, 'once', 1900], ['soak 3 bags, one-time (1+1+1)', 3, { unwind: 1, 'be-here': 1, 'drift-off': 1 }, 'once', 3900], ['soak 6 bags, one-time (3+2+1)', 6, { unwind: 3, 'be-here': 2, 'drift-off': 1 }, 'once', 6900],
  ['soak 1 bag, subscription', 1, { 'drift-off': 1 }, 'sub', 1615], ['soak 3 bags, subscription (3 of one scent)', 3, { 'be-here': 3 }, 'sub', 3315], ['soak 6 bags, subscription (2+2+2)', 6, { unwind: 2, 'be-here': 2, 'drift-off': 2 }, 'sub', 5865]];
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null; const res = [];
(async () => { const { br, ctx, pg } = await L.start(); let fail = 0; const ok = (c, m) => { console.log((c ? '  ok    ' : '  FAIL  ') + m); if (!c) fail++; return c; };
  for (let i = 0; i < SC.length; i++) { if (only && !only.includes(i)) continue; const [name, bags, picks, plan, want] = SC[i]; console.log('\n== ' + name);
    await L.open(pg, '/pages/bath-soak', '#mcr #cta'); console.log('  cart cleared:', await L.clear(pg)); await pg.waitForTimeout(1200);
    await L.tap(pg, `#mcr #bags .cardb[data-n="${bags}"]`); for (const k in picks) for (let n = 0; n < picks[k]; n++) { await L.tap(pg, `#mcr #scents .row[data-k="${k}"] .inc`); }
    await L.tap(pg, `#mcr #plans .plan[data-p="${plan}"]`); await pg.waitForTimeout(300);
    const page = await pg.evaluate(() => { const t = (s) => { const e = document.querySelector('#mcr ' + s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; }; return { cta: t('#cta'), amt: t('#cta-amt'), count: t('#count'), disabled: document.querySelector('#mcr #cta').disabled, extraInc: [...document.querySelectorAll('#mcr #scents .inc')].filter((b) => !b.disabled).length }; });
    ok(!page.disabled && page.amt === L.money(want), 'page button: "' + page.cta + '" (the page lets no more bags be added: ' + (page.extraInc === 0) + ')');
    await L.tap(pg, '#mcr #cta'); const c = await L.waitCart(pg, (c) => c.count === bags); await pg.waitForTimeout(2500);
    ok(c.count === bags && c.total === want, 'cart: ' + c.count + ' bags, total ' + L.money(c.total || 0) + ' (wanted ' + L.money(want) + '), before discounts ' + L.money(c.original || 0));
    for (const it of c.items || []) console.log('          ' + it.q + ' x ' + it.variant + ' = ' + L.money(it.line) + (it.plan ? ' | plan: ' + it.plan : ' | one-time') + (it.disc.length ? ' | ' + it.disc.join('; ') : ' | no discount line'));
    const wantLines = Object.keys(picks).length; ok((c.items || []).length === wantLines && c.items.every((it) => (plan === 'sub') === !!it.plan && (!it.plan || it.planId === 8146026605)), 'one line per scent (' + wantLines + '), ' + (plan === 'sub' ? 'each on the 30-day plan' : 'none on a plan'));
    const d = await L.drawer(pg); ok(d.present && d.isNew && d.open && d.full, 'drawer opened by itself, full screen: ' + d.title);
    ok(d.lines.length === wantLines && d.lines.every((l) => /Magnesium Bath Soak/.test(l.name) && l.img), 'drawer lines: ' + d.lines.map((l) => l.sub.join(', ') + ' x' + l.qty + ' ' + l.price + (l.was ? ' (was ' + l.was + ')' : '')).join(' | '));
    ok(new RegExp('\\' + L.money(want) + '$').test(d.go || ''), 'drawer button: ' + d.go + ' | ' + d.rows.join(' | '));
    ok(!d.offer && !d.band && !d.slot, 'no offer, no band, no free-scent slot in a bath soak cart (offer: ' + d.offer + ', band: ' + d.band + ', slot: ' + d.slot + ', "add a scent" rows: ' + d.more + ')');
    console.log('          subscription notice: ' + d.consent + ' | fast pay shown: ' + d.fast + ' | Shop Pay line shown: ' + d.terms + ' | review: ' + d.quote + ' | ' + d.trust.join(', ') + ' | sideways overflow ' + d.overflow);
    if (plan === 'sub') ok(d.consent !== 'SHOWN', 'the "One or more of the items..." notice is not shown in the drawer');
    await pg.screenshot({ path: OUT + 'soak-' + i + '-drawer.png' });
    const co = await L.checkout(pg, ctx); console.log('  checkout: ' + JSON.stringify({ status: co.status, host: co.host, path: co.path, error: co.error, chain: co.chain })); if (co.text) { L.fs.writeFileSync(OUT + 'soak-' + i + '-checkout.txt', co.text); const m = co.text.match(/Total[^$]{0,40}\$[0-9.,]+/g); console.log('  checkout text: ' + (m ? m.join(' | ') : co.text.slice(0, 260))); }
    res.push({ name, want, total: c.total, items: c.items, drawer: d, checkout: { status: co.status, host: co.host, path: co.path, error: co.error } }); await pg.waitForTimeout(2500); }
  console.log('\nrefused cart or checkout requests: ' + (pg.bad.length ? pg.bad.join(' | ') : 'none') + ' | script errors: ' + (pg.errs.length ? pg.errs.join(' | ') : 'none')); console.log(fail ? fail + ' FAILED' : 'ALL OK');
  L.fs.writeFileSync(OUT + 'soak' + (only ? '-' + only.join('') : '') + '.json', JSON.stringify(res, null, 1)); await L.clear(pg); await br.close(); })().catch((e) => { console.error('RUN ERROR', e.message.slice(0, 400)); process.exit(1); });
