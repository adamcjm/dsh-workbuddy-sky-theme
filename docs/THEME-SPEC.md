# WorkBuddy 主题解析报告（→ DSH）

> 解析对象：macOS 上正在运行的 WorkBuddy 5.13.1（`com.tencent.workbuddy.mac`，`/Applications/WorkBuddy.app`），
> 包括会话窗口与「新建任务」新会话窗口。目标是给 `dsh-workbuddy-sky-theme` 提供可追溯的配色、字体与字号依据。

## 1. 数据来源与方法

| 来源 | 用途 |
|---|---|
| 新会话窗口截图（1554×1085）像素采样 | 确认当前**实际渲染**的界面颜色（侧边栏、画布、选中项、输入卡片等） |
| `app.asar/renderer/assets/tokens-CVW88a0G.css`（WorkBuddy 随包设计 token） | 官方语义 token、字体、字号、圆角、阴影、状态色；浅色 2037 个 `--wb-*` 变量，深色 1036 个覆盖 |
| 主界面 / 新会话编译后 CSS（`use-claw-control-6Nrb3XE.css` 等） | 核对 macOS 侧边栏 vibrancy、新会话卡片等使用的位置 |

## 2. 当前主题结论：WorkBuddy Light（天空蓝白）

界面的主色不是 tokens.css 默认的中性灰，而是当前窗口实际渲染的**淡蓝侧边栏 + 蓝白画布**；以下为截图采样值（取众数像素）：

| 界面位置 | 采样值 | 备注 |
|---|---|---|
| 侧边栏底色 | `#e3ebff` | 纯色，非渐变 |
| 侧边栏选中项（新建任务） | `#d0e1ff` | 圆角高亮条 |
| 主区 / 新会话画布 | `#f9fafe` | 顶部略偏 `#f7fbfe` |
| 输入卡片底色 | `#ffffff` | 大圆角卡片 |
| 输入卡片描边 | `#dee0e4` | 1px 浅灰描边 |
| 输入卡片下沿蓝色投影带 | `#dce4fa` | WorkBuddy 输入卡片标志性蓝色下沿 |
| 主标题文字 | `#00001c`（采样）→ 设计取值 `#0b1636` | 深墨蓝黑 |
| 次级/正文文字 | `#0b1636` → 设计取值 `#4b5a7a` | 灰蓝 |
| 页脚链接蓝 | `#3e82f3`（采样）≈ 品牌蓝 `#4f7df3` | WorkBuddy blue-6 |
| 发送按钮（禁用态） | `#b8b9f8` 浅紫 | 可用态取 `#2563eb` / `#3b6ae8` |

用到的 WorkBuddy 官方调色板（light）：`blue-5 #4f86ff`、`blue-6 #4f7df3`、`blue-7 #3370ff`、`blue-8 #2563eb`、`green-8 #0cbf5b`、`orange-8 #ff7800`、`red-8 #f64041`、`purple-7 #7b61ff`、`cyan-5 #06b6d4`。

## 3. WorkBuddy 官方设计 token（tokens.css）

### 3.1 字体

```css
--wb-font-family: "PingFang SC", -apple-system, BlinkMacSystemFont,
  "Segoe UI", "Helvetica Neue", Arial, sans-serif;
--wb-font-code-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
--wb-font-weight-400: 400;
--wb-font-weight-500: 500;
--wb-font-weight-600: 600;
--wb-font-weight-700: 700;
```

中文在 macOS 上优先 **PingFang SC**，西文回退 `-apple-system` / `Segoe UI` / `Helvetica Neue` / Arial。
代码字体是 **SF Mono / SFMono-Regular → Menlo → Monaco → Consolas → monospace**。

### 3.2 字号阶梯

| Token | 值 | | Token | 值 |
|---|---|---|---|---|
| `--wb-font-size-1` | 8px | | `--wb-font-size-7` | 18px |
| `--wb-font-size-2` | 10px | | `--wb-font-size-8` | 20px |
| `--wb-font-size-3` | 12px | | `--wb-font-size-9` | 24px |
| `--wb-font-size-4` | 13px | | `--wb-font-size-10` | 28px |
| `--wb-font-size-5` | 14px | | `--wb-font-size-11` | 32px |
| `--wb-font-size-6` | 16px | | | |

行高阶梯：`16 / 18 / 20 / 22 / 24 / 28 / 32 / 40 px`。

### 3.3 典型文本样式

| 用途 | 字号 / 行高 | 字重 |
|---|---|---|
| 正文 `--wb-font-body-*` | 14px / 22px | 400 |
| 对话正文 `--wb-font-chatflow-p1-*` | **15px** | 400 |
| 对话次级 `--wb-font-chatflow-p2-*` | 13px / 23px | 400 |
| 对话小字 `--wb-font-chatflow-p3-*` | 11px / 19px | 400 |
| 对话 H1 / H2 / H3 / H4 | 21/37、19/33、17/30、15px | 600 |
| 说明文字 caption | 12px / 18px | 400 |
| 代码 `--wb-font-code-*` | 13px / 20px | 400 |
| 输入框 / 按钮 / 选项卡 | 14px / 22px | 400（选中 tab 600） |
| 展示标题 display | 32px / 40px | 700 |

### 3.4 圆角、阴影

- 圆角：`xs 2 / sm 4 / md 6 / lg 8 / xl 12 / 2xl 16 / 3xl 20 / 4xl 24 / full 9999 px`
- 阴影：
  - 卡片：`0 1px 2px #0000000a`；悬停 `0 8px 20px #0000001f`
  - 下拉：`0 6px 24px 0 #0000000a, 0 4px 6px 0 #0000000a`
  - 对话框：`0 8px 48px -4px rgba(0,0,0,.12), 0 6px 12px -4px rgba(0,0,0,.06)`
  - 输入框：`0 16px 32px -4px rgba(0,0,0,.04), 0 2px 4px -2px rgba(0,0,0,.08)`
  - 聚焦环：`0 0 0 2px #1a79ff1a`

### 3.5 关键语义 token（浅色 / 深色）

| 语义 | Light | Dark |
|---|---|---|
| 主画布 `--wb-bg-content` / `--wb-bg-primary` | `#ffffff` | `#1a1a1a` / `#1f1f1f` |
| 次级表面 `--wb-bg-secondary` | `#f2f2f2` | `#292929` |
| 卡片 `--wb-bg-card` | `#ffffff` | `#242424` |
| 弹层 `--wb-bg-popover` / `--wb-bg-modal` | `#ffffff` / `#ffffff` | `#242424` / `#141414` |
| 默认侧边栏 `--wb-sidebar-bg` | `#f7f7f7` | `#1f1f1f` |
| 悬停 `--wb-bg-hover` | `color-mix(black 5%)` | `color-mix(white 6%)` |
| 选中 `--wb-bg-item-selected` | `#f4f5f5` | `#272b2b` |
| 动作蓝 `--wb-bg-action` | `#2563eb` | `#60a5fa` |
| 默认边框 `--wb-border-default` | `color-mix(black 8%)` | `color-mix(white 14%)` |
| 卡片边框 `--wb-border-card` | `#00000014` | `#ffffff1a` |
| 主文字 `--wb-color-text-primary` | `#000000` | `#ffffff` |
| 次文字 `--wb-color-text-secondary` | `rgba(0,0,0,.7)`（实色 `#5d5d5d`） | `rgba(255,255,255,.65)` |
| 三级文字 `--wb-color-text-tertiary` | `rgba(0,0,0,.5)` | `rgba(255,255,255,.5)` |
| 占位文字 `--wb-color-text-placeholder` | `#8a9099` | `#727882` |
| 链接 `--wb-color-text-link-default` | `#1470b4` | `#46a8f0` |
| 错误 / 成功 / 警告 | `#f64041` / `#0cbf5b` / `#ff7800` | `#ec7474` / `#47cf84` / `#ff8420` |
| 错误软底 / 成功软底 / 警告软底 | `#fef2f2` / `#e8f5e9` / `#fff8e6` | `#351d1d` / `#1d351e` / `#b47a0026` |
| 新会话画布 `--wb-home-bg-primary` / `-secondary` | `#f2f2f2` / `#ffffff` | `#1f1f1f` / `#141414` |
| 输入卡片 `--wb-home-composer-card-bg` | `#fafafa` | `#2a2a2a` |

## 4. 映射到 DSH 主题

`dsh-workbuddy-sky-theme` 用**一层 token 覆盖**接入 DSH：

```js
ctx.effect(() => ctx.theme.overrideTokens('dsh-workbuddy-sky-theme', TOKENS))
```

- 每个 token 都有 `{ light, dark }` 两个值，跟随 DSH「外观」设置：浅色 → WorkBuddy Light，深色 → WorkBuddy Dark，跟随系统 → 自动。
- 不写入主题偏好、字体或字号设置；卸载/禁用插件时 `ctx.effect` 调用 disposer，DSH 原主题逐 token 恢复。
- 共覆盖 **158 个 token**：135 个 `--dsw-alias-*`、14 个 `--dsw-specific-*`/`--dsw-menu-surface-fill`、9 个 macOS 侧边栏 vibrancy token。

### 4.1 核心映射表

| DSH token | 对应 WorkBuddy 语义 | Light | Dark |
|---|---|---|---|
| `--dsw-alias-bg-base` | 主画布 | `#f9fafe` | `#1a1a1a` |
| `--dsw-alias-bg-layer-1` | 卡片 / 输入卡 | `#ffffff` | `#242424` |
| `--dsw-alias-bg-layer-2` | 弹层 / 次级表面 | `#ffffff` | `#2a2a2a` |
| `--dsw-alias-bg-layer-3` | 嵌套表面 | `#f3f6ff` | `#303030` |
| `--dsw-alias-bg-overlay` | 浮层 | `#ffffff` | `#2a2a2a` |
| `--dsw-alias-label-primary` | 主文字 | `#0b1636` | `#f5f7fb` |
| `--dsw-alias-label-secondary` | 次级文字 | `#4b5a7a` | `#b3bdd2` |
| `--dsw-alias-label-tertiary` | 三级文字 | `#566584` | `#8a94a8` |
| `--dsw-alias-label-caption` | 说明小字 | `#5f6e8f` | `#7e889b` |
| `--dsw-alias-label-primary-inverted` | 反色表面文字 | `#ffffff` | `#0b1636` |
| `--dsw-alias-border-l1` | 细边 | `rgba(15,23,42,.06)` | `rgba(255,255,255,.07)` |
| `--dsw-alias-border-l2` | 主边 | `rgba(15,23,42,.10)` | `rgba(255,255,255,.12)` |
| `--dsw-alias-brand-primary` | 品牌蓝 | `#3b6ae8` | `#6b9cff` |
| `--dsw-alias-button-primary-fill` | 主按钮 | `#3b6ae8` | `#6b9cff` |
| `--dsw-alias-button-primary-hover` | 主按钮悬停 | `#2f5bd4` | `#8ab4ff` |
| `--dsw-alias-button-info-fill` | 发送按钮填充（配白字） | `#3b6ae8` | `#466ee0` |
| `--dsw-alias-button-info-hover` | 发送按钮悬停（配白字） | `#2f5bd4` | `#3f63d6` |
| `--dsw-alias-button-contrast-fill` | 反色按钮填充（配深/白字） | `#17223d` | `#eef3ff` |
| `--dsw-alias-link` | 链接 | `#2563eb` | `#6baaf8` |
| `--dsw-alias-markdown-code-block` | 代码块 | `#f4f6fb` | `#242424` |
| `--dsw-alias-state-error-primary` | 错误 | `#f64041` | `#ff6b6b` |
| `--dsw-alias-state-success-primary` | 成功 | `#0cbf5b` | `#2ee07e` |
| `--dsw-alias-state-warn-primary` | 警告 | `#ff7800` | `#ff9540` |
| `--dsw-specific-sidebar-fill` | 侧边栏 | `#e3ebff` | `#1f1f1f` |
| `--dsw-specific-sidebar-nav-item-active` | 侧边栏选中 | `#d0e1ff` | `#2c3a5c` |
| `--dsw-specific-sidebar-tint` | macOS vibrancy 铺底（校准值，实测渲染 `#e3ebff`） | `#e2ebff` | `#1f1f1f` |
| `--dsw-specific-bubble` | 用户气泡 | `#e9eefb` | `#2a3448` |
| `--dsw-specific-bubble-highlight` | 气泡高亮 | `#d0e1ff` | `#3a4b6b` |
| `--dsw-alias-markdown-inline-code` | 行内代码 | `#eef2f9` | `#333333` |

完整 158 项见 [`client.js`](../client.js) 的 `ROWS` 表（每行 `[token, light, dark]`）。

### 4.2 取舍说明

1. **品牌蓝**：WorkBuddy 的蓝色系是 `#4f7df3 / #3370ff / #2563eb`。DSH 主按钮文字用 `--dsw-alias-label-primary-foreground`（浅色为白），纯 `#4f7df3` 上白字对比度只有 3.78:1；因此填充型品牌色加深到 `#3b6ae8`（白字 **4.76:1**），而强调 token `--dsw-alias-brand-primary-new-colorprimary-new-color` 保留 `#4f7df3` 原色。深色模式填充用 `#6b9cff`，按钮文字改为深墨蓝 `#0b1636`（**6.62:1**）。
2. **侧边栏**：WorkBuddy 窗口实际是 `#e3ebff` 平涂；DSH 在 macOS 上用 vibrancy + tint + wash 的合成层。本主题把 `--dsw-specific-sidebar-tint` 设为 `#e3ebff`，把 wash-top/bottom 置透明，并给 glass-fill 上白色半透明，得到与 WorkBuddy 一致的平涂淡蓝侧边栏。
3. **发送按钮**：DSH 输入栏主按钮（`.JZLxKW_primary`）用 `--dsw-alias-button-info-fill` 作底色、`--dsw-alias-label-on-color`（始终白）作前景，而不是 `--dsw-alias-label-primary-foreground`。所以深色下 `button-info-fill/hover` 单独取更深的 `#466ee0 / #3f63d6`（白字 **4.60 / 5.29:1**），不能沿用 `#6b9cff / #8ab4ff`（白字只有 2.68 / 2.09:1）。
4. **文字与反色层**：浅色三级文字从 `#6b7a99` 加深到 `#566584`（画布 5.61:1、侧边栏 4.90:1），caption 取 `#5f6e8f`（画布 4.89:1）。深色 `label-primary-inverted` 改为 `#0b1636`：它配对的是 `button-contrast-fill`（深色下为浅底 `#eef3ff`）和 `label-primary` 背景上的版本徽标，而不是 `brand-primary-invert`。
5. **侧边栏合成校准**：macOS 的 DSH 侧边栏由 vibrancy + tint + wash 合成，直接设 tint `#e3ebff` 在窗口里实测会呈现 `#e5ebff`（偏亮）；校准 tint 为 `#e2ebff` 后实测渲染回到 `#e3ebff`，与 WorkBuddy 截图逐像素一致。另因 DSH 的选中会话行用 `--dsw-alias-interactive-bg-hover`（7% 淡色）而非 `--dsw-specific-sidebar-nav-item-active`，主题通过 `ctx.effect` 注入一条 scoped CSS 规则（`[class*="_sidebarCol"] [role="treeitem"][aria-selected="true"]` 与 `[class*="_sessionRow"][class*="_selected"]`），让选中行显示 WorkBuddy 的 `#d0e1ff`（实测截图 `#d0e2fe`）；同时把 DSH 的白色「新会话」胶囊按钮改为 WorkBuddy 的平涂样式（透明底 + 透明边框，hover 用 `#d0e1ff`），避免侧边栏整体发白。卸载时该 `<style>` 与 token 层一并清理。

### 4.3 字体与字号在 DSH 中的建议设置

插件**不覆盖** `--dsw-font-family` / 字号变量，尊重 DSH「设置 → 常规 → 外观 → 更多字体设置」里的用户选择。与 WorkBuddy 当前观感对齐的推荐值：

| 角色 | DSH 设置 | WorkBuddy 依据 |
|---|---|---|
| 文本字体 | `PingFang SC` | `--wb-font-family` 首选字体 |
| 文本字号 | `15px` | `--wb-font-chatflow-p1-size: 15px`（对话正文） |
| 代码字体 | `Menlo`（或 `SF Mono, Menlo, Monaco, Consolas`） | `--wb-font-code-family` |
| 代码字号 | `13px` | `--wb-font-code-size: 13px` |
| 终端字号 | `13px` | 与代码一致 |

DSH 当前配置已是 `PingFang SC` / 15px / `Menlo` / 13px / 13px，安装主题后无需再改字体设置。

## 5. 对比度校验（WCAG 2.x）

由 `test/theme.mjs` 自动计算并断言（共 26 组；下列为节选，数值取实际 token 值）：

| 组合 | 对比度 |
|---|---|
| Light 主文字 on 画布 | 17.03 : 1 |
| Light 次文字 on 画布 | 6.62 : 1 |
| Light 三级文字 on 画布 / 侧边栏 | 5.61 : 1 / 4.90 : 1 |
| Light caption on 画布 | 4.89 : 1 |
| Light 链接 `#2563eb` on 画布 | 4.96 : 1 |
| Light 发送按钮：白 on `#3b6ae8` / hover `#2f5bd4` | 4.76 : 1 / 5.89 : 1 |
| Light 主按钮：白 on `#3b6ae8` / hover `#2f5bd4` | 4.76 : 1 / 5.89 : 1 |
| Light 反色按钮：`#ffffff` on `#17223d` | 15.76 : 1 |
| Dark 主文字 on 画布 | 16.23 : 1 |
| Dark 次文字 on 画布 | 9.22 : 1 |
| Dark 三级文字 / caption on 画布 | 5.70 : 1 / 4.87 : 1 |
| Dark 链接 `#6baaf8` on 画布 | 7.24 : 1 |
| Dark 发送按钮：白 on `#466ee0` / hover `#3f63d6` | 4.60 : 1 / 5.29 : 1 |
| Dark 主按钮：`#0b1636` on `#6b9cff` / hover `#8ab4ff` | 6.62 : 1 / 8.50 : 1 |
| Dark 反色按钮：`#0b1636` on `#eef3ff` | 15.99 : 1 |

## 6. 验证

```bash
cd ~/.dsh/dev/dsh-workbuddy-sky-theme
node test/theme.mjs
```

测试在 `vm` 中加载真实 `client.js`，捕获 `ctx.theme.overrideTokens` 的入参并核对：`engines.dsh`、模块 id / inject / disposer、158 项全部为 `{light,dark}` 对、135 个 DSH alias 全覆盖、名称与 DSH 0.4.0-alpha.1 `design-platform.css` 默认 token 表（`test/fixtures/dsh-default-tokens.json`）对齐、关键色与对比度。

### 运行中 DSH 的实测（安装后截屏采样）

| 位置 | WorkBuddy Light（DSH 浅色） | WorkBuddy Dark（DSH 深色） |
|---|---|---|
| 侧边栏底色 | `#e3ebff`（tint `#e2ebff` 经 vibrancy 合成后实测） | `#1f1f1f` |
| 主区画布 | `#f9fafe` | `#1a1a1a` |
| 用户气泡 | `#eaeefd`（目标 `#e9eefb`） | `#2a3449`（目标 `#2a3448`） |
| 输入框 / 编辑器卡片 | `#ffffff` | `#2a2a2a` |

安装 `dsh-workbuddy-sky-theme` 后 DSH 的 `Theme.listTokens` 由 14 个基础项变为 158 项，Client 端 token 覆盖层激活；浅色与深色截图均通过像素采样核对。

**禁用 / 重新启用实测**（`plugin_manager set_bundle`，不重启宿主）：

| 步骤 | 侧边栏 | 主区 | 结果 |
|---|---|---|---|
| 启用主题（浅色） | `#e3ebff`（选中行 `#d0e2fe`） | `#f9fafe` | WorkBuddy Light 生效 |
| `enabled=false` 禁用 | `#eceef0` | `#ffffff` | 回到 DSH 原生浅色，`preference: light` 保留 |
| `enabled=true` 重新启用 | `#e3ebff` | `#f9fafe` | WorkBuddy Light 恢复 |

即：禁用/卸载只撤销 token 覆盖层，不改写外观偏好；安装时对偏好的改动与备份见 README「安装时对偏好的改动与恢复」。
