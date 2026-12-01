# Deploy log: the bath soak page -> /pages/bath-soak (public since 2026-12-01: in the menus, indexable, product listed)

Store confirmed by name before every write: Maison Croyez (maisoncroyez.com).

## 2026-12-01, seventh pass: public (owner: "put it live visible 100%")

Until now the page was hidden on purpose (no-index, linked from nowhere, product UNLISTED). All three are undone:
- Page 165018435693: the seo.hidden metafield is deleted (no "noindex" in the page any more); title tag "Magnesium Bath
  Soak for the Hour Before Bed | Maison Croyez" and a meta description set (global.title_tag / description_tag).
- Menus: "Bath soak" added to the header menu the live theme uses (mc-mobile-main, after Scents) and "Magnesium Bath Soak"
  to the footer menu (footer). The old main-menu is not used by the live header and was left alone.
- Product 15535518187629: status ACTIVE (was UNLISTED), SEO title and description set, and a line at the end of its
  description linking to /pages/bath-soak ("Want 3 or 6 bags? Build your bag and save more."). Its plain product page
  (/products/maison-croyez-magnesium-bath-soak) sells single bags at the Shopify price; the quantity discounts apply in
  the cart there too.
- Checked: no noindex on the live page; the header and footer links are on the home page; the product page answers 200
  and renders on the live theme; the store's search finds the page. NOT YET at the time of checking: the product in the
  store's search and both URLs in sitemap.xml (Shopify refreshes those on its own).
- To hide it again: set seo.hidden = 1 on the page, product status UNLISTED, remove the two menu items.

## 2026-12-01, sixth pass: smaller text above the button, the product's name above the headline

Owner: "reduce the size of all text above the atc button by 8% ... above the main headline (tired but your mind) add in
bold and smaller Maison Croyez -- Magnesium Bath Soak".
- One CSS block at the end of the stylesheet: every font size from the headline down to the plans is the earlier one x 0.92
  (headline 34.5 -> 31.7 px on desktop and 23 -> 21.2 px on phones, bullets 16.5 -> 15.2, step titles 24 -> 22.1, tiles,
  scent rows, plans, tags, and the check marks in the subscribe list). NOT changed: the dark strip at the very top of the
  page, the button itself and everything under it, the text inside the gallery pictures (it is part of the pictures).
- New line above the headline: "Maison Croyez — Magnesium Bath Soak", bold, 14 px on phones and 15 px on desktop (.bname).
  The headline stays the page's h1.
- Key bs7-981053b (css and js from raw @ 4ae209c, pageUpdate 18:40Z).
- Checked before the deploy, earlier build against new build, at 390 px and 1280 px with the subscribe option open: all 71
  pieces of text above the button are at 0.92 of their earlier size, the three tiles stay the same height as each other
  (163 -> 153 px), nothing is clipped, no sideways overflow. Checked on the live page at 390 px: the sizes above, the
  product line sits above the headline, prices $19 / $39 / $69. Picture: store/shots/buybox-live-bs7.png.
  The one browser error on the live page ("Failed to fetch") is Shopify's own script calling shop.app, which this
  session's network cannot reach; it is not the page's code.

## 2026-12-01, fifth pass: the subscribe option's layout (owner, with a phone screenshot: "Fix it it visually looks wrong")

- What was wrong: the label read "Subscribe and get" / a grey "15%" / "OFF" on three lines, and "15%  off every delivery" had
  a gap. Cause: the percentage became a span (so it follows the store's plan) and the option's own rules for spans
  (.plan span: grey, 14.5 px, block; .plan .incl span: flex with a gap) applied to it. The fourth pass was checked by
  reading the text, not by looking at a picture, so it went live broken for about 25 minutes.
- Fix: three CSS rules (.plan [data-pct] is inline text in the label's colour and size; the list line's text is one block).
  No change to the script or the markup. Key bs6-5ddefc0 (css from raw @ 5ddefc0, pageUpdate 18:29Z).
- Checked on the live page at 390 px with the subscribe option selected: the label is one line (27 px high, line height
  27 px), the percentage is inline, same colour and size as the label; the list line reads "15% off every delivery, not only
  the first."; no sideways overflow. Picture: store/shots/step3-live-bs6.png.

## 2026-12-01, fourth pass: the subscription (his Subi plan "Plan 8": every 30 days, 15% off, on this product)

Owner, on the subscribe option at $58.65 / "$9.78 a bag instead of $11.50": "it's better if we just leave it at 30 days.
Like leave it like the image shows but delete the deliver every option".
- Plan: SellingPlanGroup "Plan 8", selling plan 8146026605 "Every 30 days", $16.15 a bag ($19.00 less 15%) on every
  delivery. ids.json "plans": {"30": 8146026605}.
- Page: step 3 is back (One-time purchase, preselected / Subscribe and get 15% OFF, "Delivered every 30 days."), the three
  "Deliver every" buttons are gone, the FAQ says every 30 days. The 15% is read from the store with the prices (SUBF).
  Subscription lines go to the cart with the selling plan. Key bs5-11476a7 (js from raw @ 11476a7, pageUpdate 18:06Z).
- THE QUANTITY PRICES ON THE PLAN. The plan alone would charge 3 x $16.15 = $48.45 and 6 x $16.15 = $96.90 (seen on a real
  cart before the change), more than one-time buyers pay. Target, from his image: exactly 15% off the one-time price,
  $16.15 / $33.15 / $58.65. Four automatic discounts on the product now, all ACTIVE, all combine with product, order and
  shipping discounts:
    one-time only:      "BATH SOAK — 3 bags for $39" 1550557151341, $6.00 off each bag from 3 bags
                        "BATH SOAK — 6 bags for $69" 1550557184109, $7.50 off each bag from 6 bags
    subscription only,  "BATH SOAK — 3 bags on subscription for $33.15" 1550562099309, $5.10 off each bag from 3 bags
    every payment:      "BATH SOAK — 6 bags on subscription for $58.65" 1550562132077, $38.25 off the bags together from 6
  TRIED AND UNDONE the same hour: the two one-time discounts as percentages that also covered subscriptions (31.58% /
  39.47%). Shopify keeps four decimals and rounds per bag, so 6 bags came to $69.06 (its own draft-order calculation).
  It was live for about 15 minutes; no order was placed in that time as far as this session can tell (not checked).
- Checked: Shopify's draft-order calculation gives $19.00 / $39.00 / $69.00 for one-time carts after the change. The page
  offline shows $16.15, $33.15 ("$11.05 a bag instead of $13.00.") and $58.65 ("$9.78 a bag instead of $11.50."), no
  frequency buttons, no errors. The subscription totals in a real cart: see the end of this file.
- NOT CHECKED, his to test with one real order: that Subi keeps the quantity discount on the second delivery. The
  discounts are set to apply to every payment; whether the renewal Subi bills carries them is Subi's side.

## 2026-12-01, third pass: "Variants should be the scents, not the amount of bags ... you just add the exact number"

THIS REPLACES THE ORDER SHAPE OF THE SECOND PASS BELOW (variants by bag count, scents as a line property): that was wrong.
- productSet on Product 15535518187629: option "Scent", three variants at $19.00, compare-at $38.00, 250 g, not tracked,
  each with its own picture: Unwind (Sandalwood) 68324589535341, Be here (Eucalyptus) 68324589568109, Drift off (Lavender)
  68324589600877. The three bag-count variants (68324129800301 / ...833069 / ...865837) are gone.
- The page adds exactly the bags picked, one cart line per scent with its quantity. Nothing else.
- The 3-bag and 6-bag prices come from two automatic discounts on the product (the page says $39 and $69, and three bags
  at $19 are $57): "BATH SOAK — 3 bags for $39" = DiscountAutomaticNode 1550557151341 ($6.00 off each bag from 3 bags) and
  "BATH SOAK — 6 bags for $69" = 1550557184109 ($7.50 off each bag from 6 bags). Both ACTIVE, combine with product, order
  and shipping discounts, one-time purchases. Other quantities follow the same rule (4 bags $52, 5 bags $65, 7 bags $80.50).
- Prices are Shopify's: the build writes the bag's price and compare-at price from the store, and the page reads them
  again at every view (matched by variant id) and repaints the tiles. The tiles show price, n x compare-at, and the
  percentage worked out from the two: $19 was $38 (50% off), $39 was $114 (65% off), $69 was $228 (69% off). The cart
  drawer shows the same numbers. What the page cannot read from the store is the two discounts: if they change, OFF in
  pdp.src.html has to change with them.
- Deploys: js from raw @ d56e575 + pageUpdate 17:47Z (key bs3-d56e575, the scents as variants); js from raw @ 899101f +
  pageUpdate 17:52Z (key bs4-899101f, prices from the store).
- Checked live with real carts, each cleared after (drawer-check.js): 3 bags, one of each = three lines at $13.00, total
  $39.00; 6 bags (3 + 2 + 1) = $34.50 + $23.00 + $11.50, total $69.00 (the two discounts do not stack); 1 bag = $19.00.
  The cart drawer opened each time with the lines, their pictures, "You save", the Shop Pay banner and the fast-pay
  button, and Shopify's product_added_to_cart event went out.

## 2026-12-01, second pass: "Create the product and drop the formula issues, the info is correct. Deploy"

- productSet: "Maison Croyez Magnesium Bath Soak" = Product 15535518187629, handle maison-croyez-magnesium-bath-soak, status
  UNLISTED, vendor Maison Croyez, type Bath Soak, tag bath-soak, not tracked (sells without stock counts), one picture
  (mc-bs-product.webp, the three bags). Option "Bags": 1 Bag 68324129800301 ($19, compare $38, 250 g), 3 Bags
  68324129833069 ($39, compare $78, 750 g), 6 Bags 68324129865837 ($69, compare $138, 1500 g). The weights are the flakes
  only; the packed weight is his to set. Published to the Online Store publication 22952280173.
- Order shape: ONE line, the variant for the picked size (its price is the bundle price), with the picked scents as a line
  property, e.g. Scents: "Unwind x1 + Be here x1 + Drift off x1" (with the multiplication sign), the way the supply page
  sends its scents. Whoever packs the order reads the scents from that line. No discount is involved.
- No subscription: Shopify selling plans made from here would belong to no subscription app, so nobody would bill the
  renewals. The 15% plan (every 30 / 45 / 60 days) has to be created in Subi on this product; its three plan ids then go
  into ids.json ("plans": {"30": id, "45": id, "60": id}) and step 3 shows again. Until then the page is one-time only:
  step 3 hidden, labels "Step N of 2", the subscription question hidden.
- The strip "Test page | not on sale yet ..." is gone (he confirmed the formula and the other facts).
- fileUpdate css 47241000779885 and js 47241000812653 from raw @ d4b36e5, pageUpdate Page 165018435693 at 16:57Z, key
  bs2-d4b36e5. The live body is page-body.html.
- The store's shipping: a free rate with no minimum exists ("USPS Priority Package + 24h Processing", $0), so "Free
  shipping" holds for a $19 order; two paid rates are offered next to it ($4.95, $14.95).

Checked live (check.js with LIVE=1, drawer-check.js; shots/): the page renders inside the theme on phone and desktop with
no errors, no broken pictures and no sideways scroll; two steps; three picks enable the button; A REAL ADD TO CART WORKED:
the store answered 200, the cart held one line "Maison Croyez Magnesium Bath Soak - 3 Bags", $39.00, with the scents and
the picture; the cart drawer opened full screen with that line ($39.00, was $78.00, "You save $39.00"), Shopify's Shop Pay
banner and fast-pay button, and Shopify's product_added_to_cart event went out. The cart was cleared. Not done: a paid
test order (his own checkout) and the checkout page itself, which this session's network cannot open.

Seen in the drawer with a soak-only cart: the review quote is the diffuser's and the third promise reads "Lifetime
Warranty", which is the diffuser's. Both are drawer settings for every cart; told to him.

To change the page later: `python3 ../build.py && python3 build-deploy.py <key>`, commit, push, fileUpdate the two
GenericFiles from raw @ the new commit, pageUpdate the body. To stop selling: set the product to DRAFT, or unpublish the
page (Page 165018435693).

## 2026-12-01, first pass: "Add founder's note, add shipping and returns same as diffusers and deploy!"

- fileCreate, 24 files from raw.githubusercontent @ e2a6e5a, all served from https://maisoncroyez.com/cdn/shop/files/:
  the 22 pictures as mc-bs-<name> (MediaImage 47241000058989 ... 47241000747117, names in files.json), mc-bs.css =
  GenericFile 47241000779885, mc-bs-app.js = GenericFile 47241000812653. Fonts are the kits page's files (mc-dkr-f-*).
- pageCreate: Page 165018435693, handle bath-soak, title "Magnesium Bath Soak", published, seo.hidden = 1 (the page carries
  noindex). At that point there was no product, so the button only said "Not on sale yet" and a strip named the stand-ins.

## Subscription totals in a real cart (fourth pass): NOT confirmed by this session
After the four discounts were in place, every cart request from this session and from the GitHub runner
(cart-drawer-check run 2, lp-factory/theme/cart-drawer/checks/soak-sub.txt) was answered 429 by the store's bot check, which
was not worked around. Expected by the settings: 1 bag $16.15, 3 bags $33.15, 6 bags $58.65 on the plan. The owner's check
on his phone: pick 3 bags, Subscribe, and read the cart drawer.
