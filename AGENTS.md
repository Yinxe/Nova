# Nova Theme

> Hexo theme with cyberpunk aesthetics, dual-tone cyan/purple accents, glassmorphism cards, and smooth dark/light toggle.

## Context

This is a Hexo **theme** repository. Theme lives in `themes/nova/`, parent blog is `/home/yinxin/hexo/`.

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
- `home.css`, `archive.css`, `categories.css`, `tags.css`, `about.css`, `links.css`, `post.css` - Page-specific

## Key Conventions

- Use `url_for()`, `css()`, `js()`, `date()` helpers
- Icon names: Font Awesome 6 solid icons
- Icon component: `<%- partial('partial/icon', { icon: 'icon-name' }) %>`
- Theme toggle: `data-theme` on `<html>`, stored in localStorage
- Template names: plural for collections (`categories.ejs`, `tags.ejs`, `links.ejs`)
- Tag cloud: JS adds `#` prefix and `--tag-color` CSS variable

## Comments

Comment component: `layout/partial/comment.ejs` - Giscus GitHub Discussions.

Config in `_config.yml`:
```yaml
comment:
  provider: giscus
  giscus:
    repo: Yinxe/Yinxe.github.io
    repoId: R_kgDOSG8FoA
    category: Announcements
    categoryId: DIC_kwDOSG8FoM4C7vcp
```

Enable/disable per-post via front-matter: `comment: false` disables comments for that post.

Comment theme syncs with blog dark/light mode automatically.

## Skills

- Load `hexo-theme-development` skill when creating templates, helpers, or i18n

## About Page Contacts

Contacts config is documented in README.md. Key fields: `github`, `email`, `qq` (click to copy), `wechat` (click to copy), `phone` (tel link), `twitter`, `bilibili`, `douyin`, `rss`.