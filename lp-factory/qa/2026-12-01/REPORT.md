# QA, 2026-12-01: /pages/diffuser-kits-2 and /pages/bath-soak, and the cart drawer

Owner: "run a QA test if possible on each page ... Verify that all the logic is working when adding products, that they
look ok in the drawer ... going to checkout that absolutely all discounts and logic is being applied. Delete the xtra
diffuser option on the drawer. The drawer should be the exact same for everything on the site. You can also remove the
one or more of the items.... message on the drawer since it's on the checkout as well."

## What limited the test
Shopify's bot check let about one real-cart test through at a time from this session, then answered 429 to cart requests
and page loads for several minutes, and showed "Your connection needs to be verified" on /checkout. It was not worked
around. So: some carts were tested for real, the rest with Shopify's own price calculation (draftOrderCalculate, which
applies the store's automatic discounts but cannot hold a subscription plan). The checkout page itself was not read.

## Real carts (the page's own buttons, a real cart, the drawer read back)
| What | Cart total | Discount Shopify applied | Drawer |
|---|---|---|---|
| Bath soak, 3 bags one-time (1+1+1), on the copy | $39.00 | "BATH SOAK — 3 bags for $39", $6.00 off each | opens full screen, 3 lines at $13.00 (was $38.00), "You save $75.00", Checkout $39.00 |
| Bath soak, 3 bags subscription (1+1+1), live theme | $33.15 | "BATH SOAK — 3 bags on subscription for $33.15", $5.10 off each | 3 lines at $11.05, "Every 30 days", Checkout $33.15 |
| Bath soak, 1 bag subscription (cart filled directly), live theme | $16.15 | the plan's 15% | Checkout $16.15 |
| Kit, 1 diffuser + Golden Blossom, refills every 30 days, on the copy | $89.00 | scent $0.00 today on the plan | kit first, scent FREE (was $39.95), "Refills every 30 days, $29.95", "Then $29.95 every 30 days for your refills", Checkout $89.00, no offer, notice hidden |

Earlier in the project (2026-11-30 and 12-01, real carts): bath soak one-time 1 / 3 / 6 bags = $19 / $39 / $69; the kit's
drawer steps (one more diffuser, pick the free scent, one less, remove the kit) on the first version of this drawer.

## Shopify's own calculation (one-time carts, automatic discounts on)
| Cart | Total | Discounts |
|---|---|---|
| 1-diffuser kit + 1 scent | $89.00 | FREE SCENT — Diffuser Kit (1 Diffuser), $39.95 |
| 2-diffuser kit + 2 different scents | $139.00 | FREE SCENTS — Diffuser Kit (2 Diffusers), $79.90 |
| 2-diffuser kit + 2 of the same scent | $139.00 | same |
| 3-diffuser kit + 3 different scents | $189.00 | FREE SCENTS — Diffuser Kit (3 Diffusers), $119.85 |
| 3-diffuser kit + 3 of the same scent | $189.00 | same |
| 2-diffuser kit + 2 scents + 3 bath soak bags | $178.00 | both discounts together ($139 + $39) |
| 1-diffuser kit + 1 scent + 6 bath soak bags (3+2+1) | $158.00 | both discounts together ($89 + $69) |
| 2-diffuser kit + only 1 scent | $178.95 | none: the scents turn free once both are in the cart (the drawer shows "Pick your free scent" in that state) |
Shipping $0.00 in every case.

## NOT verified
- Bath soak, 6 bags on subscription in a real cart. Expected $58.65: 6 x $16.15 = $96.90 less the fixed $38.25 of
  "BATH SOAK — 6 bags on subscription for $58.65". Its 3-bag sibling applied correctly in a real cart.
- Kits with 2 and 3 diffusers on a refill plan in a real cart today (verified 11-30 on the first drawer; the 1-diffuser
  refill cart passed today).
- Changing the kit inside the NEW drawer file with a real cart (plus, free-scent slot, minus). That code is unchanged
  from the version tested 11-30; the new file was rendered offline for those carts (no offer, slot shown when a scent is
  missing, no errors).
- The checkout page (totals as Shopify shows them, the subscription terms). The cart totals above are what Shopify
  hands to checkout.
- Whether Subi keeps the quantity discount on the second bath soak delivery (needs one real order).

## The drawer change
cart-drawer.liquid at commit 31c0dbb (md5 2a6d0938…):
- Gone: the "one more diffuser" offer ("+ Add Diffuser / $50"), the "Three rooms covered" band, and the "Add a kit"
  band on scent-only carts, with their settings and styles.
- Hidden: #shopify-buyer-consent, the notice Shopify adds under the fast-pay buttons for a cart with a subscription
  ("One or more of the items in your cart is a deferred, subscription, or recurring purchase..."). Shopify's checkout shows it.
- Still depends on the cart: "Pick your free scent" (only when a kit has fewer scents than diffusers; without it those
  scents are charged), the "Add a scent" list under a diffuser or scent cart, the kit line's plus and minus (they change
  the number of diffusers), and the refill line in the pay bar.
It is on the unpublished copy "MaisonCroyez — Drawer without offer (Claude)" (189820076141) = the live theme as of
19:07Z + this one file. NOT live: the live theme cannot be written from here and the tool cannot publish a copy; the
owner publishes it (Online Store, Themes, Publish).

Scripts: lib.js, soak.js, kits.js (real carts; THEME=<id> previews an unpublished theme), payload.js (what each page
sends, cart calls simulated; not run to the end, the page loads were refused).
