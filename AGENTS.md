# Hexo Theme Develop

## Context

This is a Hexo **theme** repository. Parent blog: `/home/yinxin/hexo/`.

## Quick Commands

```bash
cd /home/yinxin/hexo
pnpm clean && pnpm build    # Full rebuild
pnpm server                 # Dev server at localhost:4000
```

## Structure

| Path | Purpose |
|------|---------|
| `layout/` | EJS templates |
| `layout/partial/` | Reusable partials (`icon.ejs`) |
| `source/css/` | Modular CSS (`base.css`, `layout.css`, `components.css`, `pages.css`) |
| `source/js/` | Static JS |
| `languages/` | i18n YAML |
| `_config.yml` | Theme config |

## Key Conventions

- Use `url_for()`, `css()`, `js()`, `date()` helpers
- Icon names: Font Awesome 6 solid icons (e.g., `home`, `archive`, `folder`, `tags`)
- Icon component: `<%- partial('partial/icon', { icon: 'icon-name' }) %>`
- CSS: Modular - base variables, layout structure, reusable components, page-specific styles
- Tag cloud: JS adds `#` prefix and color via `--tag-color` CSS variable
- Theme toggle: `data-theme` attribute on `<html>`, stored in `localStorage`
- Template names: plural for collections (`categories.ejs`, `tags.ejs`, `links.ejs`)

## Skills

- Load `hexo-theme-development` skill when creating templates, helpers, or i18n