# 本轮本地验收 / DeepSeek Discovery
在仓库根目录：git fetch origin && git switch prototype/life-loop && git pull --ff-only
cd prototype/discovery
node --version # Node 20+
node test.mjs && node deepseek.test.mjs && node desk.test.mjs && node post.test.mjs && node ui.test.mjs
# 在本地终端输入密钥，不要粘贴给 AI、不要提交。
# macOS zsh:
read -rs 'DEEPSEEK_API_KEY?DeepSeek API key: '; echo
export DEEPSEEK_API_KEY
WHATIF_LIVE=1 WHATIF_DESK_FILE=.local/acceptance-desk.json node server.mjs
# 另一个终端，在同目录（不需密钥，server 负责）：
node live-smoke.mjs
# 打开 http://127.0.0.1:4319/
只看三件事：新的发现是否值得打开；连续内容有没有发展同一个问题；图片与页面实际匹配。复制 smoke 输出（不含密钥，可能含作品页面内容）与截图即可。若要验证自己的札记进入 DeepSeek，明确选择 WHATIF_SEND_NOTES=1 重启；否则不发送私密札记。不要转发他人私密来信。测试会实际产生API费用，最多3轮（每轮1搜索、1读取、3模型调用），实际无结果可能少于上限。此脚本不自动宣告内容质量通过。
