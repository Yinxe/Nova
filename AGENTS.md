# Hexo Theme Develop

## Context

This is a Hexo **theme** repository. The parent blog is at `/home/yinxin/hexo/`.

## Hexo Theme Development Skill

Load `hexo-theme-development` skill when working on this repo.

## Testing Theme Changes

Test via the parent Hexo blog:

```bash
cd /home/yinxin/hexo
pnpm clean && pnpm build
pnpm server
```

## Theme Structure

- `layout/` — EJS templates (index, post, page, archive, category, tag)
- `source/` — Static assets (css/, js/)
- `languages/` — i18n YAML files
- `_config.yml` — Theme configuration

## Key Conventions

- Use `url_for()`, `css()`, `js()`, `date()` helpers
- Layout must include `<%- body %>` to render content
- Language keys: use lowercase with underscore (e.g., `prev`, `next`, `no_more_posts`)