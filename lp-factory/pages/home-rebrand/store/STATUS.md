# New home page on the store
Owner, 2026-11-27: "Deploy the new home page please." (Shopify reconnected the same day; store confirmed as Maison Croyez
with get-shop-info before any write.)

## What is live
- Page https://maisoncroyez.com/pages/home-2 | Page gid://shopify/Page/164803412077 | title "Exhale the day" | key home1.
  Not linked from the menu. The store's front page "/" is unchanged (see below).
- The theme's header and footer stay. The theme's announcement bar is hidden on this page and the page's own bar shows.
- Build: `python3 ../build.py && python3 build-deploy.py <key>` -> mc-home.css, mc-home-app.js, page-body.html, files.json.

## Files in Shopify
- Styles: gid://shopify/GenericFile/47158470410349 -> mc-home_d0ac09a1-005c-476d-8722-e8803b478692.css
- Script: gid://shopify/GenericFile/47158474342509 -> mc-home-app_f34470c5-4798-4360-b62b-cac8c73edb36.js
  (Shopify added the ids to the names because Files already holds mc-home.css and mc-home-app.js from the October home
  test. Those two older files were not touched.)
- Video (generic files, served as video/mp4 with byte ranges): mc-home-hero-m.mp4 (…312045), mc-home-hero-d.mp4
  (…344813), mc-home-hero-m.webm (…377581).
- Pictures (MediaImage 47158470017133 … 47158470279277): mc-home-believe, -closing, -door-kits, -door-scents,
  -hero-poster-d, -hero-poster-m, -how-1, -how-2, -how-3 (.webp).
- Reused from the kits page: the fonts (mc-dkr-f-*), the scent boxes (mc-dkr-o-pick-*), the customer photos
  (mc-dkr-ugc-*), Patricia's photo (mc-dkr-o-patricia1.webp).

## To change the page later
build -> commit -> push -> fileUpdate the two generic files above with originalSource =
https://raw.githubusercontent.com/jmlm94/maisoncroyez/<commit>/lp-factory/pages/home-rebrand/store/<file> -> wait until
the CDN serves it -> pageUpdate with page-body.html only if the body changed -> edit the "run note" line in
.github/workflows/home2-shot.yml and push -> read shots/result.json.

## Live check (home2-shot, run 1)
Phone 390 and desktop 1440: status 200, no sideways scroll, 25 pictures and none broken, the hero video plays and the
pause button works, DM Sans and Roboto Mono loaded, h1 40 px / 84 px, section titles 32 px / 58 px, tiles the same size
(rooms 114x157 / 368x196, scents 85x152 / 279x115), no gap above the footer, no script errors.
The test browser has no H.264, so it played the WebM copy; phones and desktop browsers take the MP4.

## Theme copy for the front page (2026-11-27, owner: "Do it so i can set it up as the homempage pls")
- Live theme: "MaisonCroyez — Speed round 3 (Claude)" gid://shopify/OnlineStoreTheme/187241169005. Not changed. Its home
  page is the section mc-home (the October page, which loads the older mc-home.css and mc-home-app.js from Files).
- Copy: "MaisonCroyez — New home page (Claude)" gid://shopify/OnlineStoreTheme/189629628525, unpublished. Two files differ
  from the live theme: sections/mc-home-page.liquid (new: prints the content of one store page, picked in the theme
  editor, default the page "home-2") and templates/index.json (now uses that section). Saved as one version.
- Preview: https://maisoncroyez.com/?preview_theme_id=189629628525
- Checked with the theme screenshot tool at 1440 and 390: full width, hero video frame, every section in order.
- To make it the front page the owner publishes this theme (Online Store > Themes > Publish). After that, any change to
  the page /pages/home-2 shows on the front page too, with no theme work.
- The copy was made from the live theme as it was on 2026-11-27. A change made to the live theme after that is not in it.

## Not done
- The front page "/" still shows the old home page until the owner publishes the theme copy above.
- "Build my kit" goes to /pages/diffuser-kits-2, the test kits page, which still picks Crisp Citrus Scape as third best
  seller until the Euphoric Bloom switch is deployed there.
- The page's own footer form and links were dropped with the footer; the theme footer still has the old links
  ("Claim a Free Diffuser", "Fragrance Subscription").

## Burger menu in the new brand (2026-11-27, owner: "Could you also optimize and redesign the burger menu? Looks awful now. Add this new branding")
On the theme copy only (gid://shopify/OnlineStoreTheme/189629628525), saved as version b2da78ea. The live theme is not changed.
- Look: full-screen Cream sheet, the wordmark top left, a 48 px round close button top right, three large DM Sans Bold
  links with a Blue Hour arrow (rows 70 px high), two smaller links (48 px), a Blue Hour "Build my kit" button with the
  line "Your first scents are free with your diffusers.", then "Exhale the day." in Roboto Mono and the social icons.
- Files: snippets/mc-menu-style.liquid (new, the styles, only for #header-sidebar-menu), sections/header.liquid (renders
  the styles, the logo inside the drawer, five new settings), snippets/navigation-panel.liquid (small links, button,
  closing line), sections/header-group.json (the settings' values).
- Links are store menus, editable in Online Store > Navigation, both created 2026-11-27:
  "Mobile menu | main links" (mc-mobile-main, gid://shopify/Menu/276256129133): Diffuser kits > /pages/diffuser-kits-2,
  Scents > /collections/power-fragrances, Our story > /pages/who-we-are.
  "Mobile menu | small links" (mc-mobile-help, gid://shopify/Menu/276256161901): Contact us > /pages/contact,
  Manage my subscription > https://portal.subi.co/login/.
- Button text, button link, the line under it and the closing line are settings of the Header section in the theme
  editor ("Drawer menu: ...").
- The desktop header still uses the old "main-menu" (titles with arrows, "Diffusers" > /products/diffuser-scents). Not
  touched: it is shared with the live theme.
- Fonts: the brand files already in Files, same addresses as the home and kits pages.
- Checked with the theme screenshot tool: open on a phone (shots/menu-phone.webp), closed on a phone, desktop header
  unchanged. Not checked by tapping on a real phone: open and close, and each link.

## Desktop header in the new brand (2026-11-27, owner: "Clean desktop view for the header too please")
On the theme copy only (gid://shopify/OnlineStoreTheme/189629628525), saved as version 387892f7. The live theme is not changed.
- Desktop (1150 px and wider): logo left, then "Diffuser kits", "Scents", "Our story" in DM Sans 500 16 px Night, a Blue
  Hour underline on hover and on the current page; right: "Contact us" and "Manage my subscription" in 15 px Driftwood,
  then search and cart. Header layout setting changed from "logo left, navigation centre" to "logo left, navigation
  inline" so the row cannot crowd on narrower laptops.
- All widths: the header ground is Cream with a Sand hairline under it; the cart count bubble is Blue Hour (was green).
- Announcement bar: Night ground, Cream text, Roboto Mono caps (same type as the home page's own bar). Its TEXT is not
  changed: "THE DIFFUSERS ARE 100% ON US, JUST PICK YOUR SCENTS." still shows on every page except the home page and the
  landing pages, and it does not say the same thing as the home page's bar ("Your first scents are free with your
  diffusers. Enjoy lifetime warranty too."). The owner decides the wording.
- The desktop header and the phone menu now use the same two menus, renamed "Header menu | main links" (mc-mobile-main)
  and "Header menu | small links" (mc-mobile-help). The old "main-menu" (titles with arrows) is no longer used by this
  theme copy; it is untouched and still feeds the live theme.
- Files: snippets/mc-menu-style.liquid (header and bar styles added), sections/header-group.json (menu, secondary_menu,
  layout, bar colours), snippets/navigation-panel.liquid (the theme's own secondary list is skipped in the drawer when
  the small-links menu is set, so the links are not listed twice).
- Checked: theme screenshot tool at 1440 and 390 on /pages/contact and at 1440 on the home page
  (shots/header-desktop.png); the preview's HTML lists each link once in the drawer and in the desktop row.
  Not checked at widths between 1150 and 1440 (the tool has only 1440 and 390).

## New offer on the home page (2026-12-15, owner: "Fix home page please. Still old prices and free scents headlines.")
- Live key home2-8d38389b, from commit 4037e75f. Same two GenericFiles updated in place (css 47158470410349,
  js 47158474342509), then Page 164803412077 body. Store confirmed as Maison Croyez first.
- Wording: bar "Your diffusers are completely FREE when you select your first scents!"; kit card "free with two scents each
  every 60 days" / "Diffusers free with your scents"; room tiles "FREE with 2 / 4 / 6 scents" (no prices); scent price
  $39.95 only; subscription answer copied from the kits page (30 days refund / day 31 to 60 return and cancel / after 60
  days theirs; one-time $109.90).
- Prices are no longer typed: build-deploy.py reads the scent and diffuser prices from the store and stops if it cannot,
  and the page repaints every [data-pr] from the two product .js files at each view.
- Checked live at phone size: "/" and /pages/home-2 serve home2, no old wording inside the page, no script errors, no
  sideways scroll, screenshots in lp-factory/qa/2026-12-15/home-live-*.png.
- Left in the THEME (cannot write the live theme from here): the burger menu note "Your first scents are free with your
  diffusers." (Header section setting drawer_note). Fixed on the unpublished copy "MaisonCroyez — Menu note, free diffuser
  (Claude)" gid://shopify/OnlineStoreTheme/190519902317, a duplicate of live theme 189820076141 with one file changed:
  sections/header-group.json (source: lp-factory/theme/header-note/header-group.json; the live file was reproduced
  byte for byte first, md5 ad4a4fdb6dcfc7f9110f5c55fc93dc73). The owner publishes it.
