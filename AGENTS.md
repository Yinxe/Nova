# Glacier Theme

> Hexo theme with cyberpunk aesthetics, dual-tone cyan/purple accents, glassmorphism cards, and smooth dark/light toggle.

## Context

This is a Hexo **theme** repository. Theme lives in `themes/glacier/`, parent blog is `/home/yinxin/hexo/`.

## Quick Commands

```bash
cd /home/yinxin/hexo
pnpm clean && pnpm build    # Full rebuild (hexo clean && hexo generate)
pnpm server                 # Dev server at localhost:4000
```

## Structure

| Path | Purpose |
|------|---------|
| `layout/` | EJS templates |
| `layout/partial/` | Reusable partials (`icon.ejs`) |
| `source/css/` | Modular per-page CSS |
| `source/js/` | Static JS |
| `languages/` | i18n YAML |
| `_config.yml` | Theme config |

## CSS Architecture

Each page imports its own CSS via `<%- css('css/xxx.css') %>` in the template:
- `base.css` - CSS variables, reset, scrollbar, noise overlay
- `layout.css` - Header, Footer, content wrapper
- `components.css` - Logo, nav, theme-toggle, pagination, animations
- `home.css`, `archive.css`, `categories.css`, `tags.css`, `about.css`, `links.css` - Page-specific

## Key Conventions

- Use `url_for()`, `css()`, `js()`, `date()` helpers
- Icon names: Font Awesome 6 solid icons
- Icon component: `<%- partial('partial/icon', { icon: 'icon-name' }) %>`
- Theme toggle: `data-theme` on `<html>`, stored in localStorage
- Template names: plural for collections (`categories.ejs`, `tags.ejs`, `links.ejs`)
- Tag cloud: JS adds `#` prefix and `--tag-color` CSS variable

## About Page Contacts

```yaml
contacts:
  github: https://github.com/username
  email: hello@example.com
  qq: 123456789           # 点击复制
  wechat: wxid_xxx        # 点击复制
  phone: 13800138000      # tel 链接
  twitter: https://twitter.com/xxx
  bilibili: https://bilibili.com/xxx
  douyin: https://douyin.com/xxx
  rss: /atom.xml
```

## Skills

- Load `hexo-theme-development` skill when creating templates, helpers, or i18n