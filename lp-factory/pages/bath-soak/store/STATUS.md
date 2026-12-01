# Deploy log: the bath soak page -> /pages/bath-soak (hidden from search, linked from nowhere)

Store confirmed by name before every write: Maison Croyez (maisoncroyez.com).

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
