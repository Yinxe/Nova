# Hexo Theme Develop

## Context

This is a Hexo **theme** repository. The parent blog is at `/home/yinxin/hexo/`.

## Hexo Theme Development Skill

Load `hexo-theme-development` skill when working on this repo.

## Testing Theme Changes

```bash
cd /home/yinxin/hexo
pnpm clean && pnpm build    # Full rebuild
pnpm server                 # Dev server at localhost:4000
```

## Theme Structure

| Path | Purpose |
|------|---------|
| `layout/` | EJS templates |
| `layout/partial/` | Reusable partials (`icon.ejs`) |
| `source/` | Static assets (`css/`, `js/`) |
| `languages/` | i18n YAML files |
| `_config.yml` | Theme configuration |

## Menu Configuration

```yaml
menu:
  Home:
    path: /
    icon: home
  Archives:
    path: /archives
    icon: archive
```

- Icon names: Font Awesome 6 solid icons (e.g., `home`, `archive`, `user`, `folder`, `tags`, `link`)
- Icon component: `<%- partial('partial/icon', { icon: 'home' }) %>`
- CDN: `cdn.bootcdn.net` (Font Awesome 6)

## Template Variables

- `page.tag` — current tag name (in tag detail page)
- `page.category` — current category name (in category detail page)
- `page.posts` — posts for current page/taxonomy

## Key Conventions

- Use `url_for()`, `css()`, `js()`, `date()` helpers
- Layout must include `<%- body %>`
- Language keys: lowercase with underscore (`prev`, `next`, `no_more_posts`)
- Template names: plural for collections (`categories.ejs`, `tags.ejs`)
- Theme toggle: `data-theme` attribute on `<html>`, stored in `localStorage`
- Tag cloud: JavaScript adds `#` prefix and color; use `--tag-color` CSS variable for color