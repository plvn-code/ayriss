# AYRISS — жіночий одяг (Instagram @ayriss.ua)

- Client: AYRISS, women's clothing, Khmelnytskyi. Bio: «Опт і роздріб | Понад 10 років досвіду · Хмельницький,
  вул. Романа Шухевича, 2/2А · Щодня: 10:00–22:00». Own shop opened 2026-11-01 (Гречани). No phone → orders to Direct.
- Brief 2026-12-08: cool, quality, premium; **white**; **in the style of domino.ua with the same font**; **mobile first**.
- domino.ua fonts: Gill Sans Nova (paid, Monotype) + Playfair Display. `--font` stack (src/app/site.css): Adobe kit
  "gill-sans-nova" (if `NEXT_PUBLIC_TYPEKIT_ID`) → system "Gill Sans" (Apple devices, Cyrillic) → Alegreya Sans.
- Ukrainian only, port **3092**, Chrome. Built by copying ~/Desktop/ensoleille (domino layout from MIAS).
  **Do not run `~/Desktop/_ig/sync.sh ayriss`** — Header/Hero/home/layout/brand.py diverge from the template.
- Catalogue: 60 models / 8 cats from posts Aug–Dec 2026, mostly reel frames (`<code>_f<k>`). Captions without price →
  price None. July reels (market stall, burnt-in captions) left out on purpose. New = posted on/after 2026-11-17.
- Site-specific: address/hours in the footer, «Маршрут до магазину» button on contacts/delivery, pickup option in
  checkout, extra info page «Опт» (`/info/wholesale`).
- Screenshots: `node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]`.

# Client store built on the shared shop template

**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
