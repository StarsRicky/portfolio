<div align="center">

# 👾 PIXEL PORTFOLIO

### 一个可爱、现代的像素风开发者作品集

把灵感变成代码，  
把代码编译成好用、可靠又漂亮的应用。

<br />

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-24_LTS-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

<br />

```text
┌──────────────────────────────────────────┐
│  PORTFOLIO.EXE                    ● ● ●  │
├──────────────────────────────────────────┤
│                                          │
│       /\_/\       HELLO, WORLD!          │
│      ( o.o )      STATUS: CODING...      │
│       > ^ <                              │
│                                          │
│   [ PROJECTS ]  [ GITHUB ]  [ CONTACT ]  │
│                                          │
└──────────────────────────────────────────┘
```

</div>

---

## ✦ 关于这个项目

这是一个面向应用开发工程师岗位的个人作品集网站。

首页用于展示开发方向、技术栈与个人经历；进入项目详情页后，可以进一步查看每个项目解决的问题、系统架构、个人职责以及开发过程中的技术取舍。

项目上线后，同一张项目卡片还可以直接前往：

- 🕹️ 在线演示
- 📦 代码仓库
- 📖 项目详情

> `MISSION`：用清晰、有趣的方式讲好每一个项目背后的故事。

## ✦ 功能地图

```text
HOME
├── PLAYER PROFILE      个人介绍与开发方向
├── SKILL INVENTORY     技术栈
├── QUEST LIST          项目列表
│   └── QUEST DETAIL    项目详情
│       ├── PROBLEM     项目解决的问题
│       ├── MAP         系统架构
│       ├── ROLE        个人职责
│       └── DECISION    技术取舍
├── THEME SWITCH        深色 / 浅色主题
└── 404 AREA            未知区域
```

## ✦ 技术装备

| 装备             | 用途                 |
| :--------------- | :------------------- |
| ⚛️ React 19       | 构建用户界面         |
| 🔷 TypeScript     | 提供可靠的类型检查   |
| 🧭 React Router 7 | 页面路由与导航       |
| 🎨 Tailwind CSS 4 | 样式系统与响应式布局 |
| ✨ Lucide React   | 界面图标             |
| ⚡ Vite 7         | 本地开发与生产构建   |
| 🧹 ESLint 10      | 代码质量检查         |
| 📦 npm            | 依赖与脚本管理       |

## ✦ 开始游戏

### 01 · 获取依赖

建议使用 [Node.js 24 LTS](https://nodejs.org/)。

在项目根目录运行：

```sh
npm install
```

### 02 · 启动开发服务器

```sh
npm run dev
```

浏览器访问：

```text
http://localhost:5173
```

> [!TIP]
> 如果 Windows PowerShell 阻止运行 `npm.ps1`，可以将命令中的 `npm` 替换为 `npm.cmd`。

例如：

```powershell
npm.cmd install
npm.cmd run dev
```

## ✦ 生产构建

依次运行代码检查、生产构建和本地预览：

```sh
npm run lint
npm run build
npm run preview
```

构建流程会先执行 TypeScript 检查，然后将静态文件输出到：

```text
dist/
```

预览服务器默认地址：

```text
http://localhost:4173
```

生产服务器只需要部署 `dist/` 中的静态文件，不需要常驻 Node.js 进程。

## ✦ Docker 部署任务

适用于 Ubuntu、Docker BuildKit 和已有 Caddy 2 服务的环境。

部署前请完成以下准备：

- 将示例域名替换为真实域名
- 将域名 DNS 指向服务器
- 使用自动 HTTPS 时，确保 `80` 和 `443` 端口可从公网访问
- 确保 Docker 已启用 BuildKit

### 01 · 构建静态资源

```sh
export PORTFOLIO_DOMAIN=example.com

docker build --target static \
  --build-arg VITE_SITE_URL="https://$PORTFOLIO_DOMAIN" \
  --output type=local,dest=./dist .
```

### 02 · 发布到服务器目录

```sh
sudo install -d -m 755 /srv/portfolio
sudo cp -R dist/. /srv/portfolio/
```

Docker 构建分为两个阶段：

```text
STAGE 1 · BUILDER
├── npm ci
├── npm run lint
└── npm run build

STAGE 2 · EXPORT
└── 使用 scratch 导出静态资源
```

最终不会产生需要长期运行的 Node.js 容器。

Docker 构建上下文会排除本地环境文件，因此站点域名需要通过构建参数传入。

## ✦ 配置 Caddy

将项目中的 [`Caddyfile`](Caddyfile) 站点块合并到统一的 Caddy 配置中。

如果配置中已经存在相同域名：

1. 将文件处理规则放入现有站点块
2. 保留其他站点已有的路由
3. 将其他服务的专用 `handle` 规则放在兜底规则之前

### 环境变量

| 变量               | 默认值           | 说明           |
| :----------------- | :--------------- | :------------- |
| `PORTFOLIO_DOMAIN` | `localhost`      | 作品集站点域名 |
| `PORTFOLIO_ROOT`   | `/srv/portfolio` | 静态文件根目录 |

将下面的内容替换为实际域名：

```text
{$PORTFOLIO_DOMAIN:localhost}
```

也可以在 **Caddy 服务进程** 中设置 `PORTFOLIO_DOMAIN`。

> [!IMPORTANT]
> 当前终端中执行的 `export` 不会自动传递给由 systemd 管理的 Caddy 服务。

如果统一 Caddy 运行在容器中，需要：

- 将 `/srv/portfolio` 只读挂载到容器内相同路径；或
- 使用 `PORTFOLIO_ROOT` 指定容器内部的静态文件目录

## ✦ 路由规则

站点默认部署在根路径。

```text
REQUEST
├── /assets/*        → 直接读取静态资源
├── /art/*           → 直接读取像素插图
├── {path}           → 尝试读取原始路径
├── {path}.html      → 尝试读取静态 HTML
└── /index.html      → 回退到 React Router
```

路由行为：

- 缺失的 `/assets/*` 和 `/art/*` 资源返回 HTTP `404`
- 其他地址按照 `{path}`、`{path}.html`、`/index.html` 的顺序处理
- 未知页面由 React Router 显示自定义 404 界面
- SPA 回退响应的 HTTP 状态码为 `200`

## ✦ 校验并重新加载

使用系统服务运行 Caddy 时：

```sh
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

检查项目详情页是否能够正常访问：

```sh
curl -fsS "https://$PORTFOLIO_DOMAIN/projects/docshelf" | grep '<title>'
```

如果 Caddy 运行在容器中，请在 Caddy 容器内针对实际配置路径执行：

```sh
caddy validate
caddy reload
```

> [!NOTE]
> 如果只更新静态资源，而 Caddy 配置没有变化，则不需要重新加载 Caddy。

## ✦ 项目地图

```text
.
├── public/
│   └── art/                         # 像素插图、背景与站点图标
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx               # 导航、菜单与主题
│   │   └── Projects.tsx             # 项目列表、卡片与项目操作
│   │
│   ├── data/
│   │   ├── portfolio.ts             # 个人信息、链接、技术栈与项目
│   │   └── pages.ts                 # 项目路由与页面元信息
│   │
│   ├── App.tsx                      # 路由、焦点、滚动与页面标题
│   ├── Home.tsx                     # 首页与页脚
│   ├── ProjectDetailLayout.tsx      # 项目详情布局与 404 页面
│   ├── main.tsx                     # React 应用入口
│   └── style.css                    # 主题变量、Tailwind 与响应式样式
│
├── index.html                       # HTML 页面模板
├── vite.config.ts                   # 构建插件与静态页面头部生成
├── eslint.config.js                 # ESLint 配置
├── tsconfig.json                    # TypeScript 配置
├── package.json                     # npm 脚本与项目依赖
├── package-lock.json                # 依赖锁定文件
├── Dockerfile                       # 分阶段构建
├── .dockerignore                    # Docker 构建上下文排除规则
├── Caddyfile                        # Caddy 站点配置示例
└── .env.example                     # 可选构建参数
```

## ✦ 发布前检查清单

### 🖥️ 界面检查

- [ ] 在桌面端打开首页
- [ ] 在手机端打开首页
- [ ] 检查所有按钮的文字可读性
- [ ] 检查移动端菜单
- [ ] 测试深色与浅色主题
- [ ] 确认页面没有横向溢出

### ⌨️ 无障碍检查

- [ ] 使用 `Tab` 浏览所有交互元素
- [ ] 使用 `Enter` 激活按钮和链接
- [ ] 使用 `Esc` 关闭菜单
- [ ] 检查键盘焦点是否清晰可见
- [ ] 测试“减少动态效果”系统设置

### 🗺️ 路由检查

- [ ] 逐个打开项目详情页
- [ ] 在详情页刷新浏览器
- [ ] 检查页面标题
- [ ] 检查项目架构图
- [ ] 测试“返回项目列表”
- [ ] 打开无效路径并检查 404 页面
- [ ] 确认 404 页面可以返回首页

### 🔗 内容检查

- [ ] 检查在线演示地址
- [ ] 检查代码仓库地址与访问权限
- [ ] 检查邮箱收件地址
- [ ] 对照原项目确认描述文案
- [ ] 对照原项目确认奖项与经历

## ✦ 常用指令

| 指令              | 效果             |
| :---------------- | :--------------- |
| `npm install`     | 安装项目依赖     |
| `npm run dev`     | 启动开发服务器   |
| `npm run lint`    | 检查代码质量     |
| `npm run build`   | 创建生产构建     |
| `npm run preview` | 本地预览生产版本 |

## ✦ 游戏状态

```text
╔════════════════════════════════════╗
║  BUILD STATUS      READY           ║
║  PLAYER STATUS     CODING          ║
║  CURRENT QUEST     MAKE IT BETTER  ║
║  COFFEE LEVEL      ███████░░░ 70%  ║
╚════════════════════════════════════╝
```

---

<div align="center">

### ✨ Thanks for visiting!

如果这个项目给了你一些灵感，欢迎点亮一颗 ⭐

`PRESS START · KEEP BUILDING · HAVE FUN`

</div>