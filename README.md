# MRK Mesh

MRK 官网，内容基于 Meerkat 项目的架构、结算账本与 Explorer 文档整理。

## 本地开发

需要 Node.js `>=22.13.0`。

```bash
npm ci
npm run dev
```

访问 `http://localhost:3000`。

## 构建

```bash
npm run build
```

项目使用 vinext，构建产物兼容 Cloudflare Workers。站点不依赖数据库、登录或外部运行时服务。
