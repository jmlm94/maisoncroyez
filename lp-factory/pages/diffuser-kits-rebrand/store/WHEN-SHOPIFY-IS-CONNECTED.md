# To do when the owner connects the Maison Croyez store again

Owner, 2026-12-15, after the QA of the new-offer preview: "fix drawer too, drop 2 and 3 AND update refund policy. Just
keep this in mind when i connect you to shopify."

The Shopify connector was signed into Carbinox on 2026-12-15 (checked with `{shop{name}}`). Nothing below is started.
Confirm the store is Maison Croyez before any write, as always.

## 1. Fix the cart drawer for the new offer (his: "fix drawer too")
Source: lp-factory/theme/cart-drawer/cart-drawer.liquid. Live theme since 2026-12-01: "MaisonCroyez — Drawer without
offer (Claude)" (189820076141). What is wrong for the new offer:
- Kit line note "Includes N Free Scent(s) on your order." and the scent line note "100ml, free with your kit."
- The "Pick your free scent" slot and its line "Once picked, your scents are free and your total drops to $X."
- The pay bar's "Then $29.95 every 30 days for your refills."
- The logic that counts free scents per diffuser. In the new offer the DIFFUSER is the free thing and the scents are paid
  ($39.95 each, two per diffuser, every 60 days).
It depends on how the store carries the offer (which product is the $69.95 diffuser, which plan, which discount), so it
is written once that exists. The drawer cannot be written to the live theme from here: copy the theme, change the file,
he publishes (as on 2026-11-30 and 12-01).

## 2 and 3. Dropped by him ("drop 2 and 3")
My list had: 2 = the store setup (a $69.95 diffuser, the 60-day plan, the discount that makes the diffuser free),
3 = the 12 diffuser ads of 2026-12-01 that say a scent is free. He told me to drop both. Not mine to do unless he asks.
The page cannot sell the new offer until the store side of 2 exists, whoever builds it.

## 4. Update the refund policy (his: "update refund policy")
Draft: lp-factory/pages/diffuser-kits-rebrand/store/refund-policy-draft.md. The rule, his words of 2026-12-15: "if they
do it before 30 days we can give them full refund but if its between 30 and 60, they need to return and we just cancel";
after 60 days "we cancel right away no questions asked" and the diffuser is theirs.
The CURRENT policy (read from the public page 2026-12-15) also contradicts the kits page in three places; he has to say
which side is right before the policy is rewritten:
- opened scents: policy "final sale and cannot be returned or refunded"; page "refund everything, even if you've tried
  the scents"
- return shipping: policy "arranged and paid by the customer"; page "we send a prepaid label"
- warranty: policy "One-Year Limited Warranty"; page "Lifetime warranty" / "covered for life"

## His answers to the four QA questions (2026-12-15)
1. Bottle life: "NP, still say they last 15+ days." Nothing changes.
2. Refund: full refund in the first 30 days; day 31 to 60 they return everything and we cancel, no refund; after 60 days
   it is theirs. In the preview since artifact version 40.
3. "Most popular" on the 2-diffuser tile stays.
4. "Completely FREE" in the top strip stays.

## 2026-12-15, later: he reconnected Shopify; it reads "Maison Croyez" (patshion.myshopify.com)
Read only, nothing written. What the store has today:
- Live theme still "MaisonCroyez — Drawer without offer (Claude)" (189820076141), cart-drawer.liquid md5 2a6d0938….
- Kits page 163782164589 unchanged since 2026-12-01 (old offer).
- The seven scents are $39.95 (compare-at $49.95).
- Subi group "04/10 Sub for Offer #2 and #3": plans every 30 / 60 / 90 days take $39.95 off the FIRST order (scent free)
  and $10 off after it ($29.95). So the existing 60-day plan does not fit the new offer (scents paid at $39.95 every
  time); a new plan with no discount is needed, in Subi, his to create.
- No $69.95 diffuser: "Maison Croyez — Home Scent Diffuser" (8153621921901) is ACTIVE at $89.95.
- No discount that makes a diffuser free. The four old "FREE SCENT(S) — Diffuser Kit…" discounts are still active.
- Refund policy last changed 2026-07-28. Backup of its HTML: refund-policy-live-2026-12-15.html. Ready to publish at
  launch: refund-policy-with-free-diffuser.html (the live text plus his rule as one new section before the warranty;
  my 14-day charge line is NOT in it). Not published now: scent pages already sell a 60-day plan, so the section would
  promise a free diffuser that no page gives yet.

## 2026-12-15, evening: "Changes on Subi are done, check. Change the prices on Shopify for the diffusers too"
- Subi: the group "04/10 Sub for Offer #2 and #3" (5188911213, seven scents) now has ONE plan: 7883882605, renamed
  "Every 60 days" (60 days, 0% off, so $39.95 every time). It is the id that used to be the 90-day plan. Plans
  7883817069 (30) and 7883849837 (60) no longer exist.
- Price: "Maison Croyez — Home Scent Diffuser" (8153621921901, variant 45450822778989) changed from $89.95 to $69.95 by
  me, at his request. Nothing else repriced (Diffuser Special Bundles 7936904855661 and the kit product 15507003506797
  are as they were).
- BROKEN LIVE since his Subi edit: pages that still send the deleted plan ids. Real-cart test on /pages/diffuser-kits-2:
  30-day (the default) and 60-day choices answer 422 "Cannot apply selling plan to variant" (the page says "Something
  went wrong adding to your cart"); the 90-day choice adds on the new 60-day plan at $128.95 instead of $89; one-time
  works. Same ids and a 30-day default in the live scripts of /pages/supply (sp10), /pages/diffuser-kits (dk13) and
  /pages/living-room-bedroom-bundle (lb6); those three were not cart-tested.
- Traffic, last 7 days (ShopifyQL, landing page): /pages/diffuser-kits 10 sessions; the other three under 8.
- Bath soak plan 8146026605 is intact.
- New-offer cart, as the store now stands: scents on plan 7883882605 + diffuser variant 45450822778989 ($69.95). Still
  missing: the discount that makes the diffuser free with two scents on the plan. Not created; waiting for his go.

## 2026-12-15, 20:2x–20:45 UTC: NEW OFFER LIVE ("Yes, do it all and deploy")
- Discount: DiscountAutomaticNode 1554132107373 "FREE DIFFUSER with your scents": buy 2 of the seven scent products on
  subscription (isSubscription true, isOneTimePurchase false), get 1 x diffuser variant 45450822778989 100% off,
  usesPerOrderLimit 3, combines with product / order / shipping discounts, active from 2026-12-15. TRAP (see
  pages/diffuser-kits/README.md): any later update of customerBuys must send both flags again.
- Real carts on the live store (qa/2026-12-15/cart-totals.py): 2 scents + 1 diffuser $79.90; 4 + 2 $159.80; 6 + 3
  $239.70; one-time 1 scent + 1 diffuser $109.90, no discount.
- Page: store build dkr24-3837d2ac from commit 834f68ba (css GenericFile 47043376742509, js 47043376775277, six new
  MediaImages 47657993601133…47657993764973: mc-dkr-g3-00/02/06.webp, mc-dkr-cut-one/two/three.webp), pageUpdate
  163782164589 at 20:37:02Z. The HOLD file and guard are gone. ids.json now holds the diffuser, the plan and the discount.
  The store minifies files it serves from /cdn/shop/files, so a byte comparison with the built file never matches;
  check for a string instead.
- Tested before the switch inside the real theme with the built files swapped in by the browser
  (qa/2026-12-15/pre-deploy-in-theme.js): 2 diffusers -> cart $159.80, the LIVE drawer opens and reads: diffuser line
  FREE (was $139.90), scent lines "Refills every 60 days, $39.95", subtotal $299.70 -> $159.80, "Then $159.80 every 60
  days for your refills. Cancel any time." So the live drawer needs no change for this offer: its old free-scent texts
  only show for the old kit product, which no page sells now. No theme copy was made.
- After the switch: the live page serves dkr24, the nine gallery pictures and three cut-outs load, option 1 reads
  $79.90 everywhere. The click-to-cart on the deployed page could not be repeated: the store's bot check answered 429
  to this session's cart and page requests from then on. Not worked around.
- Redirects: pages supply (163021881453), diffuser-kits (161846919277) and living-room-bedroom-bundle (161848623213)
  unpublished; /pages/supply and /pages/living-room-bedroom-bundle -> /pages/diffuser-kits-2 created (619294687341,
  619294720109); /pages/diffuser-kits already had one (616441020525). All three answer 301.
- Refund policy: NOT changed. shopPolicyUpdate was refused ("Required access: write_legal_policies"). The owner has to
  paste the section himself: Settings > Policies. Text in refund-policy-with-free-diffuser.html.
- Left as they were: the old kit product 15507003506797 and the four "FREE SCENT(S)" discounts; Diffuser Special
  Bundles prices; the 12 diffuser ads (nine still say a scent is free).

## 2026-12-15, ~21:00 UTC: "delete all right? push the policy change come on"
- Deleted at his word: Product 15507003506797 (the old "Maison Croyez Diffuser Kits", $89 / $139 / $189; its URL now
  answers 404) and four automatic discounts: 1547759452269, 1547759485037, 1547759517805 ("FREE SCENT(S) — Diffuser
  Kit (N)") and 1535552684141 ("FREE SCENT — Diffuser Kits (no subscription)", which belonged to the OTHER old kit
  product 8245945434221; no live page or script names that product, checked on 14 URLs). Product 8245945434221 itself
  was not named by him and is still there, UNLISTED.
- Checked before: the live drawer guards every use of its kit_product setting with "kit != blank". After: home page
  renders, no Liquid error, and the empty drawer no longer says "From $89, first scents free" (that line needed the kit).
  Carts after the deletion: 4 scents on the plan + 2 diffusers $159.80; one-time $109.90.
- Refund policy: second try, same refusal ("Access denied for shopPolicyUpdate field. Required access:
  write_legal_policies access scope"). The connector does not hold that permission; only he can paste it.
- ids.json "old" still lists the three deleted kit variant ids (the page only uses them to clear leftovers; harmless).
