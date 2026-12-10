# Decisions

Agreed on 2026-11-23 when the four team sites were merged. Change them on purpose, not by accident: if you need to, add a dated note here explaining why.

| # | Area | Decision | Why |
|---|---|---|---|
| 1 | Page structure | Separate HTML pages; `js/layout.js` builds the header and footer from one page list. No build step. | Every original site opens by double-click; a single nav list means adding a page is one line. A static site generator (Eleventy) is the upgrade path if the site outgrows this. |
| 2 | Data | One `.js` file per content type under `window.PP`; `data/series.js` registry with long ids; `refresh.py` writes only `data/generated/`. | `.json` can't load from a double-clicked page; separate files avoid merge conflicts and keep generated and hand-written data apart. |
| 3 | Design tokens | Ben's palette (it matches the rebranded Instagram), Oswald + Inter stored locally, two-layer tokens, breakpoints 600 / 1024 px, series as text tags. | One place to rebrand; consistent look offline. |
| 4 | Header and nav | News · Series ▾ · Calendar · Learn ▾ · About + Weekend planner button; menu button below 1024 px; Sanith's car logo recolored. | Fifteen-plus pages need groups; the Series menu fills itself from the registry. |
| 5 | Features | One feature per job: Miranda's calendar + Sanith's planner on real data; Ben's track map + Evelin's circuit detail; one shared "my series" setting. Kept countdowns, live badges, sortable results, news search, hero video (still on phones). Cut carousels and the poll. Left out (for now) Evelin's ticker and Miranda's start lights. | Three calendars with different data would contradict each other. |
| 6 | Media | One `assets/` tree by type; every photo credited from `data/photos.js`; duplicates removed; ≤ 2000 px. | CC BY / BY-SA photos require a credit wherever they appear. |
| 7 | Docs and tooling | Root README, `docs/`, `CLAUDE.md`, originals in `archive/`, GitHub Pages. | |

## Later decisions

- **2026-11-23: News shows official headlines only.** Home's "Latest news", the News page and series pages no longer show the team stories written from our Instagram posts (`data/news.js`, kept but unused). Every news card is an official headline with our one-line caption, linking to the article. Why: the feed should come from each series' own news, and the Instagram-based stories stopped at Week 3.
- **2026-11-23: Each news item has our short headline (`caption`) and a summary (`summary`).** Every card shows the headline; Home's six featured cards also show the summary under it. Why: the long one-line captions read as oversized titles.
- **2026-11-23: Headline captions are written in Claude Code with `/caption-headlines`.** After a refresh, the command has Claude read each uncaptioned official article and write a one- or two-sentence caption in the brand voice, saved via `scripts/captions.py`; the user reviews them before committing. Why: free for a student project (uses the team's Claude plan, no API key), the same workflow as Miranda's site, and every caption is reviewed. Captions are never generated in the browser (a public page can't hold an API key). An optional paid path stays in `refresh.py` (Anthropic API, `claude-opus-5-5`), off unless a key is set or `--api-captions` is passed.

- **2026-11-23: IMSA results from IMSA's official results service.** With Python 3.15 (TLS 1.3), `refresh.py` reads results.imsa.com, which redirects to imsa.results.alkamelcloud.com (Al Kamel Systems, IMSA's timing provider). It supplies the WeatherTech weekends, session times and class results (top 10 per class shown, as for WEC). Why: it is the official source IMSA links to; the files are hosted by its timing provider rather than an imsa.com address. Headlines stay on sportscar365.com. The refresh now needs Python 3.10+ for IMSA; older Pythons keep IMSA's previous data.
- **2026-12-03: Headlines stay up to 30 days, 10 per series.** A refresh no longer replaces each series' headlines with only what the site lists that day; it adds new ones and keeps earlier ones (with their headline and summary) until they are more than 30 days old, then keeps the 10 newest per series. This applies to every series, including ones not refreshed that run; undated items aren't aged out. Why: stories were disappearing after a single refresh even when only days old, while the cap keeps each feed short. The five IMSA headlines from 18–23 Nov were restored from the pre-refresh copy.
- **2026-12-03: Series history lives on the series pages.** Each series' full history entry (summary, facts, story, related links, sources) moved from the Legacy page's Series section into "The story so far" (renamed "History" the same day) on its series page; the Legacy page now covers historical races only (plus the Racetracks link). Links to a series' history go to `series.html?id=<id>#history`. Why: the Series menu made the Legacy section redundant. Later the same day the box lost its name, tag and one-line summary (the page header already has them): the tag now leads the header's season line, and each summary was merged into the series' `desc` in `data/series.js`.
- **2026-12-03: Legacy section tiles removed, kept as a snippet.** The numbered tiles (Historical races, Racetracks) repeated what the Learn menu already links to. The markup is saved in `docs/snippets/section-tiles.html` and the styles stay in `css/components.css` as the reusable `.section-tiles` component (renamed from `.legacy-nav`, now on brand tokens only).
- **2026-12-03: Legacy renamed "Legacy Races".** Title, heading, Learn menu and footer (Home's Learn tile keeps the short "Legacy" so it fits on one line); the file stays `legacy.html` (and the id `legacy`) so existing links keep working. Why: the page now covers historical races only.
- **2026-12-03: Miranda's race car above the footer.** Her animated car and checkered strip (`js/features/race-strip.js`) now run just above the footer on About, Car Types and every series page. Recolored with brand tokens (navy suit, orange helmet stripe, yellow trim and wheel hubs like the logo); it parks at the right with reduced motion. The body takes a series color outlined in white: locked to the series on series pages, a new random series color each lap elsewhere. To add it to a page: `<div data-race-strip></div>` above the footer placeholder, then load the file and call `PP.raceStrip.render()`.

## Scope (2026-11-23)

Series covered: **F1, F1 Academy, Formula E, MotoGP, WEC, NASCAR, IMSA, IndyCar.** F1 Academy and Formula E were brought back in round 4 with Miranda's fetchers (`f1_academy`, `formula_e` in `scripts/refresh.py`). Formula E's calendar uses fiaformulae.com's own short circuit names (for example "Americas" for Circuit of The Americas); they are shown as the source gives them.

## Open items

- **Instagram feed:** Ben's follow card ships; the Behold feed slot is in `index.html`, commented out, with setup steps.
- **IMSA:** results and session times come from results.imsa.com, which only lists events that have happened; next season's calendar can be hand-entered in `data/schedule-manual.js`. Headlines stay on sportscar365.com (www.imsa.com blocks scripts).
- **Two track photos** (Spa, Laguna Seca) still load from Wikimedia (`remote: true` in `data/photos.js`).
- **IndyCar** has no results yet (dates only until times are published). Its photo (2023 Indy 500, added 2026-11-23) is in `data/photos.js`.
- **Brand docs:** the `brand/` files in the team repo still describe the old green-and-asphalt brand.
- **Automated updates without Claude Code:** proposed and set aside on 2026-12-10 (not built). The design, setup and the open question of who writes captions are in `docs/automation-options.md`.

## Publishing

GitHub Pages serves `main` from the repository root. `_config.yml` keeps `archive/`, `docs/` and `scripts/` out of the published site.

## 2026-12-03: Track diagrams for every track, from Wikimedia Commons

RacingCircuits.info reserves all rights to its maps, so every Racetracks diagram comes from Wikimedia Commons under CC BY, CC BY-SA or public domain, credited in `data/photos.js` like a photo (the credit reads "Map:"). We prefer Will Pittenger's maps, which match the existing set, unless a newer drawing shows a changed layout (Albert Park, Marina Bay, Red Bull Ring, the 2024 oval maps). Maps more than about ten years old say when they were drawn. A track may list two maps (Daytona and Indianapolis: oval and road course). Maps are shown inverted to white on black; three drawn on their own dark background (Gilles Villeneuve, Albert Park, Le Mans) are shown as drawn (`invert: false`).

## 2026-12-03: A photo for every track, saved locally

Every Racetracks entry now has a photo from Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain), credited in `data/photos.js`. We chose photos that show the place itself (an aerial, a landmark corner or grandstand, or a race start) over close-ups of single cars or people. Photos are saved at 1280 px wide in `assets/images/tracks/track-<id>.jpg`, not loaded from Wikimedia, so a slow or blocked Wikimedia can't break the page; Spa and Laguna Seca, which were loaded remotely, were saved locally too. Mugello's panorama was cropped to 3:2 because the page crops photos to that shape anyway.

## 2026-12-04: Track images in a carousel

With a photo and one or two diagrams per track, each Racetracks entry now shows its images in one carousel (`js/features/carousel.js`): diagrams first, then the photo, with left and right arrows, a counter, and the arrow keys while focus is inside. Every slide is 3:2 and all slides share one grid cell, so the box keeps its height when the slide changes. An entry with a single image shows it without a carousel. Other pages can reuse it with `PP.carousel.html(slides, label)` and `PP.carousel.init()`.

## 2026-12-04: Ben's mini stripe restored

The small divider stripe above section headers (About, Legacy Races) had been simplified during the merge: two rows of 6px checks, no yellow bar, and a steeper cut on the orange bar. It now matches Ben's original (`archive/brand-site-ben/website/style.css`): one row of 12px checks, a 7px orange bar over a shorter 3px yellow bar, every cut at 45 degrees, half the column wide (three-quarters in About sections). It keeps the site's slide-in animation, like the page-head stripe.

## 2026-12-04: Calendar as a nav button

Calendar moved from the middle of the nav to the end, between About and Weekend planner, as a yellow button like Weekend planner. Both buttons live in `CTA` in `js/layout.js`, a list now, so another nav button is one more line there. Each button turns orange (`--color-accent-2`) on its own page, replacing the old orange underline. The footer links are unchanged.

## 2026-12-04: Quick-start term sets on Home instead of the stats row

The four stat boxes under Home's "New to racing? Start here" panels repeated the counts already on the panels (both came from Ben's home page). They're replaced by Ben's quick-start term sets (Starter Pack, Flags, Penalties, from `PP.topics` in `data/terms.js`), each linking to `terminology.html?set=<key>`, which opens Terminology with that set chosen. A new set appears on Home automatically; a set with no terms is left out.

## Checkbox toggles look like filter buttons

The "Upcoming weekends only" (Calendar) and "Include terms used in every series" (Terminology) checkboxes use `.chip`, so they match the filter buttons beside them: outlined when off, yellow when on. The old plain `.check` style was removed.

## F1 Academy and Formula E colors

The user chose the colors. F1 Academy is solid British Racing Green (`--raw-green`, #1B5E3A, the old team brand green), the one color outside Ben's palette; it is used only for F1 Academy's tag and card bar. White text on it is 6.2:1. Formula E is black with a navy ring and white text, and a navy card bar (the same bar color as IndyCar). Navy on black is only 1.4:1, so the ring is subtle; the tag's white text carries the name.

## Series names and counts follow the registry

Text that names or counts the series ("eight racing series", the Home kicker, About's "Covers" line and story) is filled from `data/series.js` by `PP.util.seriesText()`, which `js/layout.js` runs on every page. Mark it with `data-series-count` (number as a word, `data-cap` to capitalize) or `data-series-list` (names joined with commas and "and", or the separator given as its value), and keep the current wording in the HTML as the fallback. Meta descriptions, the README and the caption prompt in `scripts/refresh.py` can't run script, so update them by hand when a series is added. The Home series grid is four columns, so eight series make two even rows.

The Home Instagram card (text and tiles) stays on the original six series on purpose (user decision, 2026-12-04): it describes what @paceandpublish posts, which hasn't been confirmed to include F1 Academy or Formula E. Don't make it follow the registry.

## 2026-12-10: Hero video compressed

The Home hero video was re-encoded by Ben from 17 MB to 7.6 MB: still 1920 × 1080 H.264 at 60 fps and 23.7 seconds, now about 2.5 Mbps, with the file set up to start playing while it downloads. The file name and the Pexels credit are unchanged (the Pexels License allows edited versions). It still loads only on screens 1024 px or wider without reduced motion. The file includes a stereo audio track (about 0.5 MB) that the page never plays, because the video is muted.

## 2026-12-10: `/update-site` skill for routine data updates

The owner asked to automate bringing the site up to date. `.claude/skills/update-site/SKILL.md` runs the refresh (API captions off), the `/caption-headlines` procedure, `check.py` and a preview check, then reports what changed. It never commits. `scripts/data_status.py` counts each series' weekends, upcoming weekends, results, line-ups, headlines and uncaptioned headlines, before and after, and flags drops worth checking. It reads files only. Why: the refresh, captions and checks were always run together by hand, and a skill keeps the order and the review step the same for whoever runs it.
