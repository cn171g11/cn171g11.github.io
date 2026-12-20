# cn171g11.github.io

个人项目主页，托管在 GitHub Pages 上：**<https://cn171g11.github.io/>**

本仓库仅承载**入口导航**，各项目的实际代码都在各自的独立仓库里。

## 站点结构

| 路径 | 内容 | 源码仓库 |
|------|------|----------|
| `/` | 项目导航首页（`index.html`）| 本仓库 |
| `/mma-guessr/` | MmaGuessr · 街景猜位置游戏 | [cn171g11/mma-guessr](https://github.com/cn171g11/mma-guessr) |
| `/ad-speedrun-optimizer/` | 反物质维度 · 速通优化器 | [cn171g11/ad-speedrun-optimizer](https://github.com/cn171g11/ad-speedrun-optimizer) |
| `/panorama-workbench/city-viewer/` | 全国街景查看器（约 85 万腾讯街景点）| [cn171g11/panorama-workbench](https://github.com/cn171g11/panorama-workbench) |

## 本仓库文件

| 文件 | 说明 |
|------|------|
| `index.html` | 导航首页，卡片式跳转到各子项 |
| `.nojekyll` | 禁用 GitHub Pages 的 Jekyll 构建 |
| `.gitignore` | 忽略工作区内部目录（`.workbuddy/`） |

## 新增一个项目

1. 新建独立仓库，把网页源码放在仓库根（`index.html` 在根目录）
2. 在仓库 Settings → Pages 里把 Source 设为 `main` / `/`
3. 在本仓库 `index.html` 的 `.cards` 容器里加一张卡片，`href` 指向 `/<reponame>/`

## 变更历史

- 2026-12-20 风格重构：改为浅色瑞士排版（Swiss Editorial）—— 暖白纸感底、衬线大字标题、朱红单强调色、编号式项目列表（悬停整行反色）、顶栏导航与元信息格，替代原深色玻璃卡片风格
- 2026-12-20 首页视觉全面升级：极光动态背景 + 星点 + 网格、GitHub 头像光环、打字机副标题、快捷徽章栏、卡片光泽扫过与入场渐显动效；内容与链接保持不变
- 2026-10-14 首页新增「街景查看器」入口；移除旧的国道 / 省道工作台（原 `/lishui-panorama/`：G101 / G102 / G103 / G106 / G312 / S341 及溧水区工作台）及其导航卡片
- 2026-09-14 清理仓库：移除早期原型与已废弃的内嵌副本游戏，主页改为纯导航页并新增「反物质维度 · 速通优化器」入口
- 2026-07-29 改用项目导航首页（项目各自独立成仓）
- 2026-07-28 初始版本：内嵌 MmaGuessr 游戏的单页站点
