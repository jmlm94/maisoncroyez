# Cart drawer on the theme (2026-11-30)

Owner, 2026-11-30: "No to the proposal. Add comment changes. Deploy. Verify everything is connected, pixel, products,
everything. Make all the pages go to drawer instead from now on. Make it full size please."

## Files
- `cart-drawer.liquid` → `sections/cart-drawer.liquid`. Replaces Impact's drawer markup. Kept: the `<cart-drawer id="cart-drawer">`
  element and the two parts the theme script re-renders (`.cart-drawer__inner`, `[slot="footer"]`), so every add to cart on
  the theme still opens and refreshes it. Prices, discounts and refill plans are read from the cart. All copy is a setting.
- `mc-cart-icon.liquid` → `snippets/mc-cart-icon.liquid` (line icons).
- `overlay-group.json` → `sections/overlay-group.json`: the kit product, two pictures, two links, the review quote and the
  seven scent blocks with their "Smells like" lines.
- `test/run.js`: the drawer inside the real store page with a simulated cart (needs `npm i liquidjs`). `test/run2.js`: a product
  page's own add to cart and the header cart icon. `test/live.js`: a real cart on the store (PREVIEW=<theme id> for an
  unpublished theme; cleared at the end, nothing bought).

## What it does
- Opens full size: the whole screen on a phone, a full-height 480 px panel on a desktop. The X closes it.
- "No to the proposal": the store's prices stay ($89 / $159 / $239). The offer reads "Add one more for $70 instead of $89"
  (third diffuser: $80), computed from the variant prices. Button: "+ Add Diffuser / $70 →".
- The five comments: the kit line shows the Shopify product title ("Maison Croyez Diffuser Kits"); one line under it,
  "Includes N Free Scent(s) on your order."; scent lines say "100ml, free with your kit." or "100ml"; "Add a scent:" lists
  all seven scents with "Smells like …" and black buttons with white text.
- The extra diffuser goes in through `cart/add.js` (then the smaller kit is removed), so Shopify's add-to-cart event fires for it.
- The kit line is always first. A diffuser without its scent shows "Pick your free scent" at the top, in place of the offer.
- Found on a real cart: the store frees the scents of a 2 or 3 diffuser kit only once ALL of them are in the cart. With a
  scent still to pick the others are charged, so the picker says "Once picked, your scents are free and your total drops to $159.00."
- Refill carts (scents on a plan + a kit): scent quantity locked, no "Add a scent", the slot scent goes on the same plan,
  one diffuser less takes its refill scent, removing the kit removes the refill scents.
- A scent's struck price is its selling price ($39.95), not its compare-at price ($49.95); other lines keep their compare-at.
- Pay bar: subtotal, you save, free shipping, the refill line, Shopify's Shop Pay banner, Checkout, Shopify's fast-pay buttons.
- `/cart` opens the drawer by itself, so every page that sends buyers to `/cart` lands in it. `window.MCCart.open()` lets a
  page open it after its own add to cart (kits page dkr21-drawer, supply page sp10; both fall back to checkout without it).

## Where it is
- NOT live yet. The live theme is still "MaisonCroyez — New home page (Claude)" (189629628525) with the old drawer.
- The drawer is on the unpublished copy "MaisonCroyez — Home + new cart drawer (Claude)" (189770465389): a duplicate of the
  live theme made 2026-11-30 22:30Z plus the three files above (cart-drawer.liquid md5 8f95ac51…, from commit 5b8f2895).
- Why a copy: publishing the saved changes on the live theme was refused twice ("changed_on_shopify" on 14 settings and
  template files Shopify re-saved; their content is unchanged). Publishing the copy from here was refused too ("Only
  agent-created themes can be published here"). The owner publishes it: Online Store, Themes, Publish.
- The same three files are also saved (not published) on 189629628525 from the first attempt; they do nothing there.

## Checks
- Rig (`run.js`, real theme script and CSS, simulated cart): all checks pass, phone and desktop.
- Real cart on the copy (`live.js`, from this session): kit + scent $89 with the store's free-scent discount; the offer swaps
  to the 2 diffuser kit; second scent picked, both free, $159; third scent paid; minus back to one; refill cart $159 today
  with two locked refill scents and "Then $59.90 every 30 days"; third diffuser's scent goes on the plan ($239); one less
  removes it; removing the kit empties the cart; product page add to cart and header icon open the drawer; Shop Pay banner
  and fast-pay buttons render and survive a re-render; Checkout posts the cart and Shopify redirects to its checkout
  (shop.app/checkout/…, which this session's network cannot open, so the checkout page itself was not read).
- Tracking: Shopify's `product_added_to_cart` event went out after every add made from the drawer and from the pages. The
  app embeds (Klaviyo, Subi, Postscript, One Click Upsell, Gorgias, Triple Whale) are identical on the copy. The Meta,
  Triple Whale and Klaviyo requests themselves could not be watched: this session's network blocks those hosts, and the
  store's bot check answered the GitHub runner's cart request with 429 (not worked around).

## 2026-12-01: no offer at the top, no subscription notice (owner)
"Delete the xtra diffuser option on the drawer. The drawer should be the exact same for everything on the site. You can
also remove the one or more of the items.... message on the drawer since it's on the checkout as well."
- cart-drawer.liquid at commit 31c0dbb (md5 2a6d0938…): the "one more diffuser" offer, the "Three rooms covered" band and
  the "Add a kit" band are removed with their settings and styles; Shopify's #shopify-buyer-consent notice is hidden.
- State of the themes: the drawer of 2026-11-30 IS live (the owner published "MaisonCroyez — Home + new cart drawer
  (Claude)", 189770465389; the "Where it is" section above describes the day before). This change is on the unpublished
  copy "MaisonCroyez — Drawer without offer (Claude)" (189820076141), a duplicate of the live theme made 19:07Z plus this
  one file. The live theme cannot be written from here (the theme tool's working copy of it is an older draft of the
  drawer, and the API refuses writes to the live theme); the owner publishes the copy.
- test/run.js and test/live.js still expect the offer and fail on those lines; the checks for this change and the QA of
  the two pages are in lp-factory/qa/2026-12-01/REPORT.md.
