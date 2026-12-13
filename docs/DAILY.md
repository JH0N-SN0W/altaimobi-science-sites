# 每日运维

时区：Asia/Shanghai（UTC+8）

## A. 每日内容更新（所有已上线站点）

1. 新写 **5** 篇英文（自 2026-12-13 起全英文：标题、导语、正文、图注、来源、免责声明）金融/保险行业资讯（一手或权威来源并附原文链接；不荐股、不荐保险产品；每篇合格配图入库；不再写科技/AI 类）。
2. 把 JSON 放进 `content/articles/`，更新 `content/articles.json` 与 `content/index.json`（可保留历史篇，首页一般展示最新 5 篇或按产品约定）。
3. `npm run build`
4. 部署 Worker + assets（见 `docs/DEPLOY.md`）。
5. 抽查任一 `aiN` 首页是否出现新稿。

命令：

```bash
cd /workspace/altaimobi-science-sites
# 编辑 content/ 后：
npm run build
node scripts/deploy-cloudflare.mjs   # 或按 DEPLOY.md 用 Cloudflare API
```

## B. 第 N 天新上 5 站（直到 ai100）

假设今天要上 `ai((d-1)*5+1)` … `ai(d*5)`：

1. 确认 `themes/registry.json` 中对应 id 已有主题（6–100 已预生成）。
2. 把这些 id 写入 `content/index.json` 的 `live_sites`。
3. `npm run build`
4. 为这 5 个主机名绑定 Worker 自定义域（API `PUT /accounts/.../workers/domains`）。
5. 确认 DNS 为代理（橙云）且未改动 `ai`/`ads`/`shop`/apex。
6. 部署最新 `dist/`。

## 第 2–20 天检查清单

- [ ] `live_sites` 只追加、不删除已上线 id
- [ ] 新建 5 站域名绑定成功并 HTTPS 可用
- [ ] 当日 5 篇新稿已进入共享内容并出现在全部 live 站
- [ ] 未触碰早报仓库与 `ai.altaimobile.com` DNS
- [ ] 例程汇报：成功只报成功；失败写明阻塞点
