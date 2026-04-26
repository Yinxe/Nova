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
| `layout/partial/` | Reusable partials (e.g., `icon.ejs`) |
| `source/` | Static assets (css/, js/) |
| `languages/` | i18n YAML files |
| `_config.yml` | Theme configuration |

## Menu Configuration

Menu uses object format with `path` and `icon`:

```yaml
menu:
  Home:
    path: /
    icon: home
  Archives:
    path: /archives
    icon: archive
```

- Icon names are Font Awesome 6 solid icons (e.g., `home`, `archive`, `user`, `folder`, `tags`, `link`)
- Icon component: `<%- partial('partial/icon', { icon: 'home' }) %>`
- CDN: `cdn.bootcdn.net` (Font Awesome 6)

## Key Conventions

- Template variables: `site`, `page`, `config`, `theme`, `path`, `url`
- Use `url_for()`, `css()`, `js()`, `date()` helpers
- Layout must include `<%- body %>`
- Language keys: lowercase with underscore (`prev`, `next`, `no_more_posts`)
- Template names: plural for collections (`categories.ejs`, `tags.ejs`)
- Theme toggle: `data-theme` attribute on `<html>`, stored in `localStorage`