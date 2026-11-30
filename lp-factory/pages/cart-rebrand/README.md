# Cart drawer in the new brand (proposal, 2026-11-27)

Owner: "Could you also design the whole cart drawer and completely eliminate the one that's present now please? make
sure it has branding, many CRO elements (check other brands) and ultimately with all connections to the products pixel
and whatnot. Let's do an artifact first before deployment."

Artifact only; nothing here is on the store. Source: cart.src.html -> `python3 build.py` -> cart-drawer.html (pictures
inlined from img/, icons from icons/ and ../diffuser-kits-rebrand/icons, the build stops on a middle dot).

## What the store has today (read 2026-11-27, theme copy 189629628525)
- The theme's own cart drawer (Impact, sections/cart-drawer.liquid, cart_type "drawer"), free shipping bar off, no
  recommended products set, title text "WANT MORE? GET 25% OFF ON OUR COLLECTION:" unused.
- App embeds in the theme: Klaviyo, Subi, Postscript, One Click Upsell, Gorgias, Triple Whale.
- Kit product 15507003506797: 1 / 2 / 3 diffusers at $89 / $159 (compare $178) / $239 (compare $267). Three automatic
  discounts make N scents free with the N-diffuser kit.
- The seven scent products are $39.95 and share one refill group (SellingPlanGroup 5188911213, every 30 / 60 / 90 days):
  $39.95 off the first payment, then $10 off ($29.95). So ANY scent bought with a refill plan is $0 today, kit or not.
  The proposal therefore offers refills only when a kit is in the cart, and only on the kit's free scents. Put to him.

## What the drawer does (the artifact works: sizes, plus / minus, add, remove, refills, four example carts)
Top to bottom: kit size as three steps with the next saving ($70 for the second diffuser, $80 for the third); lines with
FREE and the struck price; a slot to pick the free scent when a diffuser has none yet; refills (never preselected; price,
email before each charge, cancel); "Add a scent" from this year's most common pairs (Euphoric + Midnight 62 orders,
Golden + Midnight 51) then best sellers; one real quote and "4.7 | 124 reviews"; free shipping from Miami, 30 days or
every dollar back, lifetime warranty; a pay bar that stays on screen (subtotal, saved, free shipping, the total in the
button, the Shop Pay installments line). Scents-only carts get "add a kit and one of these scents is free". The empty
cart shows the two doors and three best sellers.
Left out: countdowns and low-stock lines (not true), a free shipping bar (every order ships free), a discount code box,
paid shipping protection.

## Other brands (cart-refs workflow, lp-factory/recon-cart, two runs)
One product added on a phone on each of nine sites. Drawers read: Flewd, Hey Hanni (UpCart), Mozi Wash, Primally Pure
(Rebuy). Cart pages without a drawer: AromaTech, Hotel Collection. Not read: Aroma360 (nothing to add on the product
it opened), Ketro (cart stayed empty), Pura (no product page opened). Sheet: lp-factory/recon-cart/sheet-drawers.jpg.
Common to the four drawers: a reward bar at the top, struck prices, products to add. Two put the total in the button,
two put a guarantee or rating by it, three have a discount code box, two add paid shipping protection.

## Checks
Scratchpad cart/test.js: totals for each example cart ($89.00 / $159.00 / $79.90), the slot after an upgrade, a third
scent charged at $39.95, the refill line ($59.90 every 30 days for 2), a kit added to a scents-only cart ($128.95, one
scent free), the empty cart, no sideways scroll at 390 and 1280, every button at least 40 px high, no script errors.

## Open, his to decide
Refills for scents-only carts; whether the kits page opens the drawer instead of going straight to checkout; fast-pay
buttons under the main button; sending /cart to the drawer; short scent names instead of the store's product titles.
Before any deploy: re-read the theme skill's Shop Pay Installments rules (the line must be Shopify's own component).

## Round 2 (2026-11-30, artifact version 2): his six comments on the artifact ("Add comment changes")
The threads were not sent to Claude, so they stay open on the page; he resolves them there.
1. On the three kit sizes: "Let's only include one diffuser instead of three options and change the narrative to something
   like: Living Room or Bedroom? Add one more diffuser for 25% OFF because you'll need it" -> one offer card at the top:
   "Living room or bedroom?" / "One diffuser covers up to 600 sq ft. Add one more for $70 instead of $89. It comes with
   its own free scent." and one dark button "Add one more diffuser | $70" ("One more room?" and $80 with two; a short
   "Three rooms covered" line with three). NOT "25% off": with today's kit prices the second diffuser is 21% off and the
   third 10%; 25% would need the two-diffuser kit at $155.75. Put to him under "Yours to decide".
   The kit line got a plus / minus for diffusers (1 to 3), since the size steps are gone.
2. On the kit line's small text: "3 bullet points, caps at the beginning of each" -> "1 Diffuser" / "1 Free Scent" /
   "Lifetime Warranty" as three bullets.
3. On the pay bar: "This needs to be 100% fixed scroll proof please." -> the drawer is now a panel of fixed height (640 px
   on a phone, 760 px on a desktop, less on a short screen); the header and the pay bar never move and the lines scroll
   between them, as the real drawer will. Before, the bar was only sticky inside a page-length drawer.
4. On the three promises: "Add Caps at the beginning of each" -> "Free Shipping from Miami" / "30 Days or Every Dollar
   Back" / "Lifetime Warranty" (read as capitals on each main word; the items already started with one).
5. On "Add a scent.": ": at the end." -> "Add a scent:" (and "Best sellers:" in the empty cart, same component).
6. On "Want these scents again?": "Delete this." -> the refills box is gone. A plan picked on the kits page still shows on
   its scent line and under the total. The refill question for scents-only carts is closed; the note that his plans make
   the first bottle free for anyone stays under "Yours to decide".
Checks (scratchpad cart/test.js): the offer adds the second diffuser and opens the free-scent slot; totals $89.00 /
$159.00 / $198.95 with a third scent / $239.00 with three; minus goes back; the pay bar's position is identical before
and after the lines are scrolled; no sideways scroll; every button at least 40 px; no script errors.
My rating for conversion, given to him the same day: 7.5 of 10 (see chat); what would raise it is in the chat too.

## Round 3 (2026-11-30, artifact version 3): refill carts ("Yes apply those three rules.")
He asked what happens when the scents come with a subscription. Finding: the refill plan itself takes $39.95 off the
first payment of every bottle on it, and the kit's automatic free-scent discount only covers one-time bottles. So in a
cart with refill scents, a plus on a scent line is another free bottle today, and a one-time scent added in the cart
gets the kit's unused free-scent discount (two free bottles for one diffuser). Read from the discount and plan
settings; NOT yet confirmed on a real cart, to do before any deploy.
Rules now in the proposal, when the cart has refill scents (a plan on the lines and a kit in the cart):
1. the scent quantity is locked ("Qty 1", no plus / minus); Remove stays and opens the free-scent slot again;
2. "Add a scent" is hidden;
3. "Add one more diffuser" stays; the slot says the free scent "comes on your refill plan, every N days" and the new
   line carries the plan. One diffuser less takes its refill scent with it, so scents always match diffusers.
Carts without refills are unchanged. Still open and his to change in Subi: the scent product pages let anyone pick
refills without a kit and get the first bottle free.
Checks (scratchpad cart/t3.js + test.js): refills example has no stepper on scent lines and no "Add a scent"; third
diffuser + its scent -> $239.00 today, "Then $89.85 every 30 days for your 3 refills"; minus -> back to $159.00 and
$59.90; removing a refill scent opens the slot; the no-refills cart still has the stepper and "Add a scent".

## Round 4 (2026-11-30, artifact version 4): "Add 1 2 3"
The three things I said would raise my conversion rating (7.5 -> about 8.5, my judgment, untested):
1. The kits page opens this drawer in place of going straight to checkout. In the proposal this is a line under "How it
   connects"; the kits page itself is not changed yet.
2. A round discount on the extra diffuser: "Add one more for 25% off: $66 instead of $89", button "Add one more
   diffuser | $66". This needs NEW KIT PRICES, used in the proposal and NOT on the store: 2 diffusers $155 (store: $159),
   3 diffusers $221 (store: $239). Each extra diffuser is then $66, 25.8% off $89, said as "25% off". Exactly 25% would be
   $155.75 / $222.50. His yes to the two numbers is needed; the deploy then changes the kit variants, the kits page and
   the home page's "How many rooms?" prices together.
3. Fast-pay buttons under the main button: "Shop Pay" and "Apple Pay" as plain stand-ins; on the store they are Shopify's
   own accelerated checkout buttons, which show only what the buyer's device supports.
The phone panel is 700 px high now (was 640) so the lines keep room above the taller pay bar (224 px).
Checks: totals $89.00 / $155.00 / $194.95 with a third scent / $221.00; refills example $155.00 then $59.90 every 30 days;
both fast-pay buttons 44 px high; all earlier checks still pass.
Left under "Yours to decide": the two kit prices, the refill plan on the scent pages (Subi), /cart to the drawer, short
scent names.

## Round 5, as built (2026-11-30)
Owner: "No to the proposal. Add comment changes. Deploy. […] Make it full size please." The kit prices stay $89 / $159 /
$239; the offer says "$70 instead of $89" (third: $80), button "+ Add Diffuser / $70 →". Five comments applied: Shopify
product title on the kit line, "Includes N Free Scent(s) on your order.", "100ml, free with your kit.", all seven scents
with "Smells like …", black add buttons. The real drawer is in lp-factory/theme/cart-drawer/ (see its README for where it
is live). Artifact https://claude.ai/artifact/4GR7yjavUhw3Yde7KX8nuk version 5. A second copy of the page was published by
mistake at https://claude.ai/artifact/RAkUs3gFqXXc5XVLfuZHA5 (same content).
