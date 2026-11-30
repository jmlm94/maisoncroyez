# Bath soak reference pack for Higgsfield (2026-11-30)

Owner: "Assuming it's 250gr can we create a guide with carousel/grid of images as well as the product info I can use on
higgsfield as a reference to build some drama Ads with the product?"

Artifact "Bath Soak Reference": https://claude.ai/artifact/LWUqs62stRVWJWhVifhfkX (not watched; he replies in chat).

- `make-pack.py` (Pillow) builds everything from pictures already in the repo (pages/bath-soak/img and ads/bath-soak/img);
  nothing new was generated and no Higgsfield credit was spent.
  - `sheets/` four 16:9 product sheets, 2048 x 1152, no text added: sheet-unwind / sheet-be-here / sheet-drift-off (front
    large, then with its ingredient, on a tub, being poured, the flakes) and sheet-range (the three fronts, and the three
    on a tub ledge with a hand for size). Higgsfield's drama ads flow builds each prop from one such sheet.
  - `refs/` the 16 single pictures as JPEG, long side 1600 (not committed: rebuild with make-pack.py).
  - `web/` small copies for the page.
- `guide.src.html` -> `python3 build.py` -> `bath-soak-reference.html` (pictures inlined; the grid and its captions come
  from the list in make-pack.py). Sections: product sheets (slide sideways), single pictures, product facts, text to
  paste (the product per scent, rules for the pouch, how she uses it, what the ad can and cannot say; each with a copy
  button), where the drama starts (pain points and quotes from his research of 2026-11-18), not decided yet, steps.
- Facts used: the label as on the brand board's row 1 pouch (colours #A9512F / #2F5D4B / #5A4694, cream #F9F6EE print);
  250 g is his assumption; "about 14 x 21 cm" is my estimate for a 250 g stand-up pouch; claims rule from his research.
- Checked at 390 and 1280: no sideways scroll, 20 pictures and none broken, the scent switch rewrites the product text.
- Open: grams per bath, weight on the label, the back of the pouch, price, pouch or sachets, final scent names. Three of
  the older pictures (pages/bath-soak/img/soak-pour, how-pour, night scenes) show the pouch larger than a 250 g pouch
  would be and are left out of the pack.
