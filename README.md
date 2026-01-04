# Vibe Codes

一个零构建的静态项目展示页（Project Showcase）。通过修改 `config.js` 即可配置页头信息、项目卡片列表与底部社交链接，适合用作个人作品集/开源项目集合页。

## 特性

- 纯静态：HTML + CSS + 原生 JS，无需打包构建
- 配置驱动：只改 `config.js` 即可更新展示内容
- 高质感 UI：噪点纹理、环境光晕、卡片悬停追踪光效
- 响应式网格：自动适配不同屏幕宽度

## 快速开始

```bash
npm install
npm start
```

启动后在浏览器打开终端输出的本地地址（通常为 `http://localhost:3000`）。

## 配置说明

编辑 [config.js](config.js) 中的 `appConfig`：

- `header`：页面头部标题、副标题与描述
- `socials`：底部社交链接
- `projects`：项目卡片列表

项目字段示例：

```js
{
  id: "my-project",
  title: "My Project",
  description: "一句话介绍你的项目",
  tags: ["TagA", "TagB"],
  link: "https://github.com/you/my-project",
  previewText: "VIEW REPO",
  color: "rgba(0, 242, 255, 0.8)"
}
```

注意：`index.html` 里 `config.js` 的引入必须在 `script.js` 之前，否则页面无法读取配置。

## 项目结构

- [index.html](index.html)：页面骨架（header/grid/footer 容器）
- [style.css](style.css)：整体视觉与交互样式
- [config.js](config.js)：展示内容配置（项目/社交/头部信息）
- [script.js](script.js)：渲染逻辑与卡片交互

## 部署

这是纯静态站点，可直接将以下文件部署到任意静态托管（GitHub Pages、Vercel、Netlify、Nginx 等）：

- `index.html`
- `style.css`
- `script.js`
- `config.js`
