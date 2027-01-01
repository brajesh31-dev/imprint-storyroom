# Imprint Storyroom

A short independent fictional exhibition story, seven original scenes, two collectible paper impressions and three different endings. No scores, timers, correct route or external consequences.

![Original paper exhibition artwork](site/art/cover.svg)

**[Read the interactive story](https://brajesh31-dev.github.io/imprint-storyroom/bench.html)** · [Illustrated rooms](https://brajesh31-dev.github.io/imprint-storyroom/work.html) · [Method](https://brajesh31-dev.github.io/imprint-storyroom/method.html)

## Contents

- [Read](#read)
- [Model](#model)
- [Story routes and examples](#story-routes-and-examples)
- [Implementation map](#implementation-map)
- [Verify](#verify)
- [Verification checkpoint](#verification-checkpoint)
- [Scope](#scope)

## Read

Enter the foyer and choose gallery or direct desk. The gallery offers an invented blue impression; the desk offers gold. At courtyard, both impressions permit a paired print, exactly one permits a single impression print, and every state permits an empty page ending. All routes are intentional and original fiction.

Back restores the previous scene and both Boolean impressions exactly. Restart clears state. The visible trail and remaining-endings receipt update as choices are made. Endings are distinct from number of remaining choice paths; the initial state has ten paths and three ending names.

## Model

```mermaid
flowchart LR
 F[Foyer] --> G[Gallery]
 F --> D[Desk]
 G --> D
 D --> C[Courtyard]
 C --> P[Paired]
 C --> S[Single]
 C --> Q[Quiet]
```

State is {scene,blue,gold}. choices returns only available labelled choices; step accepts one such ID, creates a new state without mutating the previous one. Reach recursively counts allowed paths and unions reachable ending names. The short graph is acyclic. Each scene has original story text and original vector art; the single ending has distinct blue/gold illustration variants matching actual state. No dynamic external image URLs or arbitrary source data.

## Story routes and examples

The narrative models a very small invented paper exhibition. It is a local reader, not a recommender, and nothing is awarded for one ending over another.

![Blue gallery](site/art/gallery.svg)
![Gold desk](site/art/desk.svg)

The first room can lead to the blue gallery or directly to the gold desk. The gallery is the only place that supplies the blue impression. The desk is the only place that supplies the gold impression. The courtyard is a genuine conditional scene: the paired and single choices must never be simultaneously offered. The empty-page choice is always allowed, whether or not impressions have been collected.

| Blue | Gold | Courtyard choices | Remaining paths |
| --- | --- | --- | --- |
| No | No | Empty page | 1 |
| Yes | No | Single print, empty page | 2 |
| No | Yes | Single print, empty page | 2 |
| Yes | Yes | Paired print, empty page | 2 |

There are six possible impression-collection histories at the courtyard from the initial state (four via gallery, two via direct desk). The full story has ten terminal choice paths, not ten distinct endings: one paired, three single, six quiet. The count is a property of the fiction graph, not a measure of a reader's worth, preference or progress. A terminal scene represents one completed path and no further choices.

### Try the reversible reader

- Visit the gallery, carry blue, carry gold, choose paired. The original paired artwork and both collected impressions appear.
- Back twice from paired returns to the desk with blue true, gold false; the original trail is restored and the available choices recomputed.
- Leave gold and choose single: its actual picture is the blue variant, not the paired image. If you instead take the direct desk route and carry gold, the picture is the gold variant.
- Restart, take the direct desk route, leave gold and leave the page empty: quiet shows the empty-page artwork. Restart restores both flags to false and all ten paths.

![Paired ending](site/art/paired.svg)
![Single blue ending](site/art/single-blue.svg)
![Single gold ending](site/art/single-gold.svg)
![Quiet ending](site/art/quiet.svg)

An artwork may change when the state changes even within the same ending name; it is a fixed local illustration selected from explicit branches. There is no dynamic website URL or remotely loaded character asset.

## Implementation map

| Source | Responsibility |
| --- | --- |
| [site/model.mjs](site/model.mjs) | Original text, initial state, validation, finite choice transition and reachability. |
| [site/app.mjs](site/app.mjs) | Local history, actual buttons and scene focus, fixed local artwork and receipt. |
| [site/bench.html](site/bench.html) | Reader structure, accessible choice region, remaining paths and trail. |
| [site/style.css](site/style.css) | Original rose/lavender paper composition, responsive reader and typography. |
| [tests/model.test.mjs](tests/model.test.mjs) | Independent explicit state/route oracle and immutability checks. |
| [tests/browser.cjs](tests/browser.cjs) | Actual DOM choices, ending/flag receipts, focus, local art decode and responsive behavior. |
| [Pages workflow](.github/workflows/pages.yml) | Pinned test gate, static source artifact and deploy. |
| [CodeQL workflow](.github/workflows/codeql.yml) | JavaScript/TypeScript and Actions analysis. |

The pure model is deliberately tiny and acyclic. It takes a state record and returns a new state for an allowed transition or null for an invalid choice. The browser history holds prior state objects rather than aliases of a mutable object. A terminal render has no choice buttons and a visible message pointing to Back or Restart. State is in memory only; a refresh starts a new visit. Original words and illustrations have no connection to a real venue, participant or story franchise.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent explicit path-table oracle checks all28 scene/flag combinations, state immutability and all ten initial routes. Eight actual Chromium journeys check conditional choices, exact impressions, path/ending receipts, trail, fixed art resources, keyboard/touch, focus, Back/Restart, both single-impression variants, all endings, local GET-only and overflow. The exact initial source passed the model and native hosted browser/deployment checks. See the recorded evidence below and [expanded test guide](docs/TESTING.md).

## Verification checkpoint

Recorded 1 January 2027 UTC at the initial exact-source commit [a27977f](https://github.com/brajesh31-dev/imprint-storyroom/commit/a27977f307c03b6192c16d23ce38a3bb41830f32), before evidence-only updates to this README and test guide.

| Check | Evidence |
| --- | --- |
| Source model | Two Node tests passed all 28 scene/flag combinations, every initial route and all three ending names. |
| Separate published-model review | 368 independent assertions across 28 states, 31 available transitions, invalid transitions, immutable input and ten paths; expected distribution 1/3/6 (paired/single/quiet). |
| Native browser and deployment | [Pages 53194465789](https://github.com/brajesh31-dev/imprint-storyroom/actions/runs/53194465789), verification job 164727140139 passed all eight native reader journeys; deploy job 164727387682 succeeded. |
| Code analysis | [CodeQL 53194465831](https://github.com/brajesh31-dev/imprint-storyroom/actions/runs/53194465831), JavaScript job 164727140211 scanned 4/4 JS and 2/2 Actions; Actions job 164727139873 scanned 2/2; both uploaded. |
| Direct deployment | 1348 CSS px viewport: foyer10 routes, gallery7, desk with blue4, courtyard with both2, paired1. Back twice restored desk blue-only4. Blue single and quiet branches, artwork and restart verified. No site-origin error or document overflow observed. |
| GitHub | One main branch, zero open PRs/issues; four displayed open security alert counts zero at checkpoint. |

The hosted browser matrix covers four widths (320/390/768/1280) with both motion preferences and genuine keyboard/touch inputs. The actual browser test verifies local resource decoding, titles, flags, path/ending list, trail and focus separately. Direct live verification is additional observation, not a guarantee of complete browser compatibility or accessibility compliance. Inspect the source and actual runs for specifics.

## Scope

Original invented short story, no real people, external services, advice, scoring, profiling, uploads, persistence, analytics or external submission. Silent visual reader. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
