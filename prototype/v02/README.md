# What If / v0.2 生命闭环验证版

**可运行，不等于已验证产品价值。** 本版本不替代 v0.2 正式 MVP（M1+M2）的真实模型、对照和用户评测要求。

## 直接体验

从私有仓库下载 `prototype/v02/index.html` 原始文件，在浏览器打开。零运行时依赖，无 API key；文件模式的 localStorage 行为因浏览器而异。推荐 Node.js 20+ 本地 HTTP：

```sh
git clone --branch prototype/life-loop https://github.com/PseudoPau/WhatIF.git
cd WhatIF/prototype/v02
node server.mjs
```
打开 http://127.0.0.1:4317/ 。服务器默认不联网、不调用模型。
已有仓库可 fetch 后 checkout prototype/life-loop，再 pull；请保留未提交改动。

最短体验：选择“建筑、植物、时间” → 让它诞生 → 速度调 4×/8× 或暂停后单步 → 观察青蛙收拾行囊/旅行/观察/整理/归来 → 打开真实来源与假设实验 → 调节参数 → 点“继续探索” → 下一旅程候选受到反馈影响 → 刷新后检查历史与兴趣。默认 12 个模拟访问额度，2 次访问/旅程，支持手动补充。只显示访问过的地图节点。小青蛙可点击互动。

## 最小架构与取舍

- engine.mjs：纯 JS 领域状态机、候选策略、事件、预算、素材、策展、反馈、人格与持久化合约；9 条人工核查出处的公开资料快照，3 类概念实验；无外部运行时库。
- app.js + shell.html + style.css：非语言探索场、事件驱动角色动画、动态轨迹、可参与的发现；index.html 为单文件发布产物。运行 node build.mjs 重建，不手改生成包。
- server.mjs：可选的本地 HTTP/外部资料/本地模型适配层。没有配置时只是本地静态服务器。
- engine.test.mjs、ui.test.mjs：Node 标准库测试，无需安装依赖；browser-smoke.mjs 为待运行的可选 Playwright 实浏览器检查。先不引入通用 Harness 框架、向量数据库、图数据库、消息队列或 A2A；保留接口/领域状态，待真实瓶颈或需求出现才引入。

## 可选真实能力（未实测）

```sh
WHATIF_NETWORK=1 node server.mjs
# 如已自行安装并启动本地 Ollama，再用本地模型名称：
WHATIF_NETWORK=1 WHATIF_OLLAMA_MODEL=你的本地模型名 node server.mjs
```
启动后在“运行与数据”中明确开启实验模式。每次旅程最多一次 Wikipedia 公共主题检索（最多 2 条）及一次本地模型策展；模型获得两条公开资料与概念实验，不接收原始私人种子。输出只作为推演，允许通过受控标签微调后续兴趣。服务器绑定 localhost，有请求上限（每次启动 30 次搜索、12 次模型）、请求大小、串行及超时；不启用云端收费服务。须自行确认本地模型实际本地执行。网络失败或模型不可用时明示规则回退。该路径仅通过语法与输入合约检查，未配置/运行真实网络和模型，不能宣称已经有 AI 自主探索结果。

## 验证

```sh
node engine.test.mjs
node ui.test.mjs
```
2026-12-14：从 GitHub 重新读取候选版本后，在 JS 执行环境执行同源领域断言 16 组、模拟 DOM 交互检查 8 项通过；发布 HTML 与源文件拼接一致。首轮浮点分值精确相等的测试失败，已改为容差比较；首轮模拟 DOM 缺少 AbortController，已补测试环境替身。无真实浏览器、外网请求或真实模型运行验证；可选 browser-smoke.mjs 尚未运行。实际动画与布局需验收。

边界：快照是在本轮研究中人工选择并概括的 UCL、Public Art Fund、Kew、NPS、Exploratorium、Library of Congress、NASA 真实出处，不是运行时 AI 检索。规则组合存在模板化，尚未验证新意或超过通用 Agent。兴趣变化是候选算法，不代表真正人格；图为概念示意非物理模拟。没有后台、多人社会、跨平台授权协议、通用语义检索、完整数据撤回或用户验证。移除种子保留独立公共资料历史；清除全部数据可重置。真实资料/虚构/模型推演均分别标记。
