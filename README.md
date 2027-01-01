# Imprint Storyroom

A short independent fictional exhibition story, seven original scenes, two collectible paper impressions and three different endings. No scores, timers, correct route or external consequences.

![Original paper exhibition artwork](site/art/cover.svg)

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

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent explicit path-table oracle checks all28 scene/flag combinations, state immutability and all ten initial routes. Eight actual Chromium journeys check conditional choices, exact impressions, path/ending receipts, trail, fixed art resources, keyboard/touch, focus, Back/Restart, both single-impression variants, all endings, local GET-only and overflow. Hosted pending.

## Scope

Original invented short story, no real people, external services, advice, scoring, profiling, uploads, persistence, analytics or external submission. Silent visual reader. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
