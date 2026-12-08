# Altaimobi 金融保险资讯站（ai1–ai100）

同一套中文金融与保险行业资讯（原「科技科普」栏目，2026-12-08 起改版；往期科技稿保留可访问），100 个不同排版站点：`ai1.altaimobile.com` … `ai100.altaimobile.com`。

与早报站 [ai.altaimobile.com](https://ai.altaimobile.com)（仓库 `JH0N-SN0W/JH0N-SN0W.github.io`）**完全分离**，请勿改动该仓库的 CNAME / 内容 / 例程。

## 规则摘要

- 每天新上线 **5** 个站点（共享内容、不同版式）。
- 每个已上线站点每天更新 **5** 条新资讯（金融：银行/证券/基金/支付/监管/利率；保险：产品/理赔/监管/再保险；须用央行、监管机构、交易所公告等一手或权威来源）（全站共享同一批新稿，各自版式渲染）。
- 配图：可再分发实拍图（优先 Wikimedia / 公有领域），入库，不热链；中文图注含来源、许可、原页链接。
- 页脚标明 Altaimobi 资产；无广告伪装、无假热度、无跳转劫持。

## 本地

```bash
npm run build
npm run preview   # http://127.0.0.1:8787/?site=ai1
```

## 目录

- `content/` 共享稿件与图片
- `themes/registry.json` 100 套主题（ai1–ai5 手搓，ai6–ai100 确定性生成）
- `src/render.mjs` HTML 渲染
- `scripts/build.mjs` 构建 `dist/aiN/`
- `worker/` Host 路由 Worker
- `docs/DAILY.md` 每日更新与第 2–20 天上线清单

## Cloudflare

- Account: `db8b413c2b97496302d355c1c0b4c894`
- Zone `altaimobile.com`: `d3bc237d5d7a776949c3e0afa7b8e506`
- Worker 名建议：`altaimobi-science-sites`
- 只为 `ai1`–`ai100` 增加记录；**不要**改 `ai` / `ads` / `shop` / 根域。
