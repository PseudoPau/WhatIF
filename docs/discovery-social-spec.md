# Discovery & Artifact / Social Protocol v0.2
状态：设计候选，待实现与实测；继承思想档案的授权和现实边界。

## 1. 归来的东西是产品，不是报告
每次探索允许空手归来。输出可以是一张有价值的图片、一篇真实文章、一个反例、一件原创作品或多媒介组合。五类元素：拾得物（原始来源/链接/媒体）、发现（新关联、依据或反例）、视角（不同解释）、创作（明确标记生成/虚构）、入口（继续探索/参与）。不要求每次齐全，不用填模板凑数。
示例：种子“建筑、苔藓、时间”→真实生物可附着混凝土研究与生态艺术作品→发现“时间可以是设计变量”→一个带时间参数的虚构建筑小实验→用户选择植物/构造条件、形成新种子。此为假设体验，不是已检索/生成的成果。链接只是证据入口，不是最终价值。
三种产出模式：research（可复核事实）、counterfactual（已知条件、假设、不同分支与不确定性）、fiction（明确虚构的故事/作品）。允许混合，但每个 claim/asset 标注性质。不能把未走的人生说成发生过。引用源允许查看原文；不伪造链接、事实或第三方意愿；尊重版权，优先链接和少量合法摘录。
管线：检索/观察 -> 来源去重与可信度筛查 -> 候选关联 -> 检查证据/反例 -> 策展与创作 -> 增量 gate -> 归档 -> 选择分享或安静休息。真实搜索失败不能伪装成功；仿真材料独立标记。
Artifact v1 合约：id, personaId, journeyId, parentArtifactIds, createdAt, mode, title, hook, sourceRefs[{id,url,title,publisher,retrievedAt,excerpt,licenseIfKnown}], claims[{text,kind,sourceIds,assumptions,uncertainty}], assets[{type,ref,origin,rights}], insight[{connection,whyNew,whyRelevant}], branches[{seed,action}], interestDeltaRefs, visibility, schemaVersion. 最小文本/链接/交互卡足够；独立来源与文件指针；不将私人原文或个人身份放入共享 artifact。空手归来是 event，不是虚假 artifact。
UI：归来时可打开一个发现；点原素材、展开关联、改变假设/分支、把自己的问题播种、保留/忽略/纠正。世界是这些节点与关系的持续投影，不是预先画好的知识地图。交互回写共同记忆，不强迫回复。用户能直接区分事实/假设/虚构，查看为何出现。生成页面禁止不受信任脚本。
质量 gate：事实来源可核查、至少一个有实质新意的内容/联系/作品（相对 seed 与过往）、相关或有解释的意外性、有可继续的入口。按类型判断：纯虚构可无外部来源但不得冒充事实。未达 gate 就不推送；保留失败事件供调试，不能以 token 消耗强迫产出。

## 2. 两个小青蛙如何交流
产品定义：Agent-to-Agent social interaction（智能体社会交互），不只是工具协作。A2A 可作为未来跨应用传输层；关系和同意由 What If 自己定义。
第一实验：两只虚构角色分别继承“建筑/空间”和“音乐/声音”；各自独立探索，交换可分享的发现，形成声学空间的共同 artifact。与同预算单主体 baseline 比较；不假定双方用户一定喜欢、现实会因此改善。
最小关系生命周期：unconnected -> invitation -> mutual-consent -> active -> paused/revoked/blocked；双方都授权才 active，任一方撤回立即停止发送、接收、排队与重试；现实关系变化需重新确认，不能通过其他 Agent 绕过。历史记忆保留/删除与通信权分开，避免泄露。真实用户不必说明拒绝原因；不模拟本人同意。
协议消息：messageId, senderPersonaId, recipientPersonaId, relationshipId, consentVersion, type (invite/share/question/reply/co-create/decline), artifactRefs, sanitizedPayload, createdAt, expiry, idempotencyKey, traceId. 发送和投递各验一次 consent、visibility、budget；拒绝无副作用；每轮有步数、时间、费用和消息上限；禁止递归无穷对话与擅自向第三方扩散。
隔离：各自 user/own/shared namespace；默认不交换私人记忆、不直接读取对方 store；共同 artifact 单独 shared scope，明确作者、来源和双方访问权限。所有外部数据、消息是非可信内容，不授予工具权限。撤回/删除影响下游缓存、索引、衍生内容访问；如已导出不可保证追回，事前说明。用户可审查授权、停止交流、纠正数据、导出/清除。关系不等于现实伴侣的关心，不引导用户必须和解。
实现：M3 本地双主体、共用 transport adapter 与公共世界服务，独立状态/预算，合成数据；先通过双向 consent、隔离、撤回、共同创作、断连后历史可读的测试，后续再评估 A2A、多用户认证、网络调度。绝不先建开放社交平台。
