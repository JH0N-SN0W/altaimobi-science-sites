# Google Ad Manager 开户工作台

一个静态开户引导页，用来组织 Ad Manager 开户准备并在浏览器本地记录已开通的网络。它会打开 Google 官方入口，生产网络由 Google 的注册和激活流程创建。

## 本地预览

在仓库根目录运行：

```sh
npm run gam:onboarding
```

然后打开 `http://127.0.0.1:4173`。服务器只监听本机回环地址，不会开放给局域网或公网。

## 当前功能

- 开户前核对 AdSense 账号、关联账号和网络设置。
- 一键打开 Google Ad Manager 官方入口。
- 在当前浏览器保存网络名称、网络代码、时区、货币和网站清单。
- 导出本地网络台账为 JSON。
- 页面不收集或保存 Google 密码、验证码、OAuth 密钥。

台账保存在浏览器 `localStorage`。清除站点数据会删除台账。页面没有服务端，也不会创建生产账号、添加 Ad Manager 网站或提交审核。

Google 的开户说明要求已有 AdSense 账号，并指出注册时会永久关联所选账号，部分情况需要联系 Google 完成开户。Ad Manager API 可以创建测试网络，但测试网络不能投放广告。正式开户请走官方入口。

- [Google Ad Manager 开户说明](https://support.google.com/admanager/answer/7084151?hl=zh-CN)
- [Ad Manager API 网络服务](https://developers.google.com/ad-manager/api/reference/v202608/NetworkService)
