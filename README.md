# Nova Theme

一款 Hexo 博客主题，拥有赛博朋克美学、双色调青色/紫色强调色、玻璃拟态卡片，以及流畅的明暗切换功能。

## 特性

- **赛博朋克美学** - 双色调青色/紫色配色方案
- **玻璃拟态设计** - 半透明卡片与微妙的光晕效果
- **明暗主题** - 一键切换，自动记忆偏好
- **本地搜索** - 关键词高亮、上下文片段、键盘导航
- **一言打字机** - 首页随机语句打字机效果
- **Hot Links** - 可配置式快速链接卡片
- **响应式布局** - 适配桌面端与移动端
- **Giscus 评论** - GitHub Discussions 评论系统，支持主题同步

## 安装

### 1. 克隆主题

```bash
cd your-hexo-site/themes
git clone https://github.com/yourusername/nova.git
```

### 2. 安装依赖

**必需依赖：**

```bash
pnpm add hexo-generator-searchdb
```

`hexo-generator-searchdb` 用于生成本地搜索索引。

### 3. 配置 Hexo

在 Hexo 站点根目录的 `_config.yml` 中添加：

```yaml
# 搜索配置
search:
  path: search.xml
  field: post
  content: true
  format: html
  limit: 20

# 文章字数统计（可选）
# 需要 hexo-wordcount 插件
```

### 4. 应用主题

在 `_config.yml` 中设置：

```yaml
theme: nova
```

### 5. 生成索引

```bash
pnpm clean && pnpm build
```

## 配置

主题配置文件位于 `themes/nova/_config.yml`。

### 主题名称

```yaml
name: Nova
```

控制页脚显示的主题名称，可自定义。

### 导航菜单

```yaml
menu:
  Home:
    path: /
    icon: home
  Archives:
    path: /archives
    icon: archive
  Categories:
    path: /categories
    icon: folder
  Tags:
    path: /tags
    icon: tags
  Links:
    path: /links
    icon: link
  About:
    path: /about
    icon: user
```

### Hot Links（快速链接）

```yaml
hotlinks:
  - name: Github
    url: https://github.com
    icon:
      name: github
      type: fa-brands
  - name: DeepSeek
    url: https://deepseek.com
    icon: search
  - name: C++ Docs
    url: https://cplusplus.com
    icon: code
```

- `name` - 链接显示名称
- `url` - 链接地址
- `icon` - Font Awesome 图标，支持两种格式：
  - 简单格式：`icon: code`
  - 品牌图标格式：`icon: { name: github, type: fa-brands }`

> **注意**：GitHub、Twitter 等品牌图标需要使用 `fa-brands` 类型。

如不需要 Hot Links 模块，删除或留空 `hotlinks` 配置：

```yaml
hotlinks: []
```

### 本地搜索

```yaml
search:
  enable: true
```

关闭搜索：

```yaml
search:
  enable: false
```

**搜索功能使用：**
- 点击导航栏搜索图标
- 或按 `Ctrl + K` 快捷键
- `↑` `↓` 键选择结果
- `Enter` 跳转
- `Esc` 关闭

### 其他配置

```yaml
excerpt_length: 200  # 文章摘要长度
```

### 评论系统

主题集成 [Giscus](https://giscus.app/zh-CN) 评论系统，基于 GitHub Discussions。

**配置步骤：**

1. 安装 [Giscus App](https://github.com/apps/giscus) 并授权仓库
2. 在 Giscus 官网生成配置，获取对应的 `repo`、`repo-id`、`category`、`category-id`
3. 在主题 `_config.yml` 中配置：

```yaml
comment:
  provider: giscus
  giscus:
    repo: Yinxe/Yinxe.github.io      # 仓库名
    repoId: R_kgDOxxx                # 仓库 ID
    category: Announcements           # 讨论分类
    categoryId: DIC_kwDOxxx           # 分类 ID
    mapping: pathname                # 映射方式
    inputPosition: top               # 输入框位置
    lang: zh-CN                      # 语言
```

**关闭单篇文章评论：**

在文章 front-matter 中设置 `comment: false`：

```yaml
---
title: 我的文章
date: 2024-01-01
comment: false
---
```

**主题同步：**

评论组件会自动跟随博客的 dark/light 主题切换。

## 页面配置

### About 页面

创建 `source/about/index.md`：

```yaml
---
title: About
date: 2024-01-01 00:00:00
layout: about
avatar: /images/avatar.png
skills:
  - JavaScript
  - TypeScript
  - Vue
education:
  year: 2020 - 2024
  title: Computer Science
contacts:
  github: https://github.com/username
  email: hello@example.com
  qq: 123456789
  wechat: wxid_xxx
  phone: 13800138000
  twitter: https://twitter.com/username
  bilibili: https://bilibili.com/xxx
  douyin: https://douyin.com/xxx
  rss: /atom.xml
---

这里是关于页面的正文内容，支持 Markdown 格式。
```

**contacts 配置说明：**

| 字段 | 说明 |
|------|------|
| `github` | GitHub 个人主页链接 |
| `email` | 邮箱地址，显示为 `mailto:` 链接 |
| `qq` | QQ 号，点击可复制 |
| `wechat` | 微信号，点击可复制 |
| `phone` | 电话号码，显示为 `tel:` 链接 |
| `twitter` | Twitter 主页链接 |
| `bilibili` | B站 主页链接 |
| `douyin` | 抖音 主页链接 |
| `rss` | RSS 订阅地址 |

> `stats`（统计）模块默认开启，设置 `stats: false` 可关闭。

### 文章封面

在文章 front-matter 中添加 `cover` 字段：

```yaml
---
title: 我的文章
date: 2024-01-01
cover: /images/post-cover.jpg
---
```

### Links 页面

Links 页面使用 Hexo 的数据文件功能来管理友链。

**1. 创建页面文件**

创建 `source/links/index.md`：

```yaml
---
title: Links
date: 2024-01-01 00:00:00
layout: links
description: 交换友链？欢迎留言！
---
```

`description` 为页面副标题，可选。

**2. 配置友链数据**

创建 `source/_data/links.yaml`：

```yaml
Friends:
  - name: 友人A
    url: https://friend-a.com
    avatar: https://friend-a.com/avatar.png
    description: 一个热爱技术的开发者

  - name: 技术博客
    url: https://blog.example.com
    avatar: https://blog.example.com/avatar.png
    description: 分享前端技术干货

文档:
  - name: MDN
    url: https://developer.mozilla.org
    avatar: https://developer.mozilla.org/favicon.ico
    description: Web 技术文档

常用:
  - name: GitHub
    url: https://github.com
    avatar: https://github.githubassets.com/favicons/favicon.svg
    description: 代码托管平台
```

**数据结构说明：**

| 字段 | 必填 | 说明 |
|------|------|------|
| `name` | 是 | 链接名称 |
| `url` | 是 | 链接地址 |
| `avatar` | 是 | 头像图片 URL |
| `description` | 否 | 链接描述 |

顶级 key（如 `Friends`、`文档`）会作为分类标题显示，支持中文和英文分类名。

## 自定义

### CSS 变量

主题使用 CSS 变量定义颜色，可在 `source/css/base.css` 中查看和修改：

```css
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --accent-cyan: #00d4ff;
  --accent-purple: #a855f7;
  /* ... */
}
```

### 图标

使用 Font Awesome 6 图标。在模板中使用 partial：

```ejs
<%- partial('partial/icon', { icon: 'github' }) %>
```

品牌图标：

```ejs
<%- partial('partial/icon', { icon: { name: 'github', type: 'fa-brands' } }) %>
```

## 开发

### 目录结构

```
nova/
├── layout/              # EJS 模板
│   ├── partial/         # 可复用组件
│   │   ├── icon.ejs    # 图标组件
│   │   └── search.ejs  # 搜索弹窗
│   └── *.ejs            # 页面模板
├── source/
│   ├── css/             # 样式文件
│   │   ├── base.css     # 变量、重置、搜索弹窗样式
│   │   ├── layout.css   # 头部、底部、布局
│   │   ├── components.css # 导航、主题切换、分页
│   │   ├── home.css     # 首页样式
│   │   ├── post.css     # 文章页样式
│   │   └── ...
│   └── js/              # 静态脚本
├── languages/           # i18n 语言文件
├── _config.yml          # 主题配置
└── README.md
```

### 构建

```bash
cd your-hexo-site
pnpm clean && pnpm build
```

### 本地预览

```bash
pnpm server
```

## License

MIT
