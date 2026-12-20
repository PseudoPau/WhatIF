# Mori 的岛 · DeepSeek 版

这个分支独立部署网站和同源聊天接口。原有 GitHub Pages 不受影响。不要把此部署分支合并到 gh-pages。

## 站点所有者一次性配置

在 Cloudflare Workers 中导入本仓库，选择 mori-cloud 分支，根目录保持默认。不要打开其他分支的自动部署。构建命令留空，部署命令为 npx wrangler deploy。若控制台要求先部署一次，未配置密钥时聊天接口只返回 503。

在 Worker 的 Settings → Variables and Secrets 中添加 Secret，名称为 DEEPSEEK_API_KEY，值填入自己的 DeepSeek API 密钥，保存并部署。只在服务端 Secret 中填写。不要写入仓库、公开变量或前端。把部署后的站点地址交给访客。

也可以使用 Node 22+ 和已授权的 Wrangler：
```
npm install
npm test
npx wrangler deploy
npx wrangler secret put DEEPSEEK_API_KEY
```

## 验收

从档案室进入第 17 卷磁带，点“拿去问 Mori”，询问盒子标签和录音哪里不一致，然后追问。刷新后检查本机记录，清空后检查是否回到空白对话。npm test 使用模拟请求，不调用付费接口。

## 运行范围

访客发送时将输入、最近四轮文字和选中物品编号发给 Worker。Worker 按服务端角色与馆藏构造模型请求。对话保留在浏览器，应用后端不保存对话正文。DeepSeek 会接收生成回答所需内容。请勿输入隐私信息。服务端使用短期网络地址摘要进行限流。

默认模型 deepseek-flash。单条最多 600 字符，每次最多生成 300 tokens。每个 IP 每自然分钟 6 次，全站每 UTC 日 100 次尝试，包含失败的上游调用。限额按请求次数计算，并非金额预算。费用由 API 账户承担。可修改 wrangler.jsonc 中的变量后重新部署，DAILY_LIMIT 设为 0 会暂停模型请求。面向大流量开放前应另配滥用防护。
