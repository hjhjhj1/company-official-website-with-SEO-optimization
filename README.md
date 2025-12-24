# 公司官网（带 SEO 优化）

## 项目概述
本项目是一个使用 Nuxt 3.9 构建的带 SEO 优化的公司官网，包含首页、关于我们、动态博客和 404 页面。

## 技术栈
- Nuxt 3.9（SSR 模式）
- Tailwind CSS

## 功能实现
### 首页（/）
- 使用 app.head 配置全局 SEO（title、description、keywords）
- 展示公司简介和核心优势

### 关于我们（/about）
- 展示公司详细信息
- 包含公司简介和使命

### 动态博客（/blog）
- 博客列表页面
- 用 pages/blog/[id].vue 实现动态路由
- 内容写死在 server/api/blog/[id].ts

### 404 页面
- 自定义 pages/404.vue
- 返回 404 状态码

## 部署支持
- 支持 npm run generate 生成静态站
- 生成的静态文件位于 .output/public 目录

## 项目结构
```
company-official-website-with-SEO-optimization/
├── .output/
│   └── public/
├── assets/
│   └── css/
│       └── tailwind.css
├── layouts/
│   └── default.vue
├── pages/
│   ├── index.vue
│   ├── about.vue
│   ├── blog.vue
│   ├── blog/
│   │   └── [id].vue
│   └── 404.vue
├── server/
│   └── api/
│       └── blog/
│           └── [id].ts
├── app.vue
├── nuxt.config.ts
├── tailwind.config.js
└── package.json
```

## 运行方式
- 开发模式：npm run dev
- 生成静态站：npm run generate
- 预览静态站：npx serve .output/public