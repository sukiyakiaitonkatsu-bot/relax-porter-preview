# RELAX PORTER — Prototype Website (EN / 日本語 / 繁體中文)

A polished, luxury-editorial prototype site for **Family Inada's RELAX PORTER** folding massage chair
(source: https://family-inada.com/lineup/relaxporter/). The layout follows the clean storefront format of
everydaysocial.com, used only as a format reference. The colour palette uses warm sand, mineral stone,
hinoki/cedar wood and deep pine tones, with Japanese nature and craftsmanship imagery.

**Live preview:** https://sukiyakiaitonkatsu-bot.github.io/relax-porter-preview/

## What's on the page
1. Announcement bar + sticky header: wordmark, navigation, language switcher (EN | 日本語 | 繁體中文,
   remembered in the browser), Inquiry button.
2. Full-bleed hero with the official indoor/outdoor visual and key facts (approx. 80 cm massage range,
   2 WAY chair/mat mode, approx. 9.5 kg, 2 colours).
3. Concept / manifesto band (official RELAX PORTER concept copy).
4. Lineup & Options — 4-card grid: Beige, Brown, Outdoor Set (optional), Side Table (optional).
   Click a card for a Quick-View with gallery, specs and "Add to Inquiry".
5. Signature features — the three official reasons (authentic massage over approx. 80 cm, 2 WAY
   chair & mat, folds compactly and easy to carry), plus "Thoughtful Equipment".
6. Living Spaces — 4-card editorial grid (Outdoor, Car Camping, Balcony Camping, Living Room).
7. Craftsmanship & nature video band (muted autoplay loop, pause/play button) + Wood / Stone / Sand triptych.
8. Specifications table (from the official spec sheet), FAQ (from the official FAQ), Family Inada story,
   inquiry band and footer.
9. Slide-over Inquiry list (prototype only — nothing is sent or purchased).

## Files
- `index.html` — page structure
- `assets/css/style.css` — styling and responsive rules
- `assets/js/data.js` — product, lineup, feature and spec data
- `assets/js/i18n.js` — all text in EN / JA / 繁體中文
- `assets/js/app.js` — language switching, rendering, Quick-View, Inquiry drawer, video toggle
- `assets/images/product/` — official RELAX PORTER images (downloaded locally)
- `assets/images/stock/`, `assets/video/` — wood / stone / sand / nature stock visuals
- `assets/CREDITS.txt` — image and video credits
- `source/` — saved copies of the source pages and the screenshot script (not needed to view the site)

## Content notes
- Japanese copy comes from family-inada.com. English and Traditional Chinese are prototype translations
  and should be reviewed by a native speaker before launch.
- Louis confirmed the MSRP of the RELAX PORTER main unit (Beige and Brown) is ¥100,000, shown as "MSRP ¥100,000" / "希望小売価格 ¥100,000" / "建議售價 ¥100,000" on the lineup cards, Quick-View, inquiry list and specifications table. The optional accessories (Outdoor Set, Side Table) have no separate price, so they still show "Inquire for price / 価格はお問い合わせください / 洽詢報價".
- Specifications and medical-device details are copied from the official specification sheet; nothing was invented.
- This is a prototype for review and comments. It has no checkout, login or backend.

## Hosting
Plain static files with relative paths, so it works on GitHub Pages as-is.

## Updates (Dec 23, 2026)
- The top Hero is a full-bleed looping ambient video (muted, autoplay, plays inline) with a poster image
  fallback and a pause/play button.
- The Craftsmanship band further down now shows the official RELAX PORTER indoor/outdoor visual instead of
  repeating the same video. The Wood / Stone / Sand photos follow directly below it.
- Fixed stretched images: the Product Specifications photo and the fold/carry strip in Thoughtful Equipment
  were being held at the fixed height written in the HTML. Images now keep their natural proportions
  (`height:auto`), and all other images use `object-fit: cover/contain`.

## Hero video motion fix (Dec 23, 2026)
- The earlier forest clip was almost still (average change between frames about 0.1), so on a phone it looked
  like a photo. It was replaced by `assets/video/hero-ambient.mp4`: a 12-second loop of a swaying bamboo grove
  in Tokyo (Wikimedia Commons, The Nature Box, CC BY-SA 4.0), 1280x720, H.264 Main profile level 3.1,
  yuv420p, 30 fps, no audio, fast-start, about 2.1 MB.
- The video is set with `src` directly on the `<video>` tag (no `<source media=...>` split) and uses
  `autoplay muted loop playsinline webkit-playsinline preload="auto"`.
- `app.js` forces muted + inline playback, calls play() on load, on loadeddata/canplay, when the tab becomes
  visible again, and on the first touch/tap/scroll (needed when iPhone Low Power Mode blocks autoplay).
- `style.css`, `app.js` and the video use `?v=2` so phones do not reuse cached files.

## Hero back to the original still photo (Dec 23, 2026)
- The video hero looked blurry on the phone, so the top Hero is again the original crisp Relax Porter
  indoor/outdoor photo (`hero-indoor-outdoor.webp`, with `hero-mobile.webp` on phones). The video and its
  pause/play button were removed from the hero.
- The Craftsmanship band further down shows a sharp photo of Mt. Asama and Lake Asama, Karuizawa
  (`karuizawa-lake-asama.webp`, 2000x1333) instead of repeating the hero photo.
- Kept: MSRP ¥100,000 for the Beige/Brown main units (EN/JA/ZH), the image-proportion fixes, the header/menu
  overlap fix and the darker Living Spaces card shading.
- CSS/JS links now end in `?v=3` so browsers load the update right away.
