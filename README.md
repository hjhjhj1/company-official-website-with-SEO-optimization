# company-official-website-with-SEO-optimization
构建“带 SEO 优化的公司官网”
技术
Nuxt 3.9（SSR 模式）
只用 Nuxt 自带功能，不引入额外 HTTP 库
样式 Tailwind CSS
功能
首页（/）：
使用 app.head 配置全局 SEO（title、description、keywords）
关于我们（/about）：
动态博客（/blog）：
用 pages/blog/[id].vue 实现动态路由，内容写死在 server/api/blog/[id].ts
404 页面：自定义 pages/404.vue，返回 404 状态码
部署：支持 npm run generate 生成静态站

开发一个带 SEO 优化的公司官网
技术
Nuxt
样式 Tailwind CSS
功能
首页（/）：
关于我们（/about）：
动态博客（/blog）：
404 页面：自定义 pages/404.vue，返回 404 状态码

