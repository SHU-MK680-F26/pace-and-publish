# Handoff guide

For whoever takes over the Pace & Publish site, and for the Claude working with them. `CLAUDE.md` has the rules. This file has what those rules don't cover: where the project stands, how it has been run, and what has already been learned the hard way. It was written on 2026-12-10, when Ben handed the site over.

**Claude: read this file in full before your first change.** The previous owner's Claude memory doesn't come with the folder. Everything it knew that still matters is written down here.

## Read in this order

1. `CLAUDE.md`: the working rules (loaded automatically).
2. This file.
3. `README.md`: pages, folders, data sources.
4. `docs/decisions.md`: every structural and design decision, with dates and reasons. Don't undo one by accident. If you change one, add a dated note there.
5. As needed: `docs/adding-content.md` (step-by-step for each content type), `docs/brand.md` (voice and colors), `docs/data.md` (data fields).

## Where things stand (2026-12-10)

- `main` holds everything. Work has been done in rounds, one branch per round: `site-adjustments`, then `-2`, `-3` and `-4`, each merged through a pull request on GitHub (`SHU-MK680-F26/pace-and-publish`). Round 4 was PR #5, merge commit `6f758d0`. The old round branches are still on GitHub; nobody has asked for them to be deleted.
- Eight series: F1, F1 Academy, Formula E, MotoGP, WEC, NASCAR, IMSA, IndyCar. F1 Academy and Formula E came back in round 4, with history boxes, 13 terms, 3 tactics and tags on 8 tracks.
- `python3 scripts/check.py` passes: 12 pages, 8 series, 100 photos.
- GitHub Pages publishes `main` from the repository root at https://shu-mk680-f26.github.io/pace-and-publish/, so a merge to `main` changes the live site. `_config.yml` keeps `archive/`, `docs/`, `scripts/`, the README and `CLAUDE.md` off it.

## How the site has been run with Claude

These were the previous owner's standing instructions. Keep them as the default until the new maintainer says otherwise, and record any change here.

- **Ask before every commit, push, pull request or merge.** Leave edits uncommitted until told, then do exactly what was asked. Approval for one doesn't cover the next.
- **Start each round from `main`:** a new branch (`site-adjustments-5` next), a pull request into `main` when the round is done, merged with a merge commit (not squash). Run `check.py` and the preview checks first.
- **Sourcing:**
  - Check each series' official site first, and use Wikipedia only as a backup.
  - Leave out anything no source confirms. List what you left out and why, next to what you added.
  - When official pages disagree, prefer the newer dated one, and fix earlier content to match. (Example: Formula E's terms follow its 12 Nov 2026 format explainer, not the older undated rules page.)
- **Choices that are the owner's** (colors, what to cut, which series to add): ask, offering options with your recommendation first. Then record the answer in `docs/decisions.md` with its date.
- **Check new work for knock-on changes.** When a series was added, the owner asked for its terms, tactics, tracks and history, and for every page that names or counts the series. Offer that sweep unasked.
- **API keys:** the owner enters them; Claude never types, pastes or prints one. Captions are written in Claude Code (free), not through the paid API.

## Routine jobs

**Bring the site up to date: `/update-site`**

In Claude Code, run `/update-site`, or `/update-site formula-e motogp` for only those series. The skill (`.claude/skills/update-site/SKILL.md`) does the whole job:

1. Saves the current counts.
2. Runs the refresh.
3. Compares the counts with `scripts/data_status.py` and flags drops.
4. Writes the headline captions.
5. Runs `check.py`.
6. Checks Home, News, Calendar and the changed series pages in the preview.
7. Reports for review, without committing.

Asking Claude to "update the site" or "refresh the data" uses it too.

**Series ids**

Use these ids with `/update-site`, `scripts/refresh.py` and anywhere else a series is named in code (`series.html?id=<id>`, `series:` arrays in data files). The registry, `data/series.js`, is the source of truth; when a series is added, update this table too.

| Series | id |
|---|---|
| Formula 1 | `formula-1` |
| F1 Academy | `f1-academy` |
| Formula E | `formula-e` |
| MotoGP | `motogp` |
| WEC | `wec` |
| NASCAR | `nascar` |
| IMSA | `imsa` |
| IndyCar | `indycar` |

**The same steps by hand**

```bash
env -u ANTHROPIC_API_KEY python3 scripts/refresh.py --no-captions
```

- This refreshes every series. Add series ids to refresh only those, for example `formula-e motogp`.
- It makes one request per second, so a full run takes several minutes; run it in the background.
- IMSA needs Python 3.10 or newer.
- Then run `/caption-headlines` (`.claude/commands/caption-headlines.md`) and show the owner every headline and summary written.
- Never hand-edit `data/generated/` apart from caption and summary fields.

**Add a series, feature, track or page:** see [Extending the site](#extending-the-site) below.

**Check a change in the preview**

- Start the `site` server from `.claude/launch.json` (port 8780).
- Look for console errors and check for overflow at 375 px wide; also check 768 px for grid changes.
- Check that keyboard focus is visible.
- The server caches files. After editing, reload with a cache-busting query (`?v=2`) or refetch the file with `cache: 'reload'`.

## Gotchas already hit

- **Source helpers:** in `data/terms.js` and `data/tactics.js`, local source constants (`FE_RULES` and similar) must come after the `var SOURCES_CHECKED = ..., official = S.official ...` line, or `official` is undefined.
- **Racetracks filter:** it hides `#track-list li` items with the `hidden` attribute, not the articles. Test visibility on the list items.
- **zsh (the Mac shell):**
  - Never name a shell variable `path`. In zsh it overwrites `PATH`, and `curl`, `sleep` and other commands stop working.
  - Quote glob options, for example `grep --include='*.html'`.
- **Time zones:** formula1.com and the F2 and F3 sites mark session times with "Z", but the times are actually track local time. The F1 fetcher handles this.
- **Classic scripts:** no ES modules and no `fetch` of local files, because pages must work by double-click (`file://`).

## Open items and ideas

- **Open items:** the list in `docs/decisions.md` (Instagram feed, IMSA future weekends, IndyCar results, old brand docs).
- **Automating updates without Claude Code:** a GitHub Actions workflow that refreshes the data weekly and opens a pull request, so anyone with GitHub access can keep the site current. It was planned on 2026-12-10 and set aside, and it is not built. The unsolved part is who writes the captions without Claude. See `docs/automation-options.md` for the design, setup steps and caption options.
- **Possible new series:** checked 2026-12-04, not started (the owner said "not now").
  - Formula 2 and Formula 3 (fiaformula2.com, fiaformula3.com): pages are server-rendered like formula1.com, with calendar, session times, latest results, drivers and news. The F1 fetcher could likely be adapted. F3 weekends have two qualifying sessions, a Sprint Race and a Feature Race.
  - WorldSBK (worldsbk.com): calendar dates, news and riders are in the page. Session times and results load only from an undocumented data feed (`api.pulselive.worldsbk.com`), the same situation as MotoGP, whose fetcher skips that feed. Using it would be a new decision.

## People and history

- The site merges four team members' sites, kept unchanged in `archive/` (read-only): Ben (palette, starter guide, Instagram card), Evelin (series posters, circuit detail), Miranda (calendar, news aggregator, race car strip, F1 Academy and Formula E fetchers) and Sanith (hero video, weekend planner, logo).
- `docs/build-plan.md` is the original merge plan from 2026-11-23, kept for history. It describes six series; `docs/decisions.md` is current.

## Extending the site

`docs/adding-content.md` gives each content type's fields and template. This section is the full checklist around it: what else to update, what to check, and what to ask the owner first. After any of these:

- run `python3 scripts/check.py`
- check the changed pages in the preview
- add a dated note to `docs/decisions.md` if anything structural or visual changed

### A new series

1. **Check the official site first, before building anything:**
   - Fetch a few pages (calendar, a race weekend, results, drivers, news) at one request per second, and read `robots.txt`.
   - Note what is in the page HTML: plain HTML, an embedded `__NEXT_DATA__` or JSON-LD block, or Next.js flight data. Note what only loads later from a separate data feed. The fetchers read HTML only; MotoGP's skips the Pulselive feed, so it has no session times or results.
   - Report to the owner what the site would show, and get a yes.
   - The 2026-12-04 checks of Formula 2, Formula 3 and WorldSBK are under [Open items and ideas](#open-items-and-ideas).
2. **Ask the owner for the series color.** Use palette colors (`--raw-*` in `css/tokens.css`). A new raw color needs the owner's approval, a row in `docs/brand.md` with its contrast against the text color, and a decision note (see F1 Academy's green).
3. **Add the colors to `css/tokens.css`:** `--series-<id>-bg`, `-fg`, `-ring` and `-bar`. `check.py` fails without them.
4. **Add the styles to `css/components.css`:** a `.tag--<id>` rule and a `.card--text[data-series~="<id>"]` bar rule, copied from a neighbor.
5. **Add the registry entry to `data/series.js`:**
   - `id`: lowercase with hyphens, and it never changes.
   - `short`, `name`, `desc`, `site`, `siteUrl`, `photo` and `fetcher`.
   - The list order is the order used across the site.
   - The photo needs an entry in `data/photos.js` (see Photos below).
6. **Write the fetcher in `scripts/refresh.py`:**
   - Add the official domain to `ALLOWED`.
   - Write a `fetch_<name>()` that returns `{"siteName", "season", "weekends", "lineups", "news", "unmapped"}`. `fetch_indycar` is the shortest example; F1 Academy's and Formula E's show how to read embedded JSON.
   - Register it in `FETCHERS`. A fetcher that sees next season's calendar before its entry list can be wrapped in `_with_current_season`.
   - Use the Python standard library only, one request per second, and leave out whatever the source doesn't give.
   - Run `env -u ANTHROPIC_API_KEY python3 scripts/refresh.py <id> --no-captions`, then `/caption-headlines`.
7. **Add the series history** to `data/series-history.js`: facts, two paragraphs, related tracks and official sources. It appears under History on `series.html?id=<id>`.
8. **Check the guide pages for the new series:**
   - **Terms:** add new terms, and add the new tag to existing terms that apply. A term marked for all series only needs to apply to most of them. Use `autolink: false` for common words.
   - **Tactics and tracks:** add the tag where the series really uses the tactic or races at the track, with a sentence and a source.
   - **Legacy races:** only if one is clearly relevant.
   - Show the owner what you added, and list what you couldn't confirm.
9. **Update text by hand where it can't follow the registry:**
   - meta descriptions on the pages that list the series
   - the README's series list and data-source table
   - `_CAPTION_SYSTEM` in `scripts/refresh.py`
   - the series id list in `CLAUDE.md`, the series id table in this file and the id list in `.claude/skills/update-site/SKILL.md`
   - the scope section of `docs/decisions.md`
   
   Page text marked `data-series-count` or `data-series-list` updates itself. The Home Instagram card stays at six series on purpose.
10. **Check the Home series grid.** It is four columns wide, so a ninth series would sit alone on a third row. Ask the owner how to lay it out, then check it at 375, 768 and 1280 px.

### A new feature

1. Give it one file in `js/features/<name>.js` that exposes one object on `PP` (for example `PP.myFeature.render()`). Use the helpers in `js/core.js` (`PP.util`): `U.$` finds by id only, and `U.all` returns an array.
2. Put the content in `data/*.js`, never in the feature code.
3. Load it only on the pages that use it, in the order data → `js/core.js` → `js/layout.js` → features. Call it from an inline `<script>` at the end of the page.
4. Styles:
   - Put them in `css/components.css` and use semantic tokens only (`--color-*`, `--space-*`, `--text-*`, `--speed`, `--ease`).
   - Use only the breakpoints `max-width: 599px` and `max-width: 1023px`.
   - Make every animation stop under `prefers-reduced-motion`.
5. It must work when the page is opened by double-click: classic scripts, no modules, no `fetch` of local files.
6. Check it with the keyboard alone: everything reachable, with visible focus.
7. If it's reusable, say how to reuse it in `docs/decisions.md`, as the carousel and race strip entries do.

### A new track

1. Add an entry to `data/tracks.js`. Copy the template:
   - `id`, `name`, `country`, `lat` and `lng`, `series`, `type` (`permanent`, `street` or `oval`), `summary`, `body` and `sources`.
   - Optional: `facts`, `related`, and `detail` (see Monaco).
2. **Photo:**
   - From Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain), showing the place itself rather than a single car.
   - Saved locally at 1280 px wide as `assets/images/tracks/track-<id>.jpg`.
   - Credited in `data/photos.js`.
3. **Diagram (`map`):**
   - From Commons too. Prefer Will Pittenger's maps unless a newer one shows a changed layout, and say when old maps were drawn.
   - Maps are shown white on black, so a map already drawn on a dark background needs `invert: false`.
   - Never use RacingCircuits.info: it reserves all rights.
4. Every series tag needs a sentence in `body` saying what that series runs there, with a source.
5. Check the map marker, the list row, the series filters and the carousel on Racetracks.

### A new page

1. Copy `docs/page-template.html` to the site root. For a "coming soon" placeholder, copy `car-types.html` instead.
2. Set the `<title>`, the meta description, `data-page` (the same as its nav id), the heading and the intro.
3. Add one line to `NAV` in `js/layout.js` (top level or in a group's `children`). A nav button goes in `CTA` instead. A placeholder gets `soon: true` and `note: "Coming soon"`. `check.py` confirms every nav entry has a file.
4. Load only the data and feature files the page needs. Optional: add the race car strip above the footer (see `docs/adding-content.md`).
5. Don't hand-write a header or footer: `js/layout.js` builds them.

## Moving the site to your own GitHub repository

Use this when the new maintainer wants their own copy on their own GitHub account, published with GitHub Pages. (To keep working in the team repository instead, ask Ben for write access and skip this section.) **Claude: walk them through it one step at a time.** Check each step's result before going on.

Ground rules:
- The maintainer signs in to GitHub and types any password, token or code themselves. Never enter or print one.
- Ask before creating the repository, before each push, and before turning on Pages, because Pages makes the site public.

**Step 1. Get the folder.** Either way works.
- **The copy Ben sent** (zip, drive or AirDrop): unzip it somewhere like `~/Projects/`. It includes the full Git history (the hidden `.git` folder).
- **A clone of the team repository** (it's public): `git clone https://github.com/SHU-MK680-F26/pace-and-publish.git`.

Then open the folder in Claude Code and run `git status` and `git log --oneline -3`. The latest commit should be on `main` or a `site-adjustments-*` branch.

**Step 2. Check the tools.** These are free.
- `git --version`.
- `python3 --version`: 3.10 or newer for the IMSA refresh; the site itself needs no Python.
- `gh --version`: the GitHub command line, optional but easiest. On a Mac: `brew install gh`.
- If `gh` is used, the maintainer runs `gh auth login` and finishes it in their browser.
- If `git config user.name` or `git config user.email` is empty, they set their own:
  ```bash
  git config --global user.name "Their Name"
  ```
  ```bash
  git config --global user.email "their-github-email@example.com"
  ```
  The email should be the one on their GitHub account.

**Step 3. Create an empty repository on their account.** Use either way; the name is their choice, for example `pace-and-publish`.
- **On the web:** github.com → New repository. Set it to **Public**, because GitHub Pages on a free account needs a public repository. Add **no** README, .gitignore or license, so the push in step 4 doesn't conflict.
- **With gh:** `gh repo create <their-username>/pace-and-publish --public`.

**Step 4. Point the folder at the new repository and push.** Keep the team repository as `upstream`, so later team changes can still be pulled:

```bash
git remote rename origin upstream
```
```bash
git remote add origin https://github.com/<their-username>/pace-and-publish.git
```
```bash
git switch main
```
```bash
git push -u origin main
```

- Uncommitted changes from a `site-adjustments-*` branch: commit them and merge into `main` first, or push that branch too.
- A copy without a `.git` folder: run `git init -b main`, `git add -A` and `git commit -m "Pace & Publish site"`, then add `origin` and push.
- The push uploads about 50 MB, because the Git history still holds the original 17 MB hero video. The largest current file is the 7.6 MB compressed video, well under GitHub's 100 MB limit.

**Step 5. Turn on GitHub Pages.**
- **On the web:** the repository → Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, then Save.
- **With gh:**
  ```bash
  gh api -X POST repos/<their-username>/pace-and-publish/pages -f "source[branch]=main" -f "source[path]=/"
  ```

`_config.yml` keeps `archive/`, `docs/`, `scripts/`, the README and `CLAUDE.md` off the published site. Leave it in place.

**Step 6. Check the live site.**
- After a minute or two, the site is at `https://<their-username>.github.io/pace-and-publish/`. Watch progress under the repository's Actions tab, or with `gh api repos/<their-username>/pace-and-publish/pages`.
- Open it in the browser pane and check:
  - Home (hero, news, series posters)
  - a series page
  - Calendar and Weekend planner
  - Racetracks, including the "Detailed" map style, which needs a web address and doesn't work from a double-clicked file
- Look for console errors and missing images. All links are relative, so the `/pace-and-publish/` part of the address is fine.
- A 404 right after turning Pages on usually means the first build hasn't finished.

**Step 7. Update what names the old repository.**
- In this file, replace `SHU-MK680-F26/pace-and-publish` and the live address with the new ones, and add a dated note to `docs/decisions.md` (Publishing).
- `docs/build-plan.md` is history; leave it.
- Commit only after the maintainer says so.

**Step 8. Later updates.**
- Work on a branch, then open a pull request into `main` on their repository, or push `main` directly if they prefer. Every push to `main` republishes in about a minute.
- To take in later changes from the team repository: `git fetch upstream`, then `git merge upstream/main`, after the maintainer agrees.
- `scripts/refresh.py` and `/caption-headlines` work the same in the new folder. The refresh only updates the data files; commit and push for the live site to change.

**Optional: a custom domain.** Settings → Pages → Custom domain, plus a DNS record at the domain registrar (GitHub's Pages docs list the records). The maintainer buys and controls the domain; Claude only explains the steps.
