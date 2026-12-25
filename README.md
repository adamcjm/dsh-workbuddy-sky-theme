# dsh-workbuddy-sky-theme

给 DeepSeek Harness（DSH）的 **WorkBuddy 主题**：把 WorkBuddy 5.13.1 的天空蓝浅色界面与深色语义色板，映射为 DSH 的一层主题 token 覆盖。

- 浅色模式 → **WorkBuddy Light**：侧边栏 `#e3ebff`、选中项 `#d0e1ff`、画布 `#f9fafe`、卡片 `#ffffff`、墨蓝文字 `#0b1636`、品牌蓝 `#3b6ae8`。
- 深色模式 → **WorkBuddy Dark**：画布 `#1a1a1a`、卡片 `#242424`、侧边栏 `#1f1f1f`、深色文字 `#f5f7fb`、品牌蓝 `#6b9cff`。
- 跟随系统 → 自动在两套之间切换。
- 覆盖 158 个 DSH token（135 个 alias + 14 个 specific/menu + 9 个 macOS 侧边栏 vibrancy token）；另注入 1 条 scoped CSS 规则：侧边栏选中行用 WorkBuddy 的 `#d0e1ff`，白色「新会话」胶囊按钮改为 WorkBuddy 同款平涂（透明底/透明边框，hover 用选中色）。
- 浅色侧边栏 tint 经 macOS 合成校准：`#e2ebff` → 实测渲染 `#e3ebff`，与 WorkBuddy 窗口完全一致。
- **插件自身不写偏好**、不改字体字号；仅在当前运行的主题上叠加 `overrideTokens` 层。禁用/卸载后恢复 DSH 原生主题，但保留 DSH 当前的外观偏好（见下文「安装时对偏好的改动与恢复」）。

配色、字体、字号的完整解析见 [docs/THEME-SPEC.md](docs/THEME-SPEC.md)。

## 兼容性

- 当前版本 **1.0.2** 按 DSH **0.4.0-alpha.1** 的 `ctx.theme.overrideTokens` 运行时与随包 token 表核对，`engines.dsh` 为 `^0.4.0-alpha.1`。
- 该范围覆盖 **0.4.x** 系列（含 `0.4.0-alpha.1`、后续 0.4 预发布与 0.4 稳定版），不包含 **0.5.0** 及以上；0.3.x 不再声明支持。DSH 0.4.0-alpha.1 的升级指南没有预告会触及本主题所用主题 API、token 或侧边栏选择器的变更，但 0.5 或其他破坏性发布前仍需复核。
- 侧边栏的选中行与新会话按钮样式依赖 DSH 当前的 CSS Module 类名片段（`_sidebarCol` / `_sessionRow` / `_selected` / `_newSession`）。若后续版本改名，158 项 token 覆盖仍会生效，但这两处侧边栏细节需要同步更新。

## 安装

从 npm（把 `desktop` 换成你的 DSH profile 名）：

```bash
dsh plugin --profile desktop add dsh-workbuddy-sky-theme@1.0.2
```

或直接从 GitHub 安装：

```bash
dsh plugin --profile desktop add github:adamcjm/dsh-workbuddy-sky-theme
```

也可以在 DSH 的 **插件 → Discover** 安装（本插件收录进插件市场后；目录条目见 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)）。

本地开发：打开 DSH 的 **插件** 页面添加本目录，或让 `plugin_manager` 的 `install_bundle` 指向本目录绝对路径。安装后插件在客户端启动时自动注册 token 覆盖层，无需重启会话即可生效。

## 选择 WorkBuddy 的浅色 / 深色

覆盖层跟随 DSH 的「设置 → 常规 → 外观」：

- 选 **浅色**：WorkBuddy Light（与工作台截图的蓝白界面一致）；
- 选 **深色**：WorkBuddy Dark；
- 选 **跟随系统**：由系统深浅色自动决定。

插件运行时只调用 `ctx.theme.overrideTokens(...)` 并注入一条 scoped 样式，不调用 `setTheme`、不写字体/字号/偏好。禁用或卸载后 token 覆盖层撤销，DSH 回到**原生**主题，并保留你当时的外观偏好。

## 字体与字号

主题不覆盖字体/字号，沿用 DSH 的字体设置。与 WorkBuddy 一致的推荐值（当前配置已满足）：

| 角色 | 字体 | 字号 |
|---|---|---|
| 文本 | `PingFang SC` | `15px`（WorkBuddy 对话正文 15px） |
| 代码 | `Menlo` | `13px` |
| 终端 | `Menlo` | `13px` |

WorkBuddy 的字体栈：`"PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif`；
代码字体栈：`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`。
字号阶梯 8/10/12/13/14/16/18/20/24/28/32px，行高 16/18/20/22/24/28/32/40px。

## 目录结构

```
dsh-workbuddy-sky-theme/
├── package.json            DSH bundle / client 清单
├── cordis.patch.yml        插入一行插件
├── index.js                Host 半侧（空 apply）
├── client.js               Client 半侧：158 项 {light,dark} token 覆盖
├── locale/{zh,en}.json     插件名称与描述
├── icon.svg                插件图标
├── assets/icon-180.png     市场卡片用 180px 图标
├── LICENSE                 MIT
├── docs/
│   ├── DETAIL.md           插件详情页（英文，单图）
│   ├── DETAIL.zh.md        插件详情页（中文，单图）
│   ├── preview.svg         无文字浅色/深色预览图（640×300）
│   └── THEME-SPEC.md       WorkBuddy 主题解析报告
└── test/
    ├── theme.mjs           零依赖校验
    └── fixtures/dsh-default-tokens.json  DSH 默认 token 名称快照
```

## 验证

```bash
npm test
```

测试在 `vm` 中加载真实 `client.js`，断言：

- 模块 id = 包名、`inject: ['theme']`、`apply()` 通过 `ctx.effect` 注册并在清理时调用 disposer；
- 158 项全部是 `{ light, dark }` 非空字符串对；
- `engines.dsh` 为 `^0.4.0-alpha.1`，运行时门禁接受 DSH 0.4.0-alpha.1；
- 135 个 DSH alias token 全覆盖；token 名与 DSH 0.4.0-alpha.1 默认表对齐（防止拼写漂移）；
- 关键色与 WorkBuddy 采样/源 token 一致；
- 26 组对比校验通过：含两种模式的主/次/三级/caption 文字、链接，以及 DSH 真实组件配对（输入栏发送按钮 `label-on-color` on `button-info-fill/hover`、主按钮 `label-primary-foreground` on `button-primary-fill/hover`、反色按钮 `label-primary-inverted` on `button-contrast-fill`）。浅色主文字 17.03:1、发送按钮 4.76:1；深色发送按钮 4.60:1 / hover 5.29:1。

## 卸载

在 DSH 插件页面禁用或移除 `dsh-workbuddy-sky-theme` 即可。`ctx.effect` 会撤销 `overrideTokens` 层，DSH 回到原生配色，并保留当前外观偏好（不会自动改动「浅色/深色」设置）。

## 许可

MIT
