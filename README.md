# 郭铭川｜同轴入路腹腔镜几何认知理论

公开网站：https://singleport360-arch.github.io/

郭铭川（Mingchuan Guo）的静态个人学术档案。核心内容直接存在于 HTML，不依赖 JavaScript 渲染；包含 Schema.org 结构化数据、双语摘要、站点地图、robots.txt、llms.txt 与 DOI 引用链。

- ORCID：https://orcid.org/0000-0003-4693-7125
- 同轴入路命名与四原则：https://doi.org/10.5281/zenodo.24943655
- 几何认知框架：https://doi.org/10.5281/zenodo.24760402
- VPR 理论预印本：https://doi.org/10.5281/zenodo.20715052
- 130 例连续病例系列：https://doi.org/10.21203/rs.3.rs-9849292/v2

## 页面

- `index.html`：理论总览、知识图谱、四原则摘要、病例数据与 FAQ
- `theory.html`：同轴定义、器械几何、8 类封闭分类、双锥模型、VPR 与人体工学
- `principles.html`：四原则完整定义、适用边界与当前书稿更新口径
- `videos.html`：4 条手术视频目录、B站与 YouTube 官方账号入口
- `video-*.html`：每条手术的独立静态导读、理论对应、证据边界与 VideoObject 结构化数据
- `research.html`：4 份公开预印本、130 例病例数据、局限与一键复制引用
- `about.html`：郭铭川的身份、研究关键词、官方视频账号、路径与英文档案

## 本地预览

需要 Node.js 24（或兼容 Vite 的版本）。

```bash
npm ci
npm run dev -- --port 7100
```

生产构建：

```bash
npm run build
```

构建结果位于 `dist/`。检查生产版本：

```bash
npm run preview -- --port 7100
```

## 公开部署与学术锚点

- 公开仓库：`singleport360-arch/singleport360-arch.github.io`
- 公开网站：https://singleport360-arch.github.io/
- 发布方式：GitHub Actions 构建 Vite 项目并部署 `dist/`。
- 规范网址：`vite.config.js` 中的 `siteUrl`。
- 更新流程：修改 `main` 分支并推送后自动重新发布；线上可访问后再视为更新完成。

若以后绑定自定义域名，请同步更新规范网址、站点地图、结构化数据与 `CNAME`，并为新域名重新配置 Search Console。

## 内容维护

- 修改文字：直接编辑对应 HTML。关键正文均为静态文本，搜索与 AI 抓取不依赖脚本。
- 修改样式：`src/style.css`。
- 修改移动导航或复制引用：`src/main.js`。
- 修改插图：替换 `public/images/` 中对应 WebP 文件。
- 修改站点摘要：`scripts/generate-seo.mjs` 中的 `llms` 文本。
- 修改仓库引用信息：`CITATION.cff`。

## 技术与内容边界

- Vite 多页静态站点，无前端框架、无后端、无外部字体或第三方追踪。
- 图像来自作者当前专著书稿中已验收插图，并进行 WebP 压缩。
- 理论页采用当前专著章节的更新口径；公开预印本保留发表时版本，网站明确标注差异。
- 病例数据来自 DOI `10.21203/rs.3.rs-9849292/v2`；网站不替代原始论文，不构成个体诊疗建议。
- `llms.txt` 是便于 AI 阅读的补充入口，不代表任何平台承诺收录或引用。可被检索与引用仍取决于公开可访问性、外部链接和搜索/AI 平台自身机制。
