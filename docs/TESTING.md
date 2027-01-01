# Tests

Independent explicit route table evaluates all 28 scene/flag combinations, exact transitions, no state mutation and all ten initial routes. Eight hosted Chromium journeys cover conditional choices, actual DOM text/imprints/paths/ending count/trail, local image selection, keyboard/touch/focus, all three endings and both single-impression colors, Back/Restart, local GET-only and overflow. ## Reproduce

Run `npm test` with the Node version used by the workflow. Install the exact test-only Playwright version documented in README and set `CHROMIUM_PATH` to an existing Chrome executable. Run `npm run test:browser` for the native matrix. The harness serves the actual static source under the GitHub Pages path prefix, returns 404 for unknown routes, decodes loaded illustrations and rejects nonlocal/non-GET browser requests.

## State and route oracles

The model is a seven-scene acyclic transition graph plus independent Boolean blue and gold flags. Every one of the 28 theoretical state records is exercised, including states that cannot arise through an initial story path. The independent check uses a separately written transition table to derive the allowed choice IDs and their exact scene/flag outputs. It checks that source state stays unchanged and every invalid tested choice returns null. It then enumerates remaining terminal choice paths with an explicit stack, collecting distinct terminal names. This avoids using recursive model traversal as the reference. Across 31 allowed transitions and the complete finite state table, 368 assertions passed. Initial terminal distribution: paired one, single three, quiet six, ten in total.

## Actual browser journey

For each 320/390/768/1280 viewport in ordinary and reduced-motion mode:

1. Visit all five source non-bench canonical pages; require 200 responses, image decode and document fit.
2. Load initial reader and check both impressions absent, ten paths and all three ending names.
3. Enter gallery by touch or mouse; take blue with keyboard Enter; verify focus moved to the new scene heading.
4. Take gold, verify only paired and quiet choices; take paired and inspect exact state, trail and art.
5. Back twice to desk blue-only; choose to leave gold, verify single/quiet choices and blue single ending image.
6. Restart, go directly to desk, collect gold and verify gold single ending image.
7. Restart, go directly to desk, leave gold and verify only quiet; choose quiet and inspect state, trail and artwork.
8. Request a missing path (actual 404), confirm no document overflow, page errors or unexpected network requests.

At every verification, DOM title, flags, path count, available choice IDs, distinct endings and current trail are asserted. The expected current image must have finished decoding with natural size and correct fixed source URL. The test is not visual screenshot matching.

## Recorded initial source evidence

- Exact source [a27977f](https://github.com/brajesh31-dev/imprint-storyroom/commit/a27977f307c03b6192c16d23ce38a3bb41830f32).
- [Pages 53194465789](https://github.com/brajesh31-dev/imprint-storyroom/actions/runs/53194465789): verify job 164727140139 logged two Node tests and eight actual branching story journeys passed; deployment 164727387682 succeeded.
- [CodeQL 53194465831](https://github.com/brajesh31-dev/imprint-storyroom/actions/runs/53194465831): JavaScript job 164727140211 scanned four of four JS and both Actions files; Actions job 164727139873 scanned both workflows; analysis uploaded.
- Direct deployed check 1 January UTC: foyer10, gallery7, desk blue-only4, courtyard both2; paired1 with both true. Back twice restored desk blue-only4; leave gold/single delivered `art/single-blue.svg`; Restart/direct desk/leave gold/quiet delivered `art/quiet.svg`. Restart restored 10 paths and no impressions. Root fit 1348/1348 and no site-origin console error observed. Hosted journey separately checked gold single variant.
- At source checkpoint four GitHub open alert lists zero, main only, zero open PRs/issues; no claim that this proves universal security.

The checkpoint verifies the initial runtime. Documentation-only evidence commits preserve the model, illustrations, runtime and tests. Future source changes require fresh model and browser checks.

