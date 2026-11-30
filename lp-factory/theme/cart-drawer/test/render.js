// Renders the cart drawer section with LiquidJS and a small cart simulator that follows the store's rules:
// kit variants $89 / $159 / $239, scents $39.95 (compare-at $49.95), one free one-time scent per diffuser once all are picked, refill plan = $0 today then $29.95.
const { Liquid } = require('liquidjs'); const fs = require('fs');
const DIR = __dirname + '/../';
const IMG = 'https://maisoncroyez.com/cdn/shop/files/mc-home-door-kits.webp', IMG2 = 'https://maisoncroyez.com/cdn/shop/files/mc-home-door-scents.webp';
const money = (c) => '$' + (c / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const engine = new Liquid({ root: DIR, extname: '.liquid', strictFilters: true });
const kw = (args) => Object.fromEntries(args.filter(Array.isArray));
engine.registerFilter('money', money);
engine.registerFilter('money_without_trailing_zeros', (c) => money(c).replace(/\.00$/, ''));
engine.registerFilter('image_url', (v) => (typeof v === 'string' ? v : (v && v.src) || IMG));
engine.registerFilter('image_tag', (v, ...a) => { const k = kw(a); return `<img src="${v}" alt="${k.alt || ''}"${k.width ? ` width="${k.width}"` : ''}${k.height ? ` height="${k.height}"` : ''} loading="lazy">`; });
engine.registerFilter('t', () => 'Close');
engine.registerFilter('payment_terms', () => '<span data-stub="shop-pay">Shop Pay banner (drawn by Shopify on the store)</span>');
const block = (name, open, close) => engine.registerTag(name, {
  parse(tagToken, remain) { this.tpls = []; const st = this.liquid.parser.parseStream(remain).on('tag:end' + name, () => st.stop()).on('template', (t) => this.tpls.push(t)).on('end', () => { throw new Error('unclosed ' + name); }); st.start(); },
  * render(ctx, emitter) { if (open === null) return; emitter.write(open); yield this.liquid.renderer.renderTemplates(this.tpls, ctx, emitter); emitter.write(close); } });
block('form', '<form action="/cart" method="post" class="mcc-form">', '</form>');
block('schema', null);
const src = fs.readFileSync(DIR + 'cart-drawer.liquid', 'utf8');
const schema = JSON.parse(src.split('{% schema %}')[1].split('{% endschema %}')[0]);
const settings = {}; for (const s of schema.settings) if (s.id && s.default !== undefined) settings[s.id] = s.default;
const KIT = { id: 15507003506797, title: 'Maison Croyez Diffuser Kits', price: 8900, available: true, has_only_default_variant: false, featured_image: IMG,
  variants: [{ id: 68206141505645, price: 8900, compare_at_price: null, title: '1 Diffuser' }, { id: 68206141538413, price: 15900, compare_at_price: 17800, title: '2 Diffusers' }, { id: 68206141571181, price: 23900, compare_at_price: 26700, title: '3 Diffusers' }] };
const S = [['golden', 41212020457581, 'Golden Blossom Harmony – Love (100ml)', 'Smells like fresh flowers and a little honey.'], ['midnight', 41212019933293, 'Midnight Sensation – Love Manifestation (100ml)', 'Smells like warm vanilla and soft musk.'],
  ['euphoric', 41212020752493, 'Euphoric Bloom – Energy (100ml)', 'Smells like bright florals and citrus.'], ['chilled', 41212021506157, 'Chilled Citrus – Relaxation and Concentration (100ml)', 'Smells like cool citrus and mint.'],
  ['crisp', 41212018655341, 'Crisp Citrus Scape – Abundance (100ml)', 'Smells like fresh lemon and green leaves.'], ['wildwood', 41212021669997, 'Wildwood Mystique – Purification (100ml)', 'Smells like cedar, moss and smoke.'], ['honey', 41212021342317, 'Honey Nectar – Turning Ideas Into Reality (100ml)', 'Smells like honey and warm flowers.']];
const SCENTS = S.map(([k, vid, title, smells], i) => ({ key: k, smells, product: { id: 9000 + i, title, price: 3995, available: true, has_only_default_variant: true, featured_image: IMG2, selected_or_first_available_variant: { id: vid } , variants: [{ id: vid, price: 3995, compare_at_price: 4995, title: 'Default Title' }] } }));
Object.assign(settings, { kit_product: KIT, kit_image: IMG, kits_link: '/pages/diffuser-kits-2', scents_image: IMG2, scents_link: '/collections/power-fragrances',
  quote: '“Just bought my 2nd one for the other side of my house. Visitors always comment on how wonderful my house smells.”', quote_author: 'Michael C., verified purchase', rating_text: '4.7 | 124 reviews' });
const blocks = SCENTS.map((s) => ({ shopify_attributes: '', settings: { product: s.product, smells_like: s.smells } }));
const PLANS = { 7883817069: 'Every 30 days', 7883849837: 'Every 60 days', 7883882605: 'Every 90 days' };
// state: [{ id: variantId, q, plan }]
function cartOf(lines) {
  let diffusers = 0; for (const l of lines) { const i = KIT.variants.findIndex((v) => v.id === l.id); if (i >= 0) diffusers += (i + 1) * l.q; }
  // the store's rule: the N scents of an N-diffuser kit turn free only once N one-time scents are in the cart
  const once = lines.filter((l) => !l.plan && SCENTS.some((s) => s.product.variants[0].id === l.id)).reduce((a, l) => a + l.q, 0);
  let free = once >= diffusers ? diffusers : 0; const items = [];
  for (const l of lines) {
    const ki = KIT.variants.findIndex((v) => v.id === l.id); const sc = SCENTS.find((s) => s.product.variants[0].id === l.id);
    const product = ki >= 0 ? KIT : sc.product; const variant = ki >= 0 ? KIT.variants[ki] : sc.product.variants[0];
    const it = { key: l.id + ':' + (l.plan || 'once'), id: l.id, variant_id: l.id, product_id: product.id, product, variant, title: product.title, quantity: l.q, image: product.featured_image, properties: {}, original_price: variant.price };
    if (ki >= 0) it.final_line_price = variant.price * l.q;
    else if (l.plan) { it.final_line_price = 0; it.original_price = 0; /* as on the store: the plan's first payment is $0 */ it.selling_plan_allocation = { selling_plan: { id: l.plan, name: PLANS[l.plan] }, price_adjustments: [{ price: 0 }, { price: 2995 }] }; }
    else { const f = Math.min(free, l.q); free -= f; it.final_line_price = (l.q - f) * 3995; }
    items.push(it);
  }
  return { items, item_count: items.reduce((a, b) => a + b.quantity, 0), total_price: items.reduce((a, b) => a + b.final_line_price, 0) };
}
function render(lines) {
  return engine.parseAndRenderSync(src, { section: { settings, blocks }, cart: cartOf(lines), shop: { url: 'https://maisoncroyez.com' }, request: { design_mode: false }, additional_checkout_buttons: true,
    content_for_additional_checkout_buttons: '<div data-stub="fast" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><span style="background:#5A31F4;color:#fff;border-radius:999px;min-height:44px;display:grid;place-items:center">Shop Pay</span><span style="background:#000;color:#fff;border-radius:999px;min-height:44px;display:grid;place-items:center">Apple Pay</span></div>' });
}
// the three cart endpoints
function apply(lines, path, body) {
  const find = (key) => lines.find((l) => l.id + ':' + (l.plan || 'once') === String(key) || String(l.id) === String(key));
  if (path.includes('cart/add')) for (const it of body.items) { const ex = lines.find((l) => l.id === it.id && (l.plan || 0) === (it.selling_plan || 0)); if (ex) ex.q += it.quantity; else lines.unshift({ id: it.id, q: it.quantity, plan: it.selling_plan || 0 }); }
  else if (path.includes('cart/change')) { const l = find(body.id); if (l) l.q = body.quantity; }
  else if (path.includes('cart/update')) for (const [k, q] of Object.entries(body.updates)) { const l = find(k); if (l) l.q = q; else if (q > 0) lines.unshift({ id: +k, q, plan: 0 }); }
  for (let i = lines.length - 1; i >= 0; i--) if (lines[i].q <= 0) lines.splice(i, 1);
  return lines;
}
module.exports = { render, cartOf, apply, KIT, SCENTS, PLANS };
if (require.main === module) { const h = render([{ id: 68206141505645, q: 1 }, { id: 41212020457581, q: 1 }]); console.log(h.length, 'bytes'); console.log(h.split('<style>')[0].replace(/\s+/g, ' ').slice(0, 3000)); }
