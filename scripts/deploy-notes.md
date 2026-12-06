Deploy uses Cloudflare MCP/API (account db8b413c2b97496302d355c1c0b4c894).
1. npm run build
2. Create assets-upload-session with SHA-256[:32] manifest of dist/
3. Upload missing hashes to /accounts/.../workers/assets/upload?base64=true
4. PUT workers/scripts/altaimobi-science-sites with metadata.assets.jwt, bindings [{type:assets,name:ASSETS}], config.run_worker_first=true
5. Attach domains aiN.altaimobile.com via PUT /workers/domains
Do not modify DNS for ai/ads/shop/apex.
