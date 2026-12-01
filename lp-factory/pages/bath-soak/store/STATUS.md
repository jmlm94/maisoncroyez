# Deploy log: the bath soak page -> hidden test page /pages/bath-soak

Owner, 2026-12-01: "Add founder's note, add shipping and returns same as diffusers and deploy!"
Store confirmed by name before the writes: Maison Croyez (maisoncroyez.com).

WHAT "DEPLOY" IS HERE: a hidden test page, the way the kits page started. There is NO bath soak product on the store
(checked: no product and no page with "soak", "magnesium" or "bath"), so nothing sells: the main button only says "Not on
sale yet. Nothing was added." No product, discount or subscription plan was created. The page still holds stand-ins (the
formula, the test results against Epsom salt, one bag = one bath, the prices and their compare-at prices), generated
pictures of a pouch that does not exist yet, and reviews of the diffuser. A strip at the top says so: "Test page | not on
sale yet. Prices, formula and test results are stand-ins."

Done in the store:
- fileCreate, 24 files from raw.githubusercontent @ e2a6e5a, all served from https://maisoncroyez.com/cdn/shop/files/:
  the 22 pictures as mc-bs-<name> (MediaImage 47241000058989 … 47241000747117, names in files.json), mc-bs.css =
  GenericFile 47241000779885, mc-bs-app.js = GenericFile 47241000812653. Fonts are the kits page's files (mc-dkr-f-*).
- pageCreate: Page 165018435693, handle bath-soak, title "Magnesium Bath Soak", published, seo.hidden = 1 (the page carries
  noindex and is linked from nowhere). Body = page-body.html, key bs1-e2a6e5a. URL: https://maisoncroyez.com/pages/bath-soak
- To change it later: `python3 ../build.py && python3 build-deploy.py <key>`, commit, push, fileUpdate the two GenericFiles
  from raw @ the new commit, pageUpdate the body. To take it down: unpublish or delete Page 165018435693.

Checked before and after (check.js; LIVE=1 reads the live page): status 200, the live body is page-body.html, the page sits
full width inside the theme (theme header and footer shown, the theme's announcement bar and page title hidden), DM Sans,
headline 23 / 34.5 px, the eight sections with the founder's note first, cards and scent rows equal, the sticky pill
scrolls to step 1 under the theme header, the button adds nothing, no script errors, no broken pictures, no sideways
scroll. Shots: shots/live-phone.png, shots/live-desktop.png.

Before this page can take an order: a real product with its variants and prices, the final formula and label text, real
test results or those lines removed, real photos of the pouch, a subscription plan for the 15%, and reviews of the soak.
