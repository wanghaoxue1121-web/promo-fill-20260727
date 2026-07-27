# promo-fill 物料工作流展示站

**线上地址**：https://wanghaoxue1121-web.github.io/promo-fill-20260727/

「promo-fill · 宣传物料模板化生产工作流」的展示网站：从一张模板参考图到可编辑 Figma 设计稿的全自动化流水线。

## 内容

- **8 节点管线**：需求 → skill-preflight 前置调研 → 前置报告 Go/No-Go → template-builder 母版数字化 → 图片提取文案(v1.1) → scan_materials.py 扫描 → Figma 插件灌入 → 可编辑设计稿
- **四环节详述**：模板数字化（27 个 `{{slot}}` 槽位）/ 视觉提取文案生成 copy.txt / 一键灌入插件 / Kimi + Obsidian 双端 Skill 化交付
- **实战案例**：徐工自上料搅拌车（首稿）、萨奥太阳能移动灯塔（提取流程，单页到出稿约 15 分钟）

## 技术栈

React + TypeScript + Vite + Tailwind CSS + shadcn/ui（shibumi-style 模板定制）

## 本地运行

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 产物在 dist/，为纯静态站点
```

## 部署

`dist/` 是纯静态站点，可直接部署到 GitHub Pages / Vercel / Netlify。
