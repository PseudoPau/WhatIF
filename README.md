# What If

因我而生，与我共同生活，却不完全等同于我的数字存在。

What If explores a persistent digital persona that wanders through possible lives, returns with discoveries, and grows through its own experiences. It aims to broaden human possibilities and reasoning, not replace human judgment.

## Status · 2026-12-14

Product and architecture review v0.2 complete. A [source-grounded closure slice](https://github.com/PseudoPau/WhatIF/blob/c4f7352091a364fd1678fe1cab8ca8a77d355bd6/prototype/v02/README.md) with frog interaction is now available on prototype/life-loop. 16 grouped domain and 8 mock-DOM checks passed. Actual browser, live model/retrieval, comparative discovery quality, background runtime and social exchange remain unverified or pending. No paid service enabled.

## Design & production

- [Founding philosophy v0.1](docs/2026-12-14-product-foundations-v0.1.md) — historical archive, unchanged.
- [MVP 0.1 brief](docs/2026-12-14-mvp-production-brief.md) — original baseline, superseded in execution order.
- **[Product & architecture review v0.2](docs/2026-12-14-product-review-v0.2.md)** — current decisions, competition, reuse shortlist, code audit, production gates.
- [Discovery & Artifact / Social Protocol](docs/discovery-social-spec.md) — output contract and two-persona experiment.
- [Evaluation & retrospective](docs/evaluation-plan.md) — hypotheses, comparison, hard gates, user study and review cadence.

## Current production sequence

M0 baseline/refactor and browser checks → M1 real discovery and curation spike → M2 complete single-persona life loop → M3 local two-persona social experiment → M4 experience iteration and bounded background runtime (if justified).
M1+M2 constitute the intended minimum product; M3 is a separate validation slice. Use existing open-source components after a small fit test; keep model/harness replaceable. Record real versus simulated behavior, failed tests and costs. Preserve historical design notes.


## Implementation evidence

- [ADR-002: Architecture serves the loop](docs/decisions/ADR-002-efficient-closure.md) — current low-overhead implementation decision and limitations.
- [Run the small version](https://github.com/PseudoPau/WhatIF/blob/c4f7352091a364fd1678fe1cab8ca8a77d355bd6/prototype/v02/README.md) · [Retrospective](https://github.com/PseudoPau/WhatIF/blob/c4f7352091a364fd1678fe1cab8ca8a77d355bd6/evals/runs/2026-12-14-closure-slice.md).

## v0.3 / Life → Journey → Postcards

[Historical v0.3 UX revision](docs/2026-12-14-v03-life-postcards-review.md) · [Run instructions](https://github.com/PseudoPau/WhatIF/blob/d0d45ea8313c4caa6ff44231621c596ca371621a/prototype/v03/README.md) · [Single HTML](https://github.com/PseudoPau/WhatIF/blob/d0d45ea8313c4caa6ff44231621c596ca371621a/prototype/v03/index.html). Replaces dashboard UX with life anchors, state-driven frog travel and swipeable discovery cards. Domain and 10 mock-DOM checks passed; visual and live-model acceptance remain pending. v0.2 remains available; v0.3 currently uses offline snapshots only.

## v0.4 / Living Interest Map — current experience specification

**[产品体验规格 v0.4](docs/2026-12-14-v04-product-experience-spec.md)** · Current product and interaction design baseline: a single lightweight scene, a living interest map (past exploration / current weights / future suggestions), state-driven cat journeys through abstract islands, swipeable discoveries, and a bounded AI pipeline. Supersedes the v0.3 three-screen main flow; ADR-002 and prior evaluation/safety contracts remain in effect. Design agreed in direction; implementation, real-browser and real-model evaluation pending. v0.3 remains runnable as historical baseline.

### v0.4 / Archipelago UI

[群岛前台制作任务书](docs/2026-12-14-v04-archipelago-ui-brief.md) — current visual and interaction contract: island area = accumulated exploration, glow = current user interest, floating islands = future suggestions; minimal labels, a cat, one scene, draggable seed and swipeable postcards. Supersedes frog/radial-map visual direction for v0.4 only; earlier prototypes unchanged. Implementation and validation pending.

### Archipelago study 02 / 手绘长卷

[可拖动构图样稿](https://github.com/PseudoPau/WhatIF/blob/78d6bf9c70aa74dbc15c4f7524890651ea2cb3a3/prototype/v04/studies/archipelago-study.html) · [更新的 UI brief](docs/2026-12-14-v04-archipelago-ui-brief.md). Independent visual/interaction study; pannable world, uneven islands, hand-drawn cat and icons. No real model, journey, or persistence in this study; browser and visual acceptance pending.

### Differentiation gate (proposed)

[Competitive desk review and overdesign gate](docs/2026-12-14-v04-differentiation-gate.md) — Moonchi/Nomi/Dots/Crate overlap; candidate discovery-to-action loop; cheapest discriminating experiment and stop criteria. No implementation or market validation yet.


## v0.4 / Integrated verification slice — current runnable version

[运行说明](https://github.com/PseudoPau/WhatIF/blob/57cf74c5102499a1203c6d5c3d48bc6bea5ac34c/prototype/v04/README.md) · [整合验证记录](https://github.com/PseudoPau/WhatIF/blob/57cf74c5102499a1203c6d5c3d48bc6bea5ac34c/evals/runs/2026-12-14-v04-integration.md). The cat/archipelago, conversation, postcards, journal, user judgments and actual-attempt records now use a single local backend and domain engine. Default snapshot mode; explicit opt-in local Ollama + Wikipedia live adapter. Three journeys and feedback persistence tested with actual UI scripts in simulated DOM/transport, 14 grouped domain/adapter, 7 service, 15 integration checks; real browser/HTTP/disk smoke and real model remain unexecuted. No new runtime dependencies or paid calls. Supersedes earlier UI studies for functional verification, not a validated MVP or market claim. Stop adding features; execute real model and isolated comparison next.


### v0.4.1 / Experience acceptance revision
[运行与复盘](https://github.com/PseudoPau/WhatIF/blob/8280aa25e0de2274d142b21c6d699d17f7ed630c/prototype/v04/README.md)：用户试用发现即时归来、假对话、地图到访和来信绑定、卡片层次不清。新版按本地服务时钟进行两站有界探索，停驻/比较/策展/归途后才发信；到访与产出分离。无模型仅记录文字，真实对话可独立开启。卡面和详情分离，地图不强制跟随，支持定位猫。11 项节奏/服务替身测试及 20 项 UI 组合模拟通过；真实浏览器、HTTP 与模型待实测。默认 15s/阶段是暂定体验参数，不是开放式长期自主生命。此修订取代先前“关闭网页即停止”描述；本地 Node 服务必须持续运行。


## Current direction — Discovery first

[ADR-003 / Discovery first](docs/decisions/ADR-003-discovery-first.md) records the user-approved narrowing after a four-card qualitative experiment in ordinary ChatGPT. One real, worthwhile discovery at a time; open → discover → experience → judge → continue. Curation and lightweight feedback/history are primary. Cat, archipelago and travel remain preserved experimental assets, not prerequisites. Freeze expansion of journey/persona/social systems. No evidence yet that a standalone app beats ordinary AI; compare before rebuilding. This decision supersedes travel-first prioritization, not historical test records.


### Discovery 0.1 implementation
[Run guide and evidence](https://github.com/PseudoPau/WhatIF/blob/56527beddcd1017b2650c9ad4bdef1aba7c8acc4/prototype/discovery/README.md). A separate, lightweight single-card slice with eight editorial seeds (four previously accepted, four new), source entry, neutral next, keep/pass, undo, optional reason, searchable saved/history and local persistence. No cat, map, forced travel or configuration UI. Optional local Ollama + opt-in Brave search adapter; provider may charge, no actual external API/model requests performed. Search result selection is grounded in returned candidate IDs, but full text and quality are unverified. 14 domain checks, 5 injected adapter contract checks, 8 simulated UI/storage checks passed. Real browser/layout, real live research and comparison against chat remain unvalidated. Old v04 is preserved. Commit 56527beddcd1017b2650c9ad4bdef1aba7c8acc4.
