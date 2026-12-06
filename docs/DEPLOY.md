# 部署说明

## Worker + Assets

1. `npm run build` 生成 `dist/ai1`… 
2. 创建/更新 Worker `altaimobi-science-sites`（`worker/src/index.js` + `dist` assets）。
3. 对每个主机名执行 Attach Worker Domain：
   - hostname: `aiN.altaimobile.com`
   - service: `altaimobi-science-sites`
   - zone: `altaimobile.com` / id `d3bc237d5d7a776949c3e0afa7b8e506`
4. 若域名绑定未自动建 DNS，则仅新增 `aiN` 的 proxied 记录，勿改现有 `ai`/`ads`/`shop`/apex。

## 资产哈希

Workers Static Assets 的 manifest hash 为文件内容的 SHA-256 十六进制字符串（按 Cloudflare assets-upload-session 要求）。
