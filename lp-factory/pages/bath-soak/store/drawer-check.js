// The live bath soak page with the live cart drawer: pick three scents, tap the button, read the drawer. The cart is cleared after.
const { chromium } = require('playwright'); const OUT = process.env.OUT || __dirname + '/shots';
(async () => { const br = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {}); const pg = await br.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); const ev = [];
  pg.on('request', (q) => { const u = q.url(); if (/monorail|\/api\/collect|web-pixel/.test(u) && q.postData() && /product_added_to_cart/.test(q.postData())) ev.push('product_added_to_cart'); });
  await pg.goto('https://maisoncroyez.com/pages/bath-soak', { waitUntil: 'domcontentloaded', timeout: 60000 }); await pg.waitForSelector('#mcr #cta', { timeout: 30000 }); await pg.waitForTimeout(2500);
  for (const k of ['unwind', 'be-here', 'drift-off']) await pg.click(`#mcr #scents .row[data-k="${k}"] .inc`);
  const [resp] = await Promise.all([pg.waitForResponse((x) => /\/cart\/add\.js/.test(x.url()), { timeout: 20000 }).catch(() => null), pg.click('#mcr #cta')]); console.log('add to cart:', resp ? resp.status() : 'no request');
  await pg.waitForTimeout(4500);
  const r = await pg.evaluate(() => { const d = document.getElementById('cart-drawer'); const q = (s) => [...d.querySelectorAll(s)].map((e) => e.innerText.replace(/\s+/g, ' ').trim()); const x = d.getBoundingClientRect();
    return { url: location.pathname, open: d.hasAttribute('open'), rect: [x.left, x.top, x.width, x.height].map(Math.round), lines: q('.mcc-line'), top: q('.mcc-offer, .mcc-band, .mcc-slot'), more: q('.mcc-more .mcc-h'), rows: q('.mcc-rows > *'), go: q('.mcc-go')[0], thumb: [...d.querySelectorAll('.mcc-thumb img')].map((i) => i.complete && i.naturalWidth > 0), terms: !!d.querySelector('.mcc-terms shopify-payment-terms'), fast: !!d.querySelector('.mcc-fast *') }; });
  console.log(JSON.stringify(r)); console.log('tracking:', [...new Set(ev)].join(', ') || 'none seen'); await pg.screenshot({ path: OUT + '/live-phone-drawer.png' });
  console.log('cart cleared:', await pg.evaluate(async () => (await fetch('/cart/clear.js', { method: 'POST' })).status).catch((e) => e.message)); await br.close(); })().catch((e) => { console.error('RUN ERROR', e.message.slice(0, 300)); process.exit(1); });
