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
