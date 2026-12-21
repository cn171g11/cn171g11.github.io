# cn171g11.github.io

个人链接枢纽 + 博客，托管在 GitHub Pages 上：**<https://cn171g11.github.io/>**

本仓库承载**入口导航**与**博客**，各项目的实际代码都在各自的独立仓库里。

## 站点结构

| 路径 | 内容 | 源码仓库 |
|------|------|----------|
| `/` | 链接枢纽首页（`index.html`，中英双语）| 本仓库 |
| `/blog/` | 博客文章列表 | 本仓库 |
| `/blog/<文章名>/` | 单篇文章 | 本仓库 `_posts/` |
| `/mma-guessr/` | MmaGuessr · 街景猜位置游戏 | [cn171g11/mma-guessr](https://github.com/cn171g11/mma-guessr) |
| `/map-tile-workbench/` | 多源瓦片叠加工作台 + 瓦片 URL 参考教程 | [cn171g11/map-tile-workbench](https://github.com/cn171g11/map-tile-workbench) |
| `/ad-speedrun-optimizer/` | 反物质维度 · 速通优化器 | [cn171g11/ad-speedrun-optimizer](https://github.com/cn171g11/ad-speedrun-optimizer) |
| `/tencent-panorama-workbench/city-viewer/` | 腾讯街景查看器（全国）| [cn171g11/panorama-workbench](https://github.com/cn171g11/panorama-workbench) |
| `/baidu-panorama-workbench/city-viewer/` | 百度街景查看器（全国）| — |

## 本仓库文件

| 文件 | 说明 |
|------|------|
| `index.html` | 链接枢纽首页：个人卡片 + 项目 / 社交 / 博客 / 服务器分组，中英切换 |
| `blog/index.html` | 博客列表页（Jekyll 模板，自动列出 `_posts/` 里的文章）|
| `_posts/*.md` | 博客文章（Markdown）|
| `_layouts/default.html` | 页面通用外壳（顶栏 / 页脚）|
| `_layouts/post.html` | 文章页布局 |
| `_config.yml` | Jekyll 站点配置 |
| `assets/blog.css` | 博客与内页样式 |
| `assets/lang.js` | 中英文切换逻辑（记住上次选择，支持 `?lang=en`）|
| `.gitignore` | 忽略工作区内部目录（`.workbuddy/`）|

## 怎么写博客

博客由 GitHub Pages 自带的 **Jekyll** 构建，写完文章推送即可发布，无需本地装任何东西。

### 1. 新建文章文件

在 `_posts/` 目录下新建一个 Markdown 文件，文件名必须是 **`年-月-日-文章名.md`** 格式（日期决定发布顺序与显示日期）：

```
_posts/2026-12-21-my-first-post.md
```

### 2. 写开头信息（Front Matter）

文件最开头必须用两行 `---` 包住文章信息：

```markdown
---
title: 文章标题
date: 2026-12-21
description: 一句话简介，显示在列表页
tags: [技术, 随笔]
---
```

- `title`（必填）：文章标题
- `date`（必填）：发布日期，格式 `年-月-日`，不能晚于当天，否则不会发布
- `description`（可选）：列表页显示的简介，不写就不显示
- `tags`（可选）：标签，写成数组，显示在文章页日期旁

### 3. 写正文

开头信息下面直接写 Markdown 正文即可。

插图：把图片放进 `assets/img/` 目录，然后引用：

```markdown
![图片说明](/assets/img/xxx.png)
```

### 4. 提交并推送

用 GitHub 网页端最简单：进入 `_posts/` → Add file → Create new file → 写好内容 → 拉到页面底部点 **Commit changes**，直接提交到 `main` 分支。

也可以用命令行：

```bash
git add _posts/2026-12-21-my-first-post.md
git commit -m "新增博客：文章标题"
git push
```

### 5. 等待发布

推送后 GitHub Actions 会自动构建（约 30 秒～1 分钟），刷新 <https://cn171g11.github.io/blog/> 就能看到新文章。

> 注意：`_posts/` 目录名、文件名格式、开头信息三者缺一不可，否则文章不会被识别。
> 想修改或删除文章，直接改 / 删对应的 `.md` 文件再推送即可。

## 新增一个项目入口

1. 新建独立仓库，把网页源码放在仓库根（`index.html` 在根目录）
2. 在仓库 Settings → Pages 里把 Source 设为 `main` / `/`
3. 在本仓库 `index.html` 的「全部项目」分组里加一行 `<a class="row" href="/<reponame>/">…</a>`

## 变更历史

- 2026-12-20 博客页面改为极简清爽风格（白底、细分割线、无描边与阴影、跟随系统深色模式），删除两篇示例文章，仅保留《欢迎来到我的Blog!》
- 2026-12-20 新增独立仓库 `map-tile-workbench` 托管「多源瓦片叠加工作台」与「瓦片 URL 参考教程」，两页互通跳转；主页仅保留一个入口指向工作台（`leaflet.html`）
- 2026-12-20 启用 Jekyll 博客：新增 `_config.yml`、`_layouts/`、`blog/` 列表页与两篇示例文章，移除 `.nojekyll`
- 2026-12-20 主页重构为新粗野主义风格链接枢纽：左侧个人卡片 + 右侧「精选 / 项目 / 社交 / 博客 / 服务器」分组，内联 SVG 图标，支持中英文切换，并加入经确认的社交账号（GitHub / Bilibili / X / YouTube / osu! / OpenStreetMap / Linktree）
- 2026-12-20 风格重构：改为浅色瑞士排版（Swiss Editorial）—— 暖白纸感底、衬线大字标题、朱红单强调色、编号式项目列表（悬停整行反色）、顶栏导航与元信息格，替代原深色玻璃卡片风格
- 2026-12-20 首页视觉全面升级：极光动态背景 + 星点 + 网格、GitHub 头像光环、打字机副标题、快捷徽章栏、卡片光泽扫过与入场渐显动效；内容与链接保持不变
- 2026-10-14 首页新增「街景查看器」入口；移除旧的国道 / 省道工作台（原 `/lishui-panorama/`：G101 / G102 / G103 / G106 / G312 / S341 及溧水区工作台）及其导航卡片
- 2026-09-14 清理仓库：移除早期原型与已废弃的内嵌副本游戏，主页改为纯导航页并新增「反物质维度 · 速通优化器」入口
- 2026-07-29 改用项目导航首页（项目各自独立成仓）
- 2026-07-28 初始版本：内嵌 MmaGuessr 游戏的单页站点
