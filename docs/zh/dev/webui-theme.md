# WebUI 主题令牌

WebUI 在根元素 `<html>` 上维护 `data-theme="light"` 或 `data-theme="dark"`，并在 `:root` 上暴露一组 `--astrbot-color-*` CSS 令牌。这些令牌映射当前 Vuetify 主题，会随以下操作自动更新：

- 右上角 ⋮ 菜单 → 主题 → 浅色模式 / 深色模式 / 跟随系统
- 系统设置 → 外观 → 主题颜色（主色 / 辅助色）
- 页面初始化与主题切换

令牌是当前主题的映射，不是独立保存的第二套主题。需要整体更换主色或辅助色时，仍使用系统设置中的主题颜色设置。

## 颜色令牌

| 令牌 | 用途 | 来源 |
| --- | --- | --- |
| `--astrbot-color-primary` | 主色 | `--v-theme-primary` |
| `--astrbot-color-secondary` | 辅助色 | `--v-theme-secondary` |
| `--astrbot-color-on-primary` | 主色背景上的文字 | `--v-theme-on-primary` |
| `--astrbot-color-text` | 正文文字 | `--v-theme-primaryText` |
| `--astrbot-color-text-secondary` | 次要文字 | `--v-theme-primaryText` 的透明度变体 |
| `--astrbot-color-background` | 页面背景 | `--v-theme-background` |
| `--astrbot-color-surface` | 表面背景 | `--v-theme-surface` |
| `--astrbot-color-border` | 边框与分隔线 | `--v-theme-border` |
| `--astrbot-color-error` | 错误状态 | `--v-theme-error` |

插件可视化视图的 Bridge 也使用同名令牌，见 [共享 Bridge API · 跟随用户配色](./star/guides/plugin-views/bridge.md)。

## 使用示例

在自定义 CSS 中按主题区分样式：

```css
html[data-theme="dark"] .v-card {
  border-radius: 12px;
}
```

也可以覆盖令牌：

```css
:root {
  --astrbot-color-primary: #0A9FC2;
}
```

WebUI 的全局基础样式、系统设置、配置表单和部分共享组件已经接入这些令牌；其余组件仍在逐步迁移，尚未接入的部分会直接使用 Vuetify 主题变量。因此，覆盖令牌只会影响已经使用该令牌的样式；需要整体更换主色或辅助色时，请继续使用系统设置中的主题颜色设置。

自定义 CSS 的入口、保存范围以及界面异常时的 `?safe=1` 恢复方式，见 [WebUI → 系统设置](../use/webui.md)。

## 其他共享令牌

| 类别 | 令牌 |
| --- | --- |
| 圆角 | `--astrbot-radius-control`、`--astrbot-radius-navigation`、`--astrbot-radius-menu`、`--astrbot-radius-card`、`--astrbot-radius-dialog`、`--astrbot-radius-pill` |
| 字体 | `--astrbot-font-ui`、`--astrbot-font-mono`、`--astrbot-font-cjk-sans`、`--astrbot-font-cjk-mono` |

字体令牌已用于全局界面、Markdown、代码块、日志和多数文本预览；`--astrbot-font-mono` 包含中文回退字体。
