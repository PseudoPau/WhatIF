# ADR-003 / Discovery first
2026-12-14 · 用户确认「好，就这样」；接受产品收敛方向，不代表已经验证长期留存或批准重构。
## 观察
在普通 ChatGPT 对话中，不使用猫、群岛、旅行、专用记忆系统，连续呈现四个真实项目的发现卡片：Cities and Memory、WindowSwap、The Museum of Everyday Life、The Art of Google Books。用户表示有打开观看的冲动、期待下一张卡片，喜欢 WindowSwap、日常生活博物馆，并表示喜欢所有四个 case。这是单一用户的定性反馈，非盲评；尚无实际点击、停留、重复访问、长期兴趣变化或付费意愿数据。没有证据证明专用 App 比普通 AI 更好。
## 决策
What If 暂定义为「一个由 AI 持续策展、能够与你共同发展的个人好奇心空间」。探索不必是任务，也不强制产生创作成果。核心体验：打开 → 发现 → 体验 → 判断 → 继续。最小价值单元是一件出乎预期、确实值得观看或参与、有可信来源与可进入入口的发现。以 What If Discovery 为当前验证切片，而非重新命名整个项目。原始数字人格/共同生活愿景保留，作为后续待验证假设。
## 约束
- 不要求用户提出问题、编写 prompt、配置模型或等待模拟旅行；AI 搜索及策展是基础能力，技术配置放部署/开发者层。
- 每次只交付一个值得分享的对象；优先真实作品、项目、研究、生活切片、可参与实验，明确区分事实与推演。原始来源可达，图像来源明确、缺失时不用假图。无合格结果可空手，不凑数。
- 策展保持熟悉/陌生、相关/偶然、观看/参与、连续/跳跃的张力；喜欢不是主题锁定，下一张不必相似。明确的反馈、实际参与与暂定兴趣推断分开。
- 单卡短文、真实入口、留下/略过/下一张；收藏与可检索历史；可选对话和反馈理由。保留用户主动暂停、跳过、纠正；无强迫连续消费或人为等待。
- 猫与群岛降为可选表现层；只有能改善主动访问、非语言表达或趣味才重新进入主体验。旅行、复杂人格、社交、后台、无限世界及技术配置 UI 冻结；旧代码保留，不删除。
## 下一步验证（非本轮实现）
1. 先用普通 AI 的单卡方式延续 3–5 轮，记录真实选择、是否实际打开入口、理由（可选）与期待，不把表态当行为。
2. 最小可用切片用真实搜索、来源验证、去重、简单反馈/收藏/历史；对比相同上下文、预算、来源能力的普通 AI/Skill，独立状态、尽可能盲评。同一策展输出再比较专门卡片 UI 与普通聊天。
3. 若普通 AI 已充分满足需求，停在 Skill/Prompt；若主动性有增量，评估持续 agent；只有前台在低摩擦进入、探索乐趣或长期组织上有可观察增量，才继续独立 App。参照 differentiation-gate，不把四张喜欢的卡当市场验证。
## 实现状态
本次仅更新产品决策和文档；v0.4.2 与此前实验分支保留，未重构、未运行真实模型/浏览器、未增加费用。旧旅行规格作为历史设计，不再指导主流程开发。


### Discovery 0.1 implementation
[Run guide and evidence](https://github.com/PseudoPau/WhatIF/blob/56527beddcd1017b2650c9ad4bdef1aba7c8acc4/prototype/discovery/README.md). A separate, lightweight single-card slice with eight editorial seeds (four previously accepted, four new), source entry, neutral next, keep/pass, undo, optional reason, searchable saved/history and local persistence. No cat, map, forced travel or configuration UI. Optional local Ollama + opt-in Brave search adapter; provider may charge, no actual external API/model requests performed. Search result selection is grounded in returned candidate IDs, but full text and quality are unverified. 14 domain checks, 5 injected adapter contract checks, 8 simulated UI/storage checks passed. Real browser/layout, real live research and comparison against chat remain unvalidated. Old v04 is preserved. Commit 56527beddcd1017b2650c9ad4bdef1aba7c8acc4.
