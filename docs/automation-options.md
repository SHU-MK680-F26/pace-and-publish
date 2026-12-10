# Automating site updates without Claude Code: options

**Status: proposal, not built** (written 2026-12-10). Ben worked this out with Claude and set it aside because it isn't clear yet whether the next maintainer will want it. Nothing described here exists in the repository. Read this before building it. If you build it, record the choices in `docs/decisions.md`.

## The goal

Keep the site's data current with no AI tools on anyone's computer, so that anyone with a GitHub account and access to the repository can run it. Today a full update means running `/update-site` in Claude Code (`.claude/skills/update-site/SKILL.md`), which:

1. refreshes the data
2. writes headline captions
3. runs the checks
4. checks the pages in a browser
5. reports for review

## How the update works today, and which parts need AI

| Step | Tool | Needs AI? |
|---|---|---|
| Refresh schedules, results, line-ups, headlines | `python3 scripts/refresh.py` | No |
| Compare counts before and after | `python3 scripts/data_status.py` | No |
| Site checks | `python3 scripts/check.py` | No |
| **Headline captions** (`caption`, `summary`) | `/caption-headlines` in Claude Code, or `refresh.py`'s paid Anthropic API step | **Yes**, or a person writes them |
| Page check in a browser | By eye, or Claude's preview | No |
| Commit, push, pull request, merge | `git`, `gh` or GitHub's website | No |

**Captions are the only step that needs a language model.** The brand rules (`docs/brand.md`, `_CAPTION_SYSTEM` in `scripts/refresh.py`) require our own words and never the source's headline, so a plain program can't write them.

**What `/update-site` costs now:** in Claude Code signed in to a Claude plan, it counts toward the plan's usage limits and costs nothing extra. On 2026-12-10, a full run of all eight series with 44 captions fit within Ben's Enterprise plan with $0 of extra usage. Signed in with an API key instead, a rough estimate is $1–3 per run at Claude Opus 5.5 rates.

## The proposed program: a GitHub Actions workflow

A workflow file in `.github/workflows/` that GitHub runs on its own servers, weekly and whenever someone clicks "Run workflow" on the repository's Actions tab. Nothing needs to be installed on anyone's computer.

Each run would:

1. Check out the repository and set up Python. This is free for public repositories.
2. Save the current counts (`data_status.py --json`).
3. Run `refresh.py --no-captions`, fetching **at most 5 new stories per series**. This keeps captioning to 40 headlines or fewer per run.
4. Compare the counts (`data_status.py --compare`) to catch series that failed or dropped sharply.
5. Write captions with the chosen caption source (see the dilemma below), then pass them through an automatic checker.
6. Run `check.py`.
7. Open a **pull request** with:
   - the new data
   - the comparison table
   - every caption with its article link
   - any failures

   A person reviews it and clicks Merge, and GitHub Pages republishes the site. (Merging automatically when the checks pass is possible, but then no one reviews before the live site changes.)
8. If nothing changed, open no pull request.

### Code changes it would need

- **`refresh.py`:** an option such as `--news-max 5` that adds only the newest 5 stories per series in a run. The site would still keep up to 10 per series and 30 days (`_NEWS_KEEP`, `_NEWS_MAX_AGE_DAYS`); only how many new ones come in at once changes. Alternatively, keep fetching everything and caption only the newest 5 per series, leaving the rest as "New article on <site>".
- **A caption script** (for example `scripts/captions_auto.py`) that:
  - reuses `captions.py`'s article reading and saving
  - sends the same `_CAPTION_SYSTEM` rules to the chosen model
  - marks results with `captionBy: "<model name>"`
- **A caption checker** run before saving. It rejects:
  - headlines outside 6–14 words, or summaries over 45 words
  - exclamation marks and quotation marks around the whole text
  - long runs of words copied from the article's headline or text

  A rejected caption isn't saved, so its card falls back to "New article on <site>". A bad caption can't reach the site, and the pull request lists what was rejected.
- **The workflow file** itself.

### Moving it to another account or repository

The workflow would name no account or repository: GitHub tells each run where it is, and creates a token for each run that lets it push a branch and open the pull request. Copied into a new repository, the file works unchanged. These repository **settings** don't copy and have to be set once:

1. **Actions turned on.** A forked repository starts with workflows off; a new repository made by pushing a copy starts with them on.
2. **Settings → Actions → General → Workflow permissions:** "Read and write", and tick "Allow GitHub Actions to create and approve pull requests". Some accounts and organizations default to read-only, and an organization (like SHU-MK680-F26) can block these settings altogether.
3. **GitHub Pages** turned on (see `docs/handoff.md`, "Moving the site to your own GitHub repository").
4. **Any API key** the caption source needs, as a repository secret. Secrets never copy.

Also:
- **Paused schedules:** GitHub pauses scheduled workflows in a public repository after 60 days with no activity. If nobody merges a refresh pull request for two months, the weekly runs stop until someone re-enables them on the Actions tab, a single click.
- **Default branch:** use the repository's default branch rather than writing in `main`.

### Other limits

- **Blocked requests:** some official sites may refuse requests from GitHub's servers even though they allow a home connection. www.imsa.com already blocks scripts, which is why IMSA headlines come from sportscar365.com. This has not been tested. A series that fails keeps its old data, and the pull request would say so.
- **Fetcher breakage:** when a series redesigns its website, its fetcher in `refresh.py` needs a code fix. The workflow can report the failure but not repair it.
- **The browser page check:** it could run in the workflow too, with a headless browser checking for console errors and overflow at 375 px wide. That's optional and takes more setup.

## The dilemma: who writes the captions

| Option | Cost | Account or key | Moves with the repository | Caption quality |
|---|---|---|---|---|
| **A small open model run inside the workflow** (for example a 3–4B model through Ollama on GitHub's servers) | Free | None | Yes, nothing to copy | Lowest. Small models break the brand rules more often. Each run also downloads a few GB and runs slower, but a weekly run of up to 40 headlines should still fit. |
| **Claude Haiku 5.5** (Anthropic API) | About 1 cent per run at 5 stories per series (about 92,000 input tokens for 44 headlines cost about 1 cent at $0.10 per million) | `ANTHROPIC_API_KEY` as a repository secret | The key has to be added in each repository | Best of these, and closest to the current captions. `refresh.py` already has a paid caption step, written for Claude Opus 5.5 (about 45 cents for 44 headlines). |
| **Google Gemini free tier** | Free, if it is still offered | A Google API key as a repository secret | The key has to be added | Probably good. **Not checked:** confirm the free tier and its terms still exist before relying on it. |
| **No AI in the workflow** | Free | None | Yes | Data updates weekly. Captions are written later with `/caption-headlines` in Claude Code or by hand in the pull request; until then cards show "New article on <site>". |

**Ruled out: GitHub Models.** It was first choice, because it needed no key and every repository's own token could use it. GitHub's documentation says it was fully retired on 30 July 2026 ("The playground, model catalog, inference API, and bring your own key (BYOK) are no longer available"). GitHub points to Azure AI Foundry, a paid Microsoft service, as the replacement.

**The trade-off:**
- Only the open model is completely free and needs nothing set up when the site changes owner, but its captions are the weakest.
- Claude Haiku 5.5 writes the best captions for about a cent a run, but someone has to own an API key and add it to each repository.
- Whichever is chosen, the checker and the pull request review are what keep a bad caption off the site.
- A **mixed setup** is also possible: use the API key when the secret exists, and otherwise fall back to the open model, or to no captions.

**Changes this would make to earlier decisions:** captions are currently written in Claude Code with no API (decision of 2026-11-23 in `docs/decisions.md`). Any AI caption source in the workflow changes that, so add a dated note. `/caption-headlines` would stay as the free way to write captions on your own computer.

## Questions to settle before building

1. Will anyone use it? If the maintainer has Claude Code, `/update-site` already does the job, with better captions and a person watching.
2. Which caption source (the table above), and who owns the key if one is needed?
3. Should each run wait for a pull request review, or merge automatically when the checks pass?
4. How often should it run? Weekly was the proposal; race weekends produce news faster.
5. Should it be tested first in a personal copy of the repository, since the class organization's Actions settings may block workflows from opening pull requests?
