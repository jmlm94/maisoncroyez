# QA, 2026-12-15: the kits page PREVIEW against the new offer

Owner: "Run QA test to see if everything on the page is congruent to the offer pls." Preview only (artifact version 39);
the live page still sells the old kit.

The offer checked against: 1, 2 or 3 diffusers FREE with two scents each every 60 days at $39.95 a scent ($79.90 /
$159.80 / $239.70), or one diffuser + one scent once for $109.90 ($69.95 + $39.95). Cancel any time: before 60 days a
return label is sent and everything comes back; after 60 days it is theirs, cancelled at once.

## Passed (kits-offer-qa.js, built preview at 390 px, plus a read of every block of text)
- For each of the four options the amount is the same on the button, in the sticky bar, in the step 2 cost line and in
  "When am I charged?"; the tiles show FREE, the right number of required scents and SAVE = $69.95 x diffusers; exactly
  one option is selected; the plan's list hides for the one-time purchase.
- Scent count follows the option (2 / 4 / 6 / 1), trims when the option gets smaller, best sellers fill any number, the
  button fills empty slots, no script errors.
- No text left about free scents, a first scent that is free, refill prices, $29.95, 25%, 30 / 90 day plans, the old kit
  prices, "under $2 an evening", three steps. (The two "refills" left are about candles and plug-ins, and a customer's
  own words.)

## Fixed in this pass
- Subscription FAQ: "Prefer no plan?" -> "Prefer no subscription?" (the one-time row says "No subscription required").
- One-time purchase, step 2 cost line: it said "1 scent: $39.95." next to a $109.90 button; now "Your diffuser is
  $69.95: $109.90 in all."

## Not congruent yet: his decisions
1. Bottle life against the 60 days. The page says a bottle lasts "15+ days" (five places, and gallery pictures 5 and 7)
   and "about 15 to 21 days on the everyday setting" (FAQ). Two bottles per diffuser are then 30 to 42 days of everyday
   use, and the next delivery is on day 60.
2. The 30-day refund against the 60-day rule. The button, the guarantee card, the guarantee section, the shipping
   answer and two FAQ answers promise a full refund within 30 days. The plan rule says "before 60 days you send your
   kit back". Nothing says whether day 31 to 60 refunds anything.
3. "Most popular" on the 2-diffuser tile is the old kit's fact; nothing has been sold on the new offer.
4. The top strip says the diffusers are "completely FREE"; a cancel before day 60 means sending them back.

## Outside the page, wrong for the new offer the day it goes live
- The cart drawer: "Includes N Free Scents on your order", "free with your kit", "Pick your free scent", "Then $29.95
  every 30 days for your refills".
- The store: the kit product ($89 / $139 / $189), the free-scent discounts, the $29.95 plans; no $69.95 diffuser, no
  60-day plan, no discount that makes the diffuser free.
- The 12 diffuser ads of 2026-12-01: nine say a scent is free (01, 02, 04, 06, 08, 09, 10, 11, 12, on the image or in
  the caption); 09 "Your first scent is on us" is the whole ad.
- The refund policy page (the 60-day rule is not in it) and any other page that states the kit offer.

## Not about the offer
- FAQ "Someone at home has allergies": "the oils are hypoallergenic" is on the list of claims nobody has confirmed.
