# Diffuser static ads (12)

Nothing here is uploaded to Meta. Review page: artifact "Diffuser Ads", https://claude.ai/artifact/2oqfh6i9TPRZuwtRknNd32 (`gallery.html`; not watched, he replies in chat).

## Version 1, 2026-12-01

Owner, after getting the bath soak ads back: "If you had to create 12 for the diffusers, how would you do them?", then
"Let's create them! Don't show prices. Yes add gift angles please. Drop the dates please. you can do a whole home
without putting the price".

Rules that follow from that and from the bath soak rounds:
- No price, no date, no deadline on any image or caption (`make-ads.js` fails an ad that shows a `$` amount).
- Every ad has its own layout, names the product ("waterless scent diffuser"), shows the diffuser and has a button.
- Real photos only: the shoot in `pages/diffuser-kits-rebrand/gallery/hd` (1600 px, upscaled 1.4x for a full-height
  crop), `gallery/shoot-full/shoot-19.webp` (the entry table, as on the kits page) and `_DSC6262.jpg` (the scent box
  flat lay). Nothing generated.
- Reviews are the ones on the kits page, word for word (customer survey and verified purchases). Facts are the page's:
  about ten minutes, up to 600 sq ft, 15+ days from a 100 ml bottle, timer 1 / 3 / 6 / 12 hours, no flame / water /
  heat, a free 100 ml scent with every diffuser, free shipping, 30-day money back, lifetime warranty, 4.7 | 124 reviews.
- Copy rules (cold-traffic-copy, Maison pack): gifts before discounts, no hotel wording, no medical claim, no em dash.

| Ad | Audience | Hook | Photo | Layout | Button |
|---|---|---|---|---|---|
| 01 after work | switch off | The first 10 minutes after work decide your evening. | shoot-19 | headline over the wall | Shop the diffuser kit |
| 02 candle | switch off | Did I blow out the candle? | shoot-01 | question on a dark photo, four checks in a card | Try it tonight |
| 03 sleep review | switch off | "I can go to sleep with it on in our bedroom and feel safe." | shoot-08 | review card under the photo | Shop now |
| 04 versus | candle and plug-in users | A candle scents the corner it sits in. | shoot-13 | two columns | Make the switch |
| 05 pour press | candle and plug-in users | Pour. Press. Exhale. | shoot-02, 01, 12 | three rows | Start tonight |
| 06 speaker | hosts | Guests ask what it is. Most think it's a speaker. | shoot-10 | callout pointing at the diffuser | Shop the kit |
| 07 visitors review | hosts | "Visitors always comment on how wonderful my house smells." | shoot-16 | review on a dark block | Shop the kit |
| 08 whole home | hosts | One for the living room. One for the bedroom. One for the kitchen. | shoot-18, 11, 03 | three tall photos | Shop the whole-home kit |
| 09 first scent | the offer | Your first scent is on us. | shoot-14 | photo and four checks | Get the kit |
| 10 scents | the offer | Which one smells like your home? | _DSC6262 + shoot-14 | the seven scents by what they smell like | Pick your free scent |
| 11 gift mom | gift | The gift she'll use every evening. | shoot-05 | indigo block, review on the photo | Gift the kit |
| 12 gift candles | gift | She has enough candles. | shoot-15 | review in a round sticker | Gift the kit |

No narrative reference was used: the 2026 Meta account's ads of the last 90 days are all creator videos (Nana, Adriana,
Patricia), with no static ad to copy a structure from.

Told to the owner: 04's left column describes candles and plug-ins in general; 08's middle photo is the dim corner from
the shoot used as the bedroom; 12's review says "Xmas gifts" (the buyer's words); the people in the photos are the
models from the shoot, not customers, while the quotes are customers'.

Files: `ads.json` (copy and captions); `make-ads.js` -> `out/diffuser-ad-<id>.jpg` (1792 x 2240; it checks that no
text leaves the frame, the product is named, there is a button, no price, no em dash); `build-gallery.py` ->
`gallery.html` and `captions.md`. Fonts are the bath soak folder's.

## Version 1.1, 2026-12-01

Owner: "change everything that sayw waterless scent diffuser for maison croyez home diffuser & organic scents. also make
the button colors go different, like green. something that stands out!"
- The product line on every ad is "Maison Croyez home diffuser & organic scents" (the pill beside the logo; on 03 and 07
  the line beside the button reads "Maison Croyez / home diffuser & organic scents"). 06's callout says "It's a home
  diffuser." The captions say "home diffuser" wherever they said "scent diffuser". The rules above that say "waterless
  scent diffuser" describe version 1.
- Every button is the same green (#2FD673) with dark text, in place of indigo, cream and black.
- "Organic scents" is his wording; the kits page already says "100% organic ingredients in every bottle".

## Version 1.2, 2026-12-01

Owner, on the black pill beside the logo: "I need this to be in another format, maybe part of the title or something,
don't like it this way, if not just add the word diffuser somewhere in the headlines or subscriptions, even if you need
to change anything. Green more greener and white font please".
- The pill is gone from every ad. The product is named inside each ad's own copy instead: the sub line under the
  headline (01, 02, 04, 08, 09, 10, 11, 12), the line under "Press." (05), the callout (06), the name line beside the
  button (03, 07). Every ad says "Maison Croyez home diffuser"; "organic scent(s)" is on 01, 03, 04, 05, 06, 07, 08, 09,
  10 and 11. `make-ads.js` fails an ad that does not say "Maison Croyez home diffuser".
- Buttons: a deeper green (#0E9F45) with white text.
- Do not bring back a mono uppercase pill for the product name.
