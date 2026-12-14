# P0 — Life loop simulator

Open `index.html` in a modern browser. No dependencies or API keys. Clone the private repository and check out `prototype/life-loop`.

## Implemented

Interest seeds, three exploration sliders, world era, simulated speed, finite budget, animated creature, clickable example graph, autonomous stepping while running, return cards, event history, accumulated independent interests, browser-local serialization, pause and explicit local data deletion.

## Engine checks (2026-12-14)

Pure JavaScript logic checks passed: 20 steps, 12 unique nodes, four return artifacts, zero remaining budget, natural stop; opposite exploration preferences selected different initial nodes (a vs k); adding a seed did not erase acquired interests; JSON round-trip preserved artifacts; one-unit budget still returned safely. Entire inline JavaScript parsed successfully.

No end-to-end browser, visual or usability testing has been completed. Browser storage/reload behavior is implemented but not yet verified in an actual browser. Initial sprite and palette are provisional. This is a fixed, handcrafted graph; new map nodes, arbitrary-topic understanding, true model-generated discoveries, real retrieval, actual background execution, full 2D control plane and free-form co-creation are not implemented. Cards are assembled from example notes. No claim of validated cognitive or emotional value.

## Next

Browser smoke test and visual review; improve autonomous behavior, uncertainty and interaction; introduce structured model adapter and actual bounded exploration; then persistent real-time scheduler. Keep mock results labeled until genuine implementation is verified.

## Current design direction (v0.2)

The historical P0 implementation remains unchanged. Current development gates: [review](https://github.com/PseudoPau/WhatIF/blob/main/docs/2026-12-14-product-review-v0.2.md), [discovery and social contract](https://github.com/PseudoPau/WhatIF/blob/main/docs/discovery-social-spec.md), [evaluation plan](https://github.com/PseudoPau/WhatIF/blob/main/docs/evaluation-plan.md). M0 browser checks/refactor, then M1 discovery spike before expanding the visual world. No new runtime tests or dependencies were introduced by this review.

## v0.2 closed-loop slice

[Run and verify the newer prototype](v02/README.md). P0 above is preserved. [Evidence and limitations](../evals/runs/2026-12-14-closure-slice.md).

## v0.4 integrated runtime

[Run instructions](v04/README.md) · [Evidence](../evals/runs/2026-12-14-v04-integration.md). Supersedes old experience for testing; older versions remain. Actual real-model and real-browser acceptance pending.
