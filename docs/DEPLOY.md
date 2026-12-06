# 部署说明

Account `db8b413c2b97496302d355c1c0b4c894` · Zone `altaimobile.com` `d3bc237d5d7a776949c3e0afa7b8e506`  
Worker：`altaimobi-science-sites` · assets binding 名：`ASSETS`

## 步骤

1. `npm run build` 生成 `dist/aiN` 与共享 `dist/images`
2. `node scripts/make-manifest.mjs`（hash = SHA-256 hex 前 32 位）
3. `POST /accounts/.../workers/scripts/altaimobi-science-sites/assets-upload-session` 提交 manifest
4. 对返回 buckets 中的 hash：`POST /accounts/.../workers/assets/upload?base64=true`（Authorization: Bearer 上传 JWT）
5. `PUT /accounts/.../workers/scripts/altaimobi-science-sites`：
   - `metadata.assets.jwt` = 完成 JWT（buckets 空时 session 直接返回）
   - `metadata.assets.config.run_worker_first = true`
   - `metadata.bindings = [{ "type": "assets", "name": "ASSETS" }]`
   - `main_module = index.js`（`worker/src/index.js`）
6. `PUT /accounts/.../workers/domains` 绑定 `aiN.altaimobile.com`（会自动建橙云 AAAA `100::`）
7. **禁止**改动 `ai` / `ads` / `shop` / apex 现有记录

## 说明

- R2 当前账户未开通（API 返回需在 Dashboard 启用）；本项目用 Worker Static Assets，不依赖 R2。
- 本地预览：`npm run preview` → `http://127.0.0.1:8787/?site=ai1`
