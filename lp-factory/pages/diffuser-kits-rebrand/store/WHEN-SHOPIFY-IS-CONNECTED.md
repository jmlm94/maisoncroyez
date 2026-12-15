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
