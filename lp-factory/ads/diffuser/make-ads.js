// Static ads for the diffuser kit, 4:5 (laid out at 1080 x 1350, saved at 1792 x 2240).
// Twelve layouts, one per ad. Every ad: a real photo from the shoot with the diffuser in it, the product named
// in its headline, sub line or name line ("Maison Croyez home diffuser", "organic scents"), a green button with white text. No price, no date (owner, 2026-12-01).
// Copy and captions in ads.json (h, sub, cta); everything else about a layout lives in its function here.
// usage: node make-ads.js [id prefix]      (needs playwright)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname; const ADS = JSON.parse(fs.readFileSync(path.join(D, 'ads.json'), 'utf8')).ads; const A = Object.fromEntries(ADS.map((a) => [a.id, a]));
const SOAK = path.join(D, '..', 'bath-soak'); const KITS = path.join(D, '..', '..', 'pages', 'diffuser-kits-rebrand');
const P = (n) => 'file://' + path.join(KITS, 'gallery', 'hd', 'shoot-' + String(n).padStart(2, '0') + '.png');
const P19 = 'file://' + path.join(KITS, 'gallery', 'shoot-full', 'shoot-19.webp'); const DSC = 'file://' + path.join(D, '..', '..', '..', '_DSC6262.jpg');
const LOGO = fs.readFileSync(path.join(D, '..', '..', 'brand', 'rebrand-2026', 'board', 'logo', 'maison-croyez-two-line.svg'), 'utf8').replace(/fill="#[0-9A-Fa-f]+"/, 'fill="currentColor"').replace('<svg ', '<svg class="logo" ');
const icon = (n, fill) => fs.readFileSync(path.join(D, 'icons', n + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s(width|height)="24"/g, '').replace('fill="none"', fill ? 'fill="currentColor"' : 'fill="none"');
const font = (f, w, file) => `@font-face{font-family:"${f}";font-weight:${w};src:url("file://${path.join(SOAK, 'fonts', file)}") format("woff2")}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const br = (s) => esc(s).replace(/\n/g, '<br>');
const cta = (t, cls) => `<span class="cta ${cls || 'ind'}">${esc(t)}${icon('arrow-right')}</span>`;
const stars = () => `<span class="stars">${icon('star', 1).repeat(5)}</span>`;
const chk = (t) => `<li><span class="ic">${icon('check')}</span><span>${esc(t)}</span></li>`;
const NAME = 'Maison Croyez home diffuser &amp; organic scents';   // owner's wording, 2026-12-01
const CSS = `
${font('DM Sans', 400, 'dm-sans-latin-400-normal.woff2')}${font('DM Sans', 500, 'dm-sans-latin-500-normal.woff2')}${font('DM Sans', 600, 'dm-sans-latin-600-normal.woff2')}${font('DM Sans', 700, 'dm-sans-latin-700-normal.woff2')}
${font('Roboto Mono', 500, 'roboto-mono-latin-500-normal.woff2')}${font('Roboto Mono', 600, 'roboto-mono-latin-600-normal.woff2')}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#888}
.ad{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:"DM Sans",sans-serif;-webkit-font-smoothing:antialiased;color:#161210;background:#F9F6EE}
.ad.dark{color:#F9F6EE;background:#161210}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.scrim{position:absolute;inset:0}
.in{position:absolute;inset:0;padding:54px 56px 0;display:flex;flex-direction:column;align-items:flex-start}
.bar{display:flex;justify-content:space-between;align-items:center;align-self:stretch}
.logo{width:150px;height:auto;display:block}
.pill{font:600 18px/1 "Roboto Mono",monospace;letter-spacing:.1em;text-transform:uppercase;padding:14px 20px 13px;border-radius:999px;background:#161210;color:#F9F6EE;white-space:nowrap}
.pill.cream{background:#FFFDF9;color:#161210}.pill.ind{background:#6169DF;color:#fff}
h1{font-weight:700;letter-spacing:-.04em;line-height:1.0;text-wrap:balance}
.sub{font-weight:500;font-size:36px;line-height:1.22;letter-spacing:-.015em;text-wrap:balance}
.mono{font:600 20px/1.3 "Roboto Mono",monospace;letter-spacing:.1em;text-transform:uppercase}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:14px;height:92px;padding:0 42px;border-radius:999px;font-weight:700;font-size:34px;letter-spacing:-.02em;white-space:nowrap;box-shadow:0 10px 30px rgba(22,18,16,.22)}
.cta svg{width:34px;height:34px;stroke-width:2.4}
.cta,.cta.ind,.cta.cream,.cta.night{background:#0E9F45;color:#fff;box-shadow:0 10px 30px rgba(22,18,16,.3),inset 0 -4px 0 rgba(0,0,0,.16)}
.cta.full{display:flex;width:100%}
.abs{position:absolute}
.stars{display:inline-flex;gap:5px}.stars svg{width:34px;height:34px;stroke-width:0}
.ic{flex:none;border-radius:50%;display:grid;place-items:center}
.checks{list-style:none;display:grid;gap:14px}
.checks li{display:flex;align-items:center;gap:14px;font-weight:600;font-size:31px;letter-spacing:-.02em;line-height:1.1}
.checks .ic{width:46px;height:46px;background:#6169DF;color:#fff}.checks svg{width:26px;height:26px;stroke-width:2.6}
.card{position:absolute;background:#FFFDF9;color:#161210;border-radius:34px;box-shadow:0 16px 44px rgba(22,18,16,.22)}
.ph{position:absolute;overflow:hidden}.ph img{width:100%;height:100%;object-fit:cover;display:block}
/* 04 versus */
.vs{position:absolute;left:48px;right:48px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.vs>div{border-radius:30px;overflow:hidden;display:flex;flex-direction:column}
.vs .l{background:#EAE1D1}.vs .r{background:#161210;color:#F9F6EE}
.vs .hd{height:210px;display:flex;align-items:flex-end;padding:0 26px 22px;font-weight:700;font-size:36px;letter-spacing:-.03em;line-height:1.02;position:relative}
.vs .r .hd img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vs .r .hd::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,18,16,0) 30%,rgba(22,18,16,.92) 100%)}
.vs .r .hd span{position:relative;z-index:1;text-wrap:balance}
.vs ul{list-style:none;padding:8px 26px 26px;display:grid;gap:0;flex:1}
.vs li span:last-child{text-wrap:balance}
.vs li{display:flex;align-items:center;gap:14px;min-height:122px;font-weight:600;font-size:28px;line-height:1.14;letter-spacing:-.02em;border-top:1.5px solid rgba(22,18,16,.16)}
.vs .r li{border-top-color:rgba(249,246,238,.22)}
.vs .ic{width:44px;height:44px}.vs svg{width:25px;height:25px;stroke-width:2.6}
.vs .l .ic{background:rgba(22,18,16,.12);color:#161210}.vs .r .ic{background:#6169DF;color:#fff}
/* 05 steps */
.steps{position:absolute;left:48px;right:48px;display:grid;gap:22px}
.step{display:grid;grid-template-columns:300px 1fr;gap:40px;align-items:center;background:#FFFDF9;border-radius:34px;padding:16px;border:1.5px solid #CFC4B1}
.step .p{width:300px;height:300px;border-radius:24px;background-size:cover;background-repeat:no-repeat}
.step b{display:block;font-weight:700;font-size:112px;letter-spacing:-.05em;line-height:.95}
.step span{display:block;margin-top:14px;font-weight:500;font-size:30px;line-height:1.2;letter-spacing:-.015em;color:#3A332D;max-width:13em}
/* 06 callout */
.say{position:absolute;background:#FFFDF9;color:#161210;border-radius:30px;padding:24px 30px;font-weight:700;font-size:36px;line-height:1.12;letter-spacing:-.025em;box-shadow:0 14px 40px rgba(22,18,16,.28)}
.say::after{content:"";position:absolute;right:-22px;top:50%;margin-top:-20px;border-left:24px solid #FFFDF9;border-top:20px solid transparent;border-bottom:20px solid transparent}
.say{text-wrap:balance}
.say small{display:block;margin-top:6px;font-weight:500;font-size:28px;letter-spacing:-.015em;color:#3A332D}
/* 08 triptych */
.tri{position:absolute;left:48px;right:48px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.tri div{border-radius:28px;background-size:cover;background-repeat:no-repeat}
/* 10 scents */
.sc{position:absolute;left:56px;right:56px;display:grid;grid-template-columns:1fr 1fr;gap:0 44px}
.sc div{padding:15px 0 14px;border-top:1.5px solid #CFC4B1;display:flex;flex-direction:column;justify-content:center;min-height:122px}
.sc b{font-weight:700;font-size:32px;letter-spacing:-.025em;line-height:1.05}
.sc span{margin-top:6px;font-weight:500;font-size:26px;line-height:1.15;color:#5A5249;letter-spacing:-.01em}
.sc .go{border-top:0;padding:0;justify-content:center}
.sc .go .cta{margin-top:0;font-weight:700;font-size:31px;color:#fff;letter-spacing:-.02em;padding:0 20px}
.circ{position:absolute;border-radius:50%;overflow:hidden;border:7px solid #F9F6EE;box-shadow:0 12px 36px rgba(0,0,0,.35);background-size:cover;background-repeat:no-repeat}
/* 12 sticker */
.stk{position:absolute;border-radius:50%;background:#FFFDF9;color:#161210;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px;padding:0 34px;box-shadow:0 14px 40px rgba(22,18,16,.3);border:4px solid #6169DF}
.stk q{quotes:none;font-weight:700;font-size:31px;line-height:1.1;letter-spacing:-.025em}
.stk .stars svg{width:26px;height:26px;color:#6169DF}
`;
const L = {
  // 01 headline over the wall
  '01-after-work': (a) => `<div class="ad"><img class="bg" src="${P19}" style="object-position:46% 50%;transform:scale(1.34);transform-origin:46% 0%">
    <div class="scrim" style="background:linear-gradient(180deg,rgba(249,246,238,.98) 0%,rgba(249,246,238,.96) 36%,rgba(249,246,238,0) 48%)"></div>
    <div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:86px;margin-top:40px;max-width:940px">${br(a.h)}</h1>
      <p class="sub" style="margin-top:22px;max-width:960px;color:#2E2823">${esc(a.sub)}</p></div>
    <div class="abs" style="left:48px;right:48px;bottom:48px">${cta(a.cta, 'ind full')}</div></div>`,
  // 02 question on the dark photo, four checks in a card
  '02-candle': (a) => `<div class="ad dark"><img class="bg" src="${P(1)}" style="top:214px;object-position:42% 50%">
    <div class="scrim" style="background:linear-gradient(180deg,rgba(22,18,16,1) 0%,rgba(22,18,16,1) 16%,rgba(22,18,16,.82) 30%,rgba(22,18,16,0) 44%),linear-gradient(0deg,rgba(22,18,16,.7) 0%,rgba(22,18,16,0) 36%)"></div>
    <div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:112px;margin-top:38px;max-width:900px">${br(a.h)}</h1>
      <p class="sub" style="margin-top:20px;color:#F1EADC;font-size:44px;font-weight:600">${esc(a.sub)}</p></div>
    <div class="card" style="left:48px;right:48px;bottom:48px;padding:30px 32px 32px">
      <ul class="checks" style="grid-template-columns:1fr 1fr;gap:18px 20px">${['No flame', 'No water', 'No heat', 'Turns itself off'].map(chk).join('')}</ul>
      <div style="margin-top:26px">${cta(a.cta, 'night full')}</div></div></div>`,
  // 03 a real review in a card under the photo
  '03-sleep-review': (a) => `<div class="ad"><div class="ph" style="left:0;top:0;width:1080px;height:800px"><img src="${P(8)}" style="object-position:50% 34%"></div>
    <div class="abs" style="left:48px;top:48px;color:#161210">${LOGO}</div>
    <div class="card" style="left:0;right:0;bottom:0;top:700px;border-radius:44px 44px 0 0;padding:44px 56px 0;box-shadow:0 -10px 40px rgba(22,18,16,.16)">
      <div style="display:flex;align-items:center;gap:18px;color:#6169DF">${stars()}<span class="mono" style="color:#5A5249">${esc(a.sub)}</span></div>
      <h1 style="font-size:74px;margin-top:22px;line-height:1.03">${br(a.h)}</h1>
      <p class="sub" style="margin-top:18px;font-size:34px;color:#3A332D">“Also love how quickly the scent fills the room.”</p>
      <div style="display:flex;gap:12px;margin-top:26px;flex-wrap:wrap">${['No flame', 'No heat', 'Timer: 1, 3, 6 or 12 hours'].map((t) => `<span class="pill" style="background:#E7E8FB;color:#161210;font-size:19px">${t}</span>`).join('')}</div>
      <div style="position:absolute;left:56px;right:56px;bottom:48px;display:flex;justify-content:space-between;align-items:center;gap:20px"><span style="font-weight:700;font-size:34px;letter-spacing:-.03em;line-height:1.05">Maison Croyez<br>home diffuser &amp; organic scents</span>${cta(a.cta, 'ind')}</div></div></div>`,
  // 04 two columns
  '04-versus': (a) => `<div class="ad"><div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:80px;margin-top:38px;max-width:960px">${br(a.h)}</h1>
      <p class="sub" style="margin-top:18px;color:#2E2823">${esc(a.sub)}</p></div>
    <div class="vs" style="top:478px">
      <div class="l"><div class="hd">Candles and plug-ins</div><ul>${['Scent stays near where it sits', 'A flame to watch, or always on', 'Wax, wicks and cartridges to replace'].map((t) => `<li><span class="ic">${icon('x')}</span><span>${t}</span></li>`).join('')}</ul></div>
      <div class="r"><div class="hd"><img src="${P(13)}" style="object-position:60% 62%"><span>Maison Croyez home diffuser</span></div><ul>${['The whole room, up to 600 sq ft', 'No flame, turns itself off', 'One bottle of organic scent, 15+ days'].map((t) => `<li><span class="ic">${icon('check')}</span><span>${t}</span></li>`).join('')}</ul></div></div>
    <div class="abs" style="left:48px;right:48px;bottom:48px">${cta(a.cta, 'ind full')}</div></div>`,
  // 05 three rows, one word each
  '05-pour-press': (a) => { const rows = [['Pour.', 'One bottle of organic scent. No water.', P(2), '330%', '66% 22%'], ['Press.', 'One button on your Maison Croyez home diffuser.', P(1), '300%', '52% 88%'], ['Exhale.', 'The room is scented in about ten minutes.', P(12), '190%', '62% 30%']];
    return `<div class="ad"><div class="in"><div class="bar">${LOGO}</div></div>
    <div class="steps" style="top:146px">${rows.map((r) => `<div class="step"><div class="p" style="background-image:url('${r[2]}');background-size:${r[3]};background-position:${r[4]}"></div><div><b>${r[0]}</b><span>${r[1]}</span></div></div>`).join('')}</div>
    <div class="abs" style="left:48px;right:48px;bottom:44px">${cta(a.cta, 'ind full')}</div></div>`; },
  // 06 headline on the wall, a callout pointing at the diffuser
  '06-speaker': (a) => `<div class="ad"><img class="bg" src="${P(10)}" style="object-position:100% 50%">
    <div class="scrim" style="background:linear-gradient(180deg,rgba(249,246,238,.96) 0%,rgba(249,246,238,.9) 27%,rgba(249,246,238,0) 43%)"></div>
    <div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:88px;margin-top:38px;max-width:960px">${br(a.h)}</h1></div>
    <div class="say" style="left:48px;top:846px;width:476px">It's the Maison Croyez home diffuser.<small>No water. No flame. Organic scents.</small></div>
    <div class="abs" style="left:48px;bottom:48px">${cta(a.cta, 'ind')}</div></div>`,
  // 07 photo on top, a real review on a dark block
  '07-visitors-review': (a) => `<div class="ad dark"><div class="ph" style="left:0;top:0;width:1080px;height:770px"><img src="${P(16)}" style="object-position:50% 100%"></div>
    <div class="abs" style="left:0;right:0;top:0;height:230px;background:linear-gradient(180deg,rgba(22,18,16,.6),rgba(22,18,16,0))"></div><div class="abs" style="left:48px;top:48px;color:#F9F6EE">${LOGO}</div>
    <div class="abs" style="left:56px;right:56px;top:806px">
      <div style="display:flex;align-items:center;gap:18px;color:#F2C879">${stars()}<span class="mono" style="color:#DCD3C2">4.7 | 124 reviews</span></div>
      <h1 style="font-size:70px;margin-top:20px;line-height:1.03">${br(a.h)}</h1>
      <p class="sub" style="margin-top:16px;font-size:32px;color:#DCD3C2">“Just bought my 2nd one for the other side of my house.”</p>
      <p class="mono" style="margin-top:16px;color:#DCD3C2">${esc(a.sub)}</p></div>
    <div class="abs" style="left:56px;right:56px;bottom:48px;display:flex;justify-content:space-between;align-items:center;gap:20px"><span style="font-weight:700;font-size:34px;letter-spacing:-.03em;line-height:1.05">Maison Croyez<br>home diffuser &amp; organic scents</span>${cta(a.cta, 'cream')}</div></div>`,
  // 08 three tall photos in a row
  '08-whole-home': (a) => `<div class="ad"><div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:70px;margin-top:34px;line-height:1.04;text-wrap:initial">${br(a.h)}</h1></div>
    <div class="tri" style="top:420px;height:640px"><div style="background-image:url('${P(18)}');background-size:auto 108%;background-position:92% 100%"></div><div style="background-image:url('${P(11)}');background-size:auto 108%;background-position:34% 60%"></div><div style="background-image:url('${P(3)}');background-size:auto 108%;background-position:8% 60%"></div></div>
    <p class="sub abs" style="left:56px;right:56px;top:1086px;font-size:35px;font-weight:600;color:#161210;text-wrap:initial">${esc(a.sub).replace("diffusers. ", "diffusers.<br>")}</p>
    <div class="abs" style="left:48px;right:48px;bottom:48px">${cta(a.cta, 'ind full')}</div></div>`,
  // 09 headline, product photo, four checks
  '09-first-scent': (a) => `<div class="ad"><div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:100px;margin-top:30px;max-width:900px">${br(a.h)}</h1>
      <p class="sub" style="margin-top:16px;color:#2E2823">${esc(a.sub)}</p></div>
    <div class="ph" style="left:48px;right:48px;top:482px;height:512px;border-radius:34px"><img src="${P(14)}" style="object-position:50% 30%"></div>
    <span class="pill ind abs" style="right:76px;top:510px;font-size:22px;padding:16px 22px 15px">Free 100 ml scent</span>
    <ul class="checks abs" style="left:56px;right:56px;top:1018px;grid-template-columns:1fr 1fr;gap:16px 24px">${['A free organic scent', 'Free shipping', '30-day money back', 'Lifetime warranty'].map(chk).join('')}</ul>
    <div class="abs" style="left:48px;right:48px;bottom:48px">${cta(a.cta, 'ind full')}</div></div>`,
  // 10 photo on top, the seven scents by what they smell like
  '10-scents': (a) => { const S = [['Golden Blossom Harmony', 'Fresh flowers and a little honey'], ['Honey Nectar', 'Warm milk and honey'], ['Crisp Citrus Scape', 'Citrus peel and green leaves'], ['Euphoric Bloom', 'White peach and jasmine tea'], ['Wildwood Mystique', 'Pine and juniper after rain'], ['Chilled Citrus', 'Lavender and eucalyptus'], ['Midnight Sensation', 'White flowers and soft musk']];
    return `<div class="ad"><div class="ph" style="left:0;top:0;width:1080px;height:500px"><img src="${DSC}" style="object-position:50% 46%"></div>
    <div class="abs" style="left:48px;top:44px;color:#161210">${LOGO}</div>
    <div class="circ" style="right:56px;top:330px;width:280px;height:280px;background-image:url('${P(14)}');background-size:230%;background-position:42% 30%"></div>
    <h1 class="abs" style="left:56px;top:530px;font-size:72px;width:700px">${br(a.h)}</h1>
    <p class="sub abs" style="left:56px;top:700px;width:968px;font-size:31px;color:#2E2823">${esc(a.sub)}</p>
    <div class="sc" style="top:804px">${S.map((s) => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}<div class="go">${cta(a.cta, 'ind full')}</div></div></div>`; },
  // 11 headline in an indigo block, a real review on the photo
  '11-gift-mom': (a) => `<div class="ad"><div class="ph" style="left:0;top:450px;width:1080px;height:900px"><img src="${P(5)}" style="object-position:50% 22%"></div>
    <div class="abs" style="left:0;right:0;top:0;height:496px;background:#4B55D6;color:#F9F6EE;border-radius:0 0 44px 44px;padding:54px 56px 0">
      <div class="bar">${LOGO}</div>
      <h1 style="font-size:92px;margin-top:34px;max-width:940px">${br(a.h)}</h1>
      <p class="sub" style="margin-top:18px;color:#E7E8FB;font-size:35px">The Maison Croyez home diffuser, with her first organic scent free.</p></div>
    <div class="card" style="left:48px;bottom:164px;width:600px;padding:26px 30px 28px">
      <div style="color:#6169DF">${stars()}</div>
      <p style="margin-top:12px;font-weight:700;font-size:35px;line-height:1.1;letter-spacing:-.025em">“I bought it for my mom, and she simply loves it!”</p>
      <p class="mono" style="margin-top:12px;color:#5A5249;font-size:18px">Simon F., verified purchase</p></div>
    <div class="abs" style="left:48px;bottom:48px">${cta(a.cta, 'ind')}</div></div>`,
  // 12 headline on the photo, a real review in a round sticker
  '12-gift-candles': (a) => `<div class="ad dark"><img class="bg" src="${P(15)}" style="object-position:78% 50%">
    <div class="scrim" style="background:linear-gradient(180deg,rgba(22,18,16,.9) 0%,rgba(22,18,16,.72) 30%,rgba(22,18,16,.4) 44%,rgba(22,18,16,0) 54%),linear-gradient(0deg,rgba(22,18,16,.55) 0%,rgba(22,18,16,0) 26%)"></div>
    <div class="in"><div class="bar">${LOGO}</div>
      <h1 style="font-size:118px;margin-top:34px;max-width:820px">${br(a.h)}</h1>
      <p class="sub" style="margin-top:20px;max-width:470px;color:#F9F6EE;font-size:40px;font-weight:600;line-height:1.14;text-shadow:0 2px 14px rgba(22,18,16,.6)">Give her the Maison Croyez home diffuser.</p></div>
    <div class="stk" style="left:48px;top:780px;width:380px;height:380px"><span class="stars">${icon('star', 1).repeat(5)}</span><q>“Going to purchase 5 additional ones for Xmas gifts.”</q><span class="mono" style="font-size:17px;color:#5A5249">Verified buyer</span></div>
    <div class="abs" style="left:48px;bottom:48px">${cta(a.cta, 'cream')}</div></div>`,
};
(async () => { const only = process.argv[2]; const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1792 / 1080 }); let bad = 0;
  for (const a of ADS) { if (only && !a.id.startsWith(only)) continue; if (!L[a.id]) { console.log('NO LAYOUT', a.id); bad++; continue; }
    const tmp = path.join(D, '_ad.html'); fs.writeFileSync(tmp, `<!doctype html><meta charset="utf8"><style>${CSS}</style>${L[a.id](a)}`); await pg.goto('file://' + tmp); await pg.evaluate(() => document.fonts.ready); await pg.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 }); await pg.waitForTimeout(300);
    const r = await pg.evaluate(() => { const out = [], ad = document.querySelector('.ad'); const tw = document.createTreeWalker(ad, NodeFilter.SHOW_TEXT); const txt = [];
      for (let n = tw.nextNode(); n; n = tw.nextNode()) { if (!n.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const q of rg.getClientRects()) { if (q.left < 30 || q.right > 1050 || q.top < 30 || q.bottom > 1320) out.push(n.textContent.trim().slice(0, 30) + ' @' + [q.left, q.top, q.right, q.bottom].map(Math.round).join(',')); } txt.push(n.textContent.trim()); }
      for (const e of ad.querySelectorAll('.cta, .pill, .card, .stk, h1, .sub, li, .step span, .sc div')) { if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') out.push('overflows: ' + (e.className || e.tagName) + ' ' + e.textContent.trim().slice(0, 24)); }
      const all = txt.join(' '); return { out, hasName: /Maison Croyez\s+home diffuser/i.test(all), hasBtn: !!ad.querySelector('.cta'), price: /\$\s?\d/.test(all), dash: /—/.test(all), broken: [...document.images].filter((i) => !i.naturalWidth).length }; });
    const problems = [...r.out, !r.hasName && 'product not named', !r.hasBtn && 'no button', r.price && 'a price is shown', r.dash && 'em dash', r.broken && 'broken image'].filter(Boolean); if (problems.length) bad++;
    await pg.locator('.ad').screenshot({ path: path.join(D, 'out', 'diffuser-ad-' + a.id + '.jpg'), type: 'jpeg', quality: 90 }); console.log(a.id, problems.length ? 'CHECK: ' + problems.join(' | ') : 'ok'); }
  try { fs.unlinkSync(path.join(D, '_ad.html')); } catch (e) {} await b.close(); console.log(bad ? bad + ' ads need a look' : 'all ads pass the checks'); })();
