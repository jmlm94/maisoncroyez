#!/usr/bin/env python3
"""The store build of the bath soak page, for the hidden test page /pages/bath-soak (same method as the kits page,
lp-factory/pages/diffuser-kits-rebrand/store/build-deploy.py). Reads ../bath-soak-pdp.html (run ../build.py first), writes:
  mc-bs.css         the page styles, every selector under #mcr so the theme's rules cannot reach in
  mc-bs-app.js      puts the page into #mcr and runs the page script
  page-body.html    what goes into the Shopify page body: theme overrides, the stylesheet, #mcr, the script
  files.json        the pictures and the names they carry in the store's Files
The theme's own header and footer stay; the preview's are dropped. NOTHING SELLS: there is no bath soak product on the
store, so the main button only says so. usage: python3 build-deploy.py <key>      (key = cache-bust tag, e.g. bs1-<commit>)"""
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
KEY = sys.argv[1] if len(sys.argv) > 1 else 'dev'
B = 'https://maisoncroyez.com/cdn/shop/files/'
html = open(os.path.join(D, '..', 'bath-soak-pdp.html'), encoding='utf-8').read()
m = re.search(r'<style>\n(.*?)</style>\n(.*)<script>\n(.*?)</script>\s*$', html, re.S); assert m, 'page structure changed'
css, body, js = m.group(1), m.group(2), m.group(3)

# ---- the markup: no preview chrome, CDN pictures ----
def cut(pattern, n=1):
    global body
    body, k = re.subn(pattern, '', body, flags=re.S); assert k == n, (pattern[:40], k)
cut(r'<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">.*?</svg>\s*')   # logo symbol: only the preview header used it
cut(r'<div class="w"><header class="hdr">.*?</header></div>\s*')
cut(r'<footer>.*?</footer>\s*')
# the strip at the very top stays while the page holds stand-ins, with the store's wording
a = re.search(r'<div class="note">.*?</div>', body, re.S).group(0)
body = body.replace(a, '<div class="note">Test page | not on sale yet. Prices, formula and test results are stand-ins.</div>')
pics = sorted(set(re.findall(r'src="((?:img|gallery/out)/[^"]+)"', body)))
name = lambda p: 'mc-bs-' + os.path.basename(p).replace('soak-gallery-', 'g-')
def sized(p):
    u = B + name(p); f = os.path.basename(p)
    if f.startswith('soak-gallery-'):   # the gallery: full column width on a phone, about 640 px on a desktop
        return 'src="%s?width=900" srcset="%s?width=600 600w, %s?width=900 900w, %s?width=1400 1400w" sizes="(max-width:860px) 100vw, 640px"' % (u, u, u, u)
    if f.startswith('row-'): return 'src="%s?width=160"' % u
    if f.startswith('how-'): return 'src="%s?width=300"' % u
    return 'src="%s?width=640" srcset="%s?width=400 400w, %s?width=640 640w, %s?width=1000 1000w" sizes="(max-width:860px) 92vw, 560px"' % (u, u, u, u)
for p in pics:
    assert os.path.exists(os.path.join(D, '..', p)), p
    body = body.replace('src="%s"' % p, sized(p))
assert not re.search(r'src="(?:img|gallery)/', body)
G0 = B + 'mc-bs-g-00-main.jpg'
body = body.replace('<img ', '<img decoding="async" ').replace('<img decoding="async" src="%s' % G0, '<img src="%s' % G0)
json.dump([{'repo': p, 'file': name(p)} for p in pics], open(os.path.join(D, 'files.json'), 'w'), indent=1)

# ---- the styles under #mcr ----
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
css = re.sub(r'\}', '}\n', css); css = re.sub(r'(@(?:media|supports)[^{]*\{)', r'\1\n', css)
out = []
for ln in css.split('\n'):
    t = ln.strip()
    if not t: continue
    if t.startswith('@media') or t.startswith('@supports') or t == '}': out.append(t); continue
    assert not t.startswith('@'), t[:60]
    if '{' not in t: out.append(t); continue        # a continuation line inside a declaration block
    sel, rest = t.split('{', 1)
    if sel.strip() == 'body': rest = rest.replace('margin:0;', '')   # #mcr keeps its full-width breakout margin
    fixed = []
    for p in [x.strip() for x in sel.split(',')]:
        if p in (':root', 'body', 'html'): fixed.append('#mcr')
        elif p == '*': fixed.append('#mcr,#mcr *')
        elif p.startswith(':root'): fixed.append('#mcr' + p[5:])
        else: fixed.append('#mcr ' + p)
    out.append(','.join(fixed) + '{' + rest)
RESET = ('/* built by store/build-deploy.py from pdp.src.html; do not edit by hand */\n'
         '#mcr{width:100vw;margin-left:calc(50% - 50vw);overflow-x:clip;text-align:left}\n'
         '#mcr h1,#mcr h2,#mcr h3,#mcr h4,#mcr p,#mcr ul,#mcr ol,#mcr li,#mcr blockquote,#mcr figure,#mcr summary,#mcr details{margin:0;padding:0;font-family:inherit;color:inherit;text-transform:none;letter-spacing:normal;max-width:none;border:0;background:none}\n'
         '#mcr h1,#mcr h2,#mcr h3,#mcr h4{font-weight:700}\n'
         '#mcr ul,#mcr ol{list-style:none}\n'
         '#mcr :where(p,div,ul,ol){margin-block-start:0}\n'   # the theme's .prose * + :is(p,div,ul,ol) adds 12 px between siblings
         '#mcr li::before,#mcr li::marker{content:none}\n'
         '#mcr img,#mcr svg,#mcr video{margin:0 !important;border-radius:0}\n'
         '#mcr a{color:inherit;text-decoration:none}\n'
         '#mcr button{font-family:inherit;letter-spacing:normal;text-transform:none;box-shadow:none;margin:0;width:auto;min-width:0;line-height:inherit}\n'
         '#mcr blockquote{quotes:none}#mcr blockquote::before,#mcr blockquote::after{content:none}\n'
         '#mcr details>summary{list-style:none}#mcr details>summary::-webkit-details-marker{display:none}\n')
# the six font files are the ones the kits page already keeps in the store's Files (mc-dkr-f-*)
FONTS = ''.join('@font-face{font-family:"%s";font-style:normal;font-weight:%s;font-display:swap;src:url(%smc-dkr-f-%s.woff2) format("woff2")}\n' % x for x in [
    ('DM Sans', '400', B, 'dm-400'), ('DM Sans', '500', B, 'dm-500'), ('DM Sans', '600', B, 'dm-600'), ('DM Sans', '700 800', B, 'dm-700'),
    ('Roboto Mono', '400 500', B, 'mono-500'), ('Roboto Mono', '600 700', B, 'mono-600')])
LAZY = '#mcr main>section{content-visibility:auto;contain-intrinsic-size:auto 900px}\n'
# rules the reset must not flatten (radius on pictures inside rounded boxes comes from the boxes' overflow) and store-only fixes
TAIL = ('\n#mcr .stick{z-index:60}\n#mcr #step1{scroll-margin-top:96px}\n#mcr .bar,#mcr .note{width:100%}\n'
        '#mcr .cta,#mcr .btn2,#mcr .stick-go{width:auto}#mcr .cta,#mcr .stick-go{width:100%}\n'
        '#mcr .gseal b,#mcr .seal b,#mcr .cardb b,#mcr .row b,#mcr .plan b,#mcr .feel b,#mcr .how b,#mcr .fnd .sig b{font-weight:700}\n')
css = FONTS + RESET + LAZY + '\n'.join(out) + TAIL
open(os.path.join(D, 'mc-bs.css'), 'w', encoding='utf-8').write(css)

# ---- the script: the page's own; the button says the soak is not on sale ----
a = "Preview only. Nothing was added."; assert js.count(a) >= 1
js = js.replace(a, 'Not on sale yet. Nothing was added.'); body = body.replace(a, 'Not on sale yet. Nothing was added.')
S = lambda s: '"' + s.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n').replace('</script>', '<\\/script>') + '"'
app = ('/* built by store/build-deploy.py; do not edit by hand */\n(function(){\nvar root=document.getElementById("mcr");if(!root||root.getAttribute("data-up"))return;root.setAttribute("data-up","1");\n'
       'var pre=document.getElementById("mcr-hero"),t=document.createElement("div");t.innerHTML=' + S(body.strip()) + ';\n'
       'if(pre){var n=t.querySelector("#track .slide img");if(n)n.parentNode.replaceChild(pre,n)}\n'
       'root.textContent="";while(t.firstChild)root.appendChild(t.firstChild);root.style.minHeight="";\n})();\n' + js.strip() + '\n')
open(os.path.join(D, 'mc-bs-app.js'), 'w', encoding='utf-8').write(app)

# ---- the page body ----
HOLD = open(os.path.join(D, '..', '..', 'diffuser-kits-rebrand', 'store', 'third-party-hold.html'), encoding='utf-8').read()
note = re.search(r'<div class="note">.*?</div>', body, re.S).group(0)
bar = re.search(r'<div class="bar">.*?</div>', body, re.S).group(0)
hero = re.search(r'<img [^>]*mc-bs-g-00-main\.jpg[^>]*>', body).group(0).replace('<img ', '<img id="mcr-hero" ', 1)
page = ('<style>.shopify-section--main-page .page > h1.h1.text-center{display:none}.shopify-section--main-page,.shopify-section--main-page .container,.shopify-section--main-page .page-spacer,.shopify-section--main-page .page,.shopify-section--main-page .prose{margin-top:0 !important;padding-top:0 !important;border-top:0 !important;margin-bottom:0 !important;padding-bottom:0 !important}'
        '.shopify-section--announcement-bar,.announcement-bar{display:none !important}#mcr{width:100vw;margin-left:calc(50% - 50vw);overflow-x:clip;background:#F9F6EE}</style>\n'
        '<link rel="preload" as="image" fetchpriority="high" href="@G@?width=900" imagesrcset="@G@?width=600 600w, @G@?width=900 900w, @G@?width=1400 1400w" imagesizes="(max-width:860px) 100vw, 640px">\n'
        '<link rel="stylesheet" href="@B@mc-bs.css?v=@K@">\n'
        '<link rel="preload" as="font" type="font/woff2" crossorigin href="@B@mc-dkr-f-dm-700.woff2">\n'
        + HOLD +
        '<div id="mcr" style="min-height:100vh">' + note + bar + '<main><div class="w"><div class="bb" id="buybox"><div class="gal"><div class="track" id="track"><div class="slide">' + hero + '</div></div></div><div></div></div></div></main></div>\n'
        '<script src="@B@mc-bs-app.js?v=@K@"></script>\n').replace('@G@', G0).replace('@B@', B).replace('@K@', KEY)
open(os.path.join(D, 'page-body.html'), 'w', encoding='utf-8').write(page)
for f in ('mc-bs.css', 'mc-bs-app.js', 'page-body.html'): print(f, os.path.getsize(os.path.join(D, f)), 'B')
print(len(pics), 'pictures; key', KEY)
