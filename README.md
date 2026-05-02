# DE Tools Astro Template

一个面向德国用户的轻量工具站模板，技术栈是 **Astro + TypeScript + 原生 CSS + Cloudflare Workers Static Assets**。

设计目标：

- 默认静态 HTML，工具交互只加载很少的 JavaScript。
- 通过配置文件统一控制站点信息、导航、SEO、AdSense、工具页内容。
- 德国本地化：`de-DE` 数字格式、欧元格式、Impressum / Datenschutz / Cookie 链接、偏克制可信的 UI。
- 适合批量做简单工具页，靠 SEO + AdSense 获取流量。

## 环境要求

Astro 6 需要 Node.js 22.12.0 或更高版本。本模板已经包含：

```txt
.nvmrc
.node-version
```

## 快速开始

```bash
pnpm install
pnpm dev
```

访问：

```txt
http://localhost:4321
```

构建：

```bash
pnpm build
pnpm preview
```

Cloudflare Workers 本地预览：

```bash
pnpm cf:dev
```

Cloudflare Workers 部署：

```bash
pnpm cf:deploy
```

也可以在 Cloudflare Workers 控制台连接 Git 仓库：

```txt
Build command: pnpm build
Root directory: /
Deploy command: pnpm exec wrangler deploy
Node version: 22.12.0+
```

## 配置入口

核心配置在：

```txt
src/config/website.ts
src/config/tools.ts
```

`website.ts` 控制站点级配置：

```ts
export const websiteConfig: WebsiteConfig = {
  site: {},
  ui: {},
  metadata: {},
  legal: {},
  ads: {},
  analytics: {},
  consent: {},
  features: {},
  navigation: {},
  i18n: {},
};
```

`tools.ts` 控制工具页：

```ts
export const tools: ToolConfig[] = [
  {
    slug: 'mehrwertsteuer-rechner',
    title: 'Mehrwertsteuer-Rechner Deutschland',
    description: '...',
    calculator: {
      type: 'vat',
      fields: [],
      results: [],
    },
    content: [],
    faq: [],
  },
];
```

新增一个简单工具的推荐流程：

1. 在 `src/config/tools.ts` 增加一个工具配置。
2. 如果已有 `calculator.type` 可复用，只需要改字段和文案。
3. 如果需要新算法，在 `src/scripts/calculators/` 新增一个计算模块。
4. 在 `src/scripts/tool-loader.ts` 的 `calculatorModules` 里注册它。

## 已内置示例工具

- `/mehrwertsteuer-rechner/`
- `/prozentrechner/`
- `/bmi-rechner/`
- `/zinseszins-rechner/`

## AdSense 配置

默认关闭广告，避免影响开发和 PageSpeed。

在 `src/config/website.ts` 中修改：

```ts
ads: {
  enabled: true,
  provider: 'adsense',
  adsenseClient: 'ca-pub-XXXXXXXXXXXXXXXX',
  lazyLoad: true,
  reserveSpace: true,
  slots: {
    afterTool: { enabled: true, slot: '1111111111', minHeight: 280 },
    inArticle: { enabled: true, slot: '2222222222', minHeight: 280 },
    sidebar: { enabled: true, slot: '3333333333', minHeight: 280 },
    homeInline: { enabled: false, slot: '', minHeight: 250 },
  },
}
```

面向德国/EU 流量时，请接入合规 CMP，并确保在用户同意前不要加载不该加载的追踪脚本或广告个性化逻辑。

## 法务页面

模板包含占位页面：

```txt
/impressum/
/datenschutz/
/cookie-einstellungen/
```

上线前必须替换成你的真实信息。这不是法律意见。

## Cloudflare Workers API

示例 API：

```txt
src/worker.ts
```

请求：

```bash
curl -X POST https://your-domain.de/api/feedback \
  -H 'content-type: application/json' \
  -d '{"tool":"mehrwertsteuer-rechner","message":"Sehr hilfreich"}'
```

这个 Worker API 没有数据库，仅返回 JSON。你可以把它扩展为写入 Cloudflare KV / D1 / R2 或转发到邮件服务。

## 性能策略

- 不使用 React/Vue SPA。
- 不使用 UI 组件库。
- 不使用外部字体。
- 工具算法按需动态 import。
- 每个广告位预留高度，减少 CLS。
- 图片极少，logo/favicon 用 SVG。
- 默认静态生成，Cloudflare CDN 分发。

## 目录结构

```txt
src/
  components/        页面组件
  config/            站点配置与工具配置
  layouts/           BaseLayout
  lib/               SEO、URL、工具辅助函数
  pages/             Astro 页面和 XML/TXT endpoint
  scripts/           客户端工具脚本
  worker.ts          Cloudflare Workers API 入口
  styles/            全局 CSS
  types/             配置类型
public/              静态资源和 Cloudflare _headers
```
