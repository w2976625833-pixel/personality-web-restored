# 人格测试 Web App 恢复版

这是从 `D:\下载\app-debug.apk.1` 内部提取 `assets/public` 后恢复出的网页版。

保留内容：

- 首页
- 测试流程 `/quiz`
- 结果页 `/result`
- 分析页 `/analysis`
- 历史记录 `/history`
- 我的页面 `/me`
- 人格详情 `/personality/[type]`
- 原始 `_next/static`、CSS、JS、图片资源

运行：

```bash
npm install
npm run dev
```

打开：

```text
http://127.0.0.1:3002
```

手机同一 WiFi 访问时，把 `127.0.0.1` 换成电脑局域网 IP。
