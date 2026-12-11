# Per My Last Email

A playable corporate satire set inside a fictional office computer. The original **Reply All, 1998** arcade now sits beside a new investigative game: **The Productivity Paradox**.

**[Play The Productivity Paradox](https://per-my-last-email.onrender.com/investigation/)** · [Play Reply All, 1998](https://per-my-last-email.onrender.com)

Each game is a standalone HTML file with its JavaScript, styles, original pixel art and fonts embedded. Neither requires an application server, account, package installation or external assets.

## The Productivity Paradox

Halcyon Group has announced a 47% productivity improvement. You have six rooms, seven colleagues and fourteen source records to work out what the headline actually means before deciding what to say at a review hearing.

- Explore rooms in any order. Questions and documents reveal further leads.
- Challenge a claim with a source, examine a trusted colleague's theory, or concede a sound limitation.
- Build three findings on a private case board. Each needs a bounded conclusion, relevant evidence, a plausible alternative and an appropriate confidence level.
- Keep your reasoning record separate from cooperation and influence. A director's reaction is not the truth criterion.
- Choose among four public positions at the hearing. Reopen the case, improve an argument and return with a revised position.
- Try small optional acts of office mischief. They affect relationships, not evidence.

This is one authored case with fixed underlying facts and several political outcomes. It is a first playable investigation, not yet a multiplayer world or an endless case generator. There is no real-time countdown or hard action limit. Returning to records and repairing a mistake are part of the game.

**[Design and reasoning contract](docs/investigation-design.md)** — includes spoilers, the numerical model, evidence requirements and future scope.

## Play locally

For consistent browser storage, serve the `public` directory from the repository root:

```sh
python3 -m http.server 8000 --directory public
```

Open [the investigation](http://localhost:8000/investigation/) or [the arcade](http://localhost:8000) in a browser. Stop the preview with `Ctrl+C`.

The HTML can also be opened directly in a browser, but local-file storage behavior varies between browsers. A local HTTP preview is the more reliable way to keep progress while developing.

## Build

The build uses **Python 3.8 or later and the standard library only**. Every input is included in this repository.

```sh
python3 build.py
```

This writes `public/index.html` and `public/investigation/index.html`, printing their sizes and SHA-256 digests. The build is deterministic: unchanged source and font files produce identical output bytes. It works from any working directory and does not fetch dependencies.

To check that the committed HTML matches the current source without rewriting it:

```sh
python3 build.py --check
```

## Render deployment

This repository deploys to a Render **Static Site** at [per-my-last-email.onrender.com](https://per-my-last-email.onrender.com).

[Open the Render service dashboard](https://dashboard.render.com/static/srv-dcdok1tbedkc739u9s30).

| Setting | Value |
| --- | --- |
| Repository | [andrewndolo-del/per-my-last-email](https://github.com/andrewndolo-del/per-my-last-email) |
| Branch | `main` |
| Root directory | Repository root |
| Build command | `python3 build.py` |
| Publish directory | `public` |
| Automatic deployment | Deploy changes pushed to `main` |
| Environment variables | None required |

Commit source changes with both rebuilt HTML files. Render runs the build again before publishing. No backend service, database or runtime package installation is required. Automatic deployment is enabled for commits to `main`.

## Reply All, 1998 arcade

There are **seven industry tracks and six games per track: 42 playable combinations**.

The industry tracks are **Banking, Big Tech, Consulting, Agency / creative communications, Venture Capital, Entertainment and Sales**. Every track includes all six applications:

| Application | Game mode |
| --- | --- |
| Inbox | Subtext Decoder |
| Word Processor | Buzzword Salad |
| Org Chart | Who Said It? |
| Helpdesk | Office Trivia |
| Induction | Odd One Out |
| Friday | The Final Inbox |

The campaign begins with one of three Monday replies per industry. Each reply leads to its own Friday follow-up with two possible responses. The full edition contains **21 opening choices and 42 Friday follow-up replies**.

The desktop menus, application launchers, window controls and taskbar are functional. Sent Items shows the actual replies and decisions in the current saved campaign and arcade run. Opening a receipt is read-only.

## Arcade scoring

- A non-Friday game requires **60%** to clear. Attempts and genuine clears are recorded separately.
- In a campaign, a cleared stage earns one evidence credit; a perfect stage earns two. Friday evidence yields at most one credit per case, and a considered response costs two.
- Friday resources range from 0 to 100. Reaching zero ends the run; 100 is a healthy cap.
- Arcade Friday percentages use the best attainable score under that run's credit budget. Campaign verdicts consider knowledge, remaining resources and the email decisions.
- Sound and timed questions default to off. Timers pause while a menu or dialog is open, while the application is minimized, and when its browser tab is hidden.

## Saves and privacy

Progress is saved in **that browser, on that device, for that site's origin** using `localStorage`. The games have separate saves:

| Game | Save key |
| --- | --- |
| Reply All, 1998 | `pmle_anthology_progress_v3` |
| The Productivity Paradox | `pmle_productivity_paradox_v1` |

Progress is not synchronized between devices, browser profiles, local previews or different domains. Clearing site data removes those local saves. If browser storage is unavailable, the game displays a notice and the current tab must stay open to retain the run. No account, analytics service, external AI call or remote save service is used by the games.

The engine retains compatibility with existing v3 progress. Older v1 totals are archived rather than treated as verified clears.

## Source map

| Path | Purpose |
| --- | --- |
| `public/index.html` | Deployable standalone game; generated by the build. |
| `public/investigation/index.html` | Deployable standalone investigation; generated by the build. |
| `build.py` | Deterministic assembler and optional build consistency check. |
| `src/shell.html` | Desktop frame, title bar, menus, taskbar and build placeholders. |
| `src/styles.css` | Main retro interface and responsive styles. |
| `src/polish.css` | Final visual refinements. |
| `src/icons.js` | Inline pixel SVG icons. |
| `src/engine.js` | Rendering, controls, scoring, persistence, timers and game flow. |
| `src/game-data.js` | Questions, choices, explanations and Friday scenarios for all tracks. |
| `src/story-data.js` | Monday emails and their Friday callbacks. |
| `src/investigation/shell.html` | Investigation desktop, navigation, status and accessible dialog roots. |
| `src/investigation/styles.css` | Responsive investigation layout, documents, conversations and case board. |
| `src/investigation/art.js` | Original inline SVG rooms and character portraits. |
| `src/investigation/data.js` | Authored case, cast, records, questions, reasoning rules and hearing positions. |
| `src/investigation/engine.js` | Exploration, dialogue, evidence checks, private reviews, outcomes and saves. |
| `docs/investigation-design.md` | Reasoning model, numerical contract, scope and acceptance criteria. |
| `assets/fonts/` | The four local font files embedded by the build. |
| `licenses/` | Original license texts for the bundled fonts. |
| `THIRD_PARTY_NOTICES.md` | Font attribution and licensing details. |

Edit the files under `src`, then run the build and preview the result. Keep both generated HTML files in sync with source when committing changes. The source data is JavaScript, so preserve valid syntax and the identifiers used by the engine.

## Licensing

No project-wide license grant is included for the game's code, writing or original artwork. The bundled third-party fonts retain their own licenses, documented in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
