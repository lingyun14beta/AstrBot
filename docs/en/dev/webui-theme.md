# WebUI Theme Tokens

The WebUI keeps `data-theme="light"` or `data-theme="dark"` on the root `<html>` element and exposes a set of `--astrbot-color-*` CSS tokens on `:root`. These tokens map the active Vuetify theme and update automatically when you:

- change the theme mode from the top-right ⋮ menu: Theme → Light Mode / Dark Mode / Follow System;
- change the theme colors (primary / secondary) under System Settings → Appearance;
- initialize the page or switch themes.

The tokens reflect the current theme; they are not a separately saved theme. To change the primary or secondary color for the whole WebUI, keep using the theme color controls in System Settings.

## Color tokens

| Token | Purpose | Source |
| --- | --- | --- |
| `--astrbot-color-primary` | Primary | `--v-theme-primary` |
| `--astrbot-color-secondary` | Secondary | `--v-theme-secondary` |
| `--astrbot-color-on-primary` | Text on primary | `--v-theme-on-primary` |
| `--astrbot-color-text` | Body text | `--v-theme-primaryText` |
| `--astrbot-color-text-secondary` | Secondary text | Opacity variant of `--v-theme-primaryText` |
| `--astrbot-color-background` | Page background | `--v-theme-background` |
| `--astrbot-color-surface` | Surface background | `--v-theme-surface` |
| `--astrbot-color-border` | Borders and dividers | `--v-theme-border` |
| `--astrbot-color-error` | Error state | `--v-theme-error` |

The plugin view Bridge exposes the same token names; see [Shared Bridge API · Following user-selected colors](./star/guides/plugin-views/bridge.md).

## Examples

Scope a custom style by theme:

```css
html[data-theme="dark"] .v-card {
  border-radius: 12px;
}
```

You can also override a token:

```css
:root {
  --astrbot-color-primary: #0A9FC2;
}
```

The WebUI's global base styles, system settings, configuration forms, and some shared components now consume these tokens. The remaining components are still being migrated and continue to use Vuetify theme variables directly, so overriding a token only affects styles that already consume it. To change the primary or secondary color globally, continue using the theme color controls in System Settings.

For the Custom CSS entry point, its browser-local storage scope, and the `?safe=1` recovery mode, see [WebUI → System Settings](../use/webui.md).

## Other shared tokens

| Category | Tokens |
| --- | --- |
| Radius | `--astrbot-radius-control`, `--astrbot-radius-navigation`, `--astrbot-radius-menu`, `--astrbot-radius-card`, `--astrbot-radius-dialog`, `--astrbot-radius-pill` |
| Fonts | `--astrbot-font-ui`, `--astrbot-font-mono`, `--astrbot-font-cjk-sans`, `--astrbot-font-cjk-mono` |

The font tokens are used by the global UI, Markdown, code blocks, logs, and most text previews. `--astrbot-font-mono` includes CJK fallback fonts.
