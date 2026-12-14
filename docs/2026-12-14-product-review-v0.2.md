# What If / 产品与架构审查 v0.2
日期：2026-12-14｜状态：三轮桌面审查完成，待工程 spike 与用户实验。不是已验证结论。
历史基线：[思想档案 v0.1](2026-12-14-product-foundations-v0.1.md) · [制作任务书](2026-12-14-mvp-production-brief.md)。
代码基线：prototype/life-loop @ 2ee3aa612684ae93f0a5d98423a8cb9b903ddb59；index.html blob a235e7e1f68aa850eee254bb376522cf1fee7123。
本次只改文档，不变更代码、安装依赖、开通付费服务或合并分支。

## Review 1 / 产品、竞争与价值
产品：从用户授权痕迹中诞生的持久数字人格，在有限资源下自主探索并带回可参与的发现，帮助人发现生活、认知和关系的可能性。伙伴关系不等于真人意识或对外代表权。
初期用户假设：有未展开兴趣、经常收藏/思考但没有明确搜索任务、愿意尝试新事物的个人。核心 JTBD：在没有明确问题时获得有个人关联、有意外性、有根据的新发现，并能接着探索。非高频使用也可以成功；不以留存和成瘾为目标。首轮招募可从本人及 3–5 位自愿体验者开始，不代表市场结论。
竞争参考（2026-12-14 查阅公开资料）：
- OpenAI Dots 官方 [Help](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)、[定位](https://openai.com/business/dots/)：持久上下文、云电脑、主动工作；不是因为换一个青蛙形象就有壁垒。
- [Generative Agents](https://arxiv.org/abs/2304.03442) / [代码](https://github.com/joonspk-research/generative_agents)：观察、计划、反思与社会行为研究。Apache-2.0 代码许可；论文中的可信行为不等于验证本产品价值。
- [AI Town](https://github.com/a16z-infra/ai-town) / [架构](https://github.com/a16z-infra/ai-town/blob/main/ARCHITECTURE.md)：MIT starter，已有共享状态、模拟与角色社交，是直接对照和可复用候选。资产逐项核查许可。
差异假设：探索场（非语言调节）、人格演化（可追溯并实际影响未来）、发现策展（证据+关联+创作+可进入的世界）、社会关系（授权的共同经历）。任何单点都可能被基础平台吸收；累积世界与社会关系不是天然壁垒，不靠锁住用户数据制造壁垒。可导出、模型可替换。用同模型、预算、素材的通用 prompt/定时推荐/What If 作对照；Dots 若有实际可用权限再比较，明确不可比因素。
产品价值门槛：先证明带回来的东西值得看，再证明持续主体与交互产生额外价值。若单次通用提示词足够，保留轻量 Skill 而非独立产品；若只有角色动画有趣，调整体验而不夸大 AI 价值。

## Review 2 / Build vs Buy / 架构决策
候选仅为文档级筛选，未安装或运行、未锁版本；实际引入前检查选定 commit 的许可证、依赖、安全、维护、费用、迁移和数据流。禁止为了用框架而重写整个项目。

| 层 | 候选与证据 | 决策与理由 |
|---|---|---|
| Harness / workflow | [Mastra](https://github.com/mastra-ai/mastra) TypeScript、workflow、memory，核心 Apache-2.0；[OpenAI Agents SDK](https://github.com/openai/openai-agents-python) Python、guardrails、sessions、tracing；[LangGraph](https://github.com/langchain-ai/langgraph) MIT，候选持久工作流 | TS 本地服务先比较 Mastra 与薄原生 adapter；选择一个，不同时引入三个。Python 方案仅备选。以单次 bounded journey、恢复、结构化输出、usage 计量验证 |
| Skills | [Agent Skills](https://github.com/anthropics/skills) SKILL.md 结构；[MCP](https://github.com/modelcontextprotocol/modelcontextprotocol) 工具/资源协议 | 采用轻量可移植技能目录；工具接口先内部，需外接才用 MCP。技能不能授予权限 |
| 记忆 | SQLite / [sqlite-vec](https://github.com/asg017/sqlite-vec)；[Letta](https://github.com/letta-ai/letta) 状态记忆参考（其 README 指向 letta-code 当前源码） | SQLite 事件、实体边与人格投影为 canonical；先 FTS/标签，向量检索按召回实验启用，embedding 可重建。不直接接管全部记忆框架 |
| 世界/社交 | AI Town、Generative Agents | 参考行为和世界模拟、评估局部复用，不整仓 fork；空间运动不等于认知漫游 |
| 交互 | [xyflow](https://github.com/xyflow/xyflow) MIT 节点图 | 需要复杂图操作时 spike；色盘与角色动画可先 SVG/Canvas，避免图编辑器感 |
| 评测 | [Promptfoo](https://github.com/promptfoo/promptfoo) MIT，模型对照/断言/红队；[Playwright](https://github.com/microsoft/playwright) Apache-2.0 浏览器测试 | P0 先 node:test + Playwright；P1 用 Promptfoo 或等价轻量 runner 测真实模型。测试数据为合成/同意样例；禁默认上传私人 trace |
| 跨主体通信 | [A2A](https://github.com/a2aproject/A2A) / [spec](https://github.com/a2aproject/A2A/blob/main/docs/specification.md) 消息、任务、artifact、认证声明 | 本地协议先实现；保留跨平台 adapter。A2A 不是关系、隐私、同意或撤回系统 |

### ADR-001 / 领域内核独立于 Harness（建议采纳）
UI -> API/command -> Domain Runtime (curiosity policy, journey state, memory, curation, relationship) -> ports -> provider/harness, retrieval, storage, scheduler, transport.
Domain owns canonical state, hard policy, budget, idempotency, permissions and provenance. LLM only proposes structured candidates/insights; cannot directly modify state or grant itself tools. Runtime uses one model per run, replaceable fake/live adapters. Suggested TypeScript monolith first; no microservices. Separate UI, engine, adapters, fixtures, evals. Keep existing P0 as baseline rather than big-bang rewrite.
Ports: Model.generate(schema,context,limits), Search.retrieve(query,scope), Memory.query(namespace,query), EventStore.append(expectedVersion,event), Clock.now/tick, Budget.reserve/settle, Skill.invoke, SocialTransport.send. Version interfaces; no vendor IDs as domain IDs.
State machine: dormant -> choose -> explore -> reflect -> curate -> return or rest -> next journey. Failure -> record/retry with cap/rest. Event timestamps separate wall time, simulation tick and story era. Replay is read-only, deletion/correction propagates through derived artifacts and embeddings. Append-only except authorized erasure; do not retain erased personal data in logs.
State/data: PersonaId, ownerId, memory scope (inherited/own/shared), Seed, Journey, Event, Artifact, WorldNode/Edge, InterestDelta, Consent/Relationship, BudgetLedger. Per-persona state and store authorization from day one even local. Graph is a projection of artifacts and evidence; graph nodes can grow, merge with trace, be revisited; not a fixed global map.
Curiosity score is testable policy: relevance to user + acquired interest + information gap + continuity + novelty - repetition - cost, with explicit field settings. User modifies field not historical persona. Interest updates should depend on specific discoveries, not merely exposure; versioned deltas and decay candidates; support revisit. Hard filters for data/permissions/safety/budget before ranking and on execution. Notification decision separate from exploration. Do not imply subjective thought or feelings.
Skills candidate set: propose-journey, retrieve-source, compare-perspectives, simulate-counterfactual, curate-discovery, create-artifact, reflect, social-exchange. Store SKILL.md, schema, fixtures, evaluation tests; use existing tools to implement, not eight independent agents.
Cost: per-journey caps on calls, tokens, money, time, search; reserve before tool/model invocation, settle actual usage, unknown usage counted conservatively; retries consume budget. Cancellation, failure/partial results visible. No paid model/service without permission. Tool results untrusted: prompt injection cannot override policy, no private memory in search queries by default, no arbitrary code/third-party outbound actions in MVP.

## Review 3 / 代码差距、范围与发布门槛
静态审查实际 HTML：choose() 对固定 WORLD 的未访问节点全局打分，12 个节点每个仅一次；step() 每三次发现返回并拼接最后节点通用问题；own 兴趣每次访问标签固定加 0.8；addSeed() 仅精确匹配标签；预算固定 12、只减访问数；状态 localStorage 且刷新暂停，浏览器关闭不执行。原型 README 记录既往纯 JS 测试，未实际浏览器验收。本轮未重跑测试。
具体缺口：
1. P0 地图固定、产出是内置描述组合，没有真实发现/策展/创作、自由对话或可扩展世界；这是最大风险。
2. “人格”只累计访问次数，不区分探索价值与重复暴露；没有独立记忆来源、事件 ID、schema 迁移或单种子撤回。
3. 三个滑条而非二维探索场；时间时代是软评分偏置；预算不可设、无补给；交互与 engine 同文件。暂停及加速已实现；真实后台未实现。
4. 单主体，未定义关系协议、消息授权及共同产出。不要因此先建多人服务。
5. UI 不是经过验证的趣味性；浏览器验收、可访问性、移动布局尚待测。

新顺序（取代旧 P0–P3 顺序，历史不覆盖）：
- M0 / 基线：保留 P0，拆可测试 domain + fixture；Playwright 验收出生、控制盘、状态、持久化、暂停、数据删除；引入事件版本。以低成本本地执行。
- M1 / Discovery spike（最高优先）：同一组种子，真实来源检索与模拟/创作分开，完成真实素材→关联→创作或发现→可继续操作的 artifact。与 prompt baseline 对照；只做 3–5 个主题切片；未授权付费时用录制 fixtures，不宣称 live。若没有内容增量，不扩建角色或后台。
- M2 / 单主体：连续三次自主旅程、可解释兴趣变化、可操作探索场、世界增长、重逢和本地持久化。真实模型 adapter 与 deterministic adapter 同契约。完成最小体验及 paired eval。
- M3 / 双主体本地实验：不同 seed/记忆与关系；授权、相遇、交换公开 artifact、共同创作、撤回；比较独自探索与交换后的增量。用虚构用户，不收真实他人数据；先本地同进程。
- M4 / 体验与运行：角色动作和视听风格、3–5 人探索性测试；真实后台调度、同步与外部 A2A 仅在价值与成本成立后。真实后台若对陪伴假设必要，独立小规模授权测试；不要把模拟时钟冒充后台。
正式 MVP = M1+M2 的完整闭环；M3 是并列验证切片，不以真实多人上线阻塞单主体。可观察的趣味性每阶段都验收。
见 [产出与社会协议](discovery-social-spec.md) 和 [评测与复盘](evaluation-plan.md)。
下一步：实现 M0/M1 的 adapter spike 与实证；尚未确认模型/供应商、付费额度、最终形象或部署。
