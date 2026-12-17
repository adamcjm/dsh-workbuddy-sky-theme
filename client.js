/**
 * Browser half of `dsh-workbuddy-sky-theme`.
 *
 * Applies a WorkBuddy 5.13.1 skin as one token override layer on top of the
 * active DSH theme via `ctx.theme.overrideTokens`. Every token carries a
 * `{ light, dark }` pair, so the skin follows DSH's built-in Appearance
 * preference:
 *
 *   DSH 「浅色」  -> WorkBuddy Light  (sky-blue sidebar #e3ebff, canvas #f9fafe)
 *   DSH 「深色」  -> WorkBuddy Dark   (surface #1a1a1a, cards #242424)
 *   DSH 「跟随系统」-> whichever the system resolves to
 *
 * The layer is registered with `ctx.effect`, so unloading or disabling the
 * plugin retracts exactly what it added and restores the stock DSH palette.
 * No preference, font setting, or user setting is written by this plugin.
 *
 * Values come from the running WorkBuddy 5.13.1 window (sampled pixels on
 * macOS) and its shipped `tokens-*.css` design system. See docs/THEME-SPEC.md.
 */
window.__ModuleLoader__.load({
  id: 'dsh-workbuddy-sky-theme',
  factory() {
    /** [token name, WorkBuddy Light value, WorkBuddy Dark value] */
    var ROWS = [
      // ---- Surfaces -------------------------------------------------------
      ['--dsw-alias-appearance-selected-border', '#4f7df3', '#6b9cff'],
      ['--dsw-alias-appearance-selected-fill', '#d0e1ff', '#2f3f61'],
      ['--dsw-alias-bg-base', '#f9fafe', '#1a1a1a'],
      ['--dsw-alias-bg-document-preview', '#f1f4fb', '#1f1f1f'],
      ['--dsw-alias-bg-document-selection', 'rgba(79, 125, 243, 0.32)', 'rgba(79, 125, 243, 0.40)'],
      ['--dsw-alias-bg-layer-1', '#ffffff', '#242424'],
      ['--dsw-alias-bg-layer-2', '#ffffff', '#2a2a2a'],
      ['--dsw-alias-bg-layer-3', '#f3f6ff', '#303030'],
      ['--dsw-alias-bg-mask-1', 'rgba(15, 23, 42, 0.24)', 'rgba(0, 0, 0, 0.50)'],
      ['--dsw-alias-bg-mask-2', 'rgba(15, 23, 42, 0.12)', 'rgba(0, 0, 0, 0.20)'],
      ['--dsw-alias-bg-mask-3', 'rgba(15, 23, 42, 0.48)', 'rgba(0, 0, 0, 0.48)'],
      ['--dsw-alias-bg-mask-drop', 'rgba(255, 255, 255, 0.72)', 'rgba(31, 31, 31, 0.72)'],
      ['--dsw-alias-bg-mask-photo', 'rgba(0, 0, 0, 0.88)', 'rgba(0, 0, 0, 0.88)'],
      ['--dsw-alias-bg-module-platform', '#edf2ff', '#242b3a'],
      ['--dsw-alias-bg-multi-select', '#e6eeff', '#2b3345'],
      ['--dsw-alias-bg-overlay', '#ffffff', '#2a2a2a'],
      ['--dsw-alias-bg-presentation-stage', '#000000', '#000000'],
      ['--dsw-alias-bg-skeleton', 'rgba(15, 23, 42, 0.06)', 'rgba(255, 255, 255, 0.08)'],

      // ---- Borders --------------------------------------------------------
      ['--dsw-alias-border-inverted', 'rgba(0, 0, 0, 0)', 'rgba(255, 255, 255, 0.06)'],
      ['--dsw-alias-border-inverted2', 'rgba(0, 0, 0, 0)', 'rgba(255, 255, 255, 0.08)'],
      ['--dsw-alias-border-l1', 'rgba(15, 23, 42, 0.06)', 'rgba(255, 255, 255, 0.07)'],
      ['--dsw-alias-border-l2', 'rgba(15, 23, 42, 0.10)', 'rgba(255, 255, 255, 0.12)'],
      ['--dsw-alias-border-l2-darkmode-thin', 'rgba(15, 23, 42, 0.10)', 'rgba(255, 255, 255, 0.08)'],
      ['--dsw-alias-border-l3', 'rgba(15, 23, 42, 0.14)', 'rgba(255, 255, 255, 0.16)'],
      ['--dsw-alias-border-l4', 'rgba(15, 23, 42, 0.20)', 'rgba(255, 255, 255, 0.20)'],
      ['--dsw-alias-border-selected', '#7c9cf3', '#6b9cff'],

      // ---- Brand & buttons ------------------------------------------------
      ['--dsw-alias-brand-primary', '#3b6ae8', '#6b9cff'],
      ['--dsw-alias-brand-primary-invert', '#1e2a45', '#eef3ff'],
      ['--dsw-alias-brand-primary-new-colorprimary-new-color', '#4f7df3', '#6b9cff'],
      ['--dsw-alias-brand-text', '#2563eb', '#8ab4ff'],
      ['--dsw-alias-button-contrast-fill', '#17223d', '#eef3ff'],
      ['--dsw-alias-button-elevated-fill', '#ffffff', '#2f2f2f'],
      ['--dsw-alias-button-floating-fill', '#ffffff', '#2f2f2f'],
      ['--dsw-alias-button-floating-hover', '#eef3ff', '#3a3a3a'],
      ['--dsw-alias-button-ghost-active-border', '#4f7df3', '#6b9cff'],
      ['--dsw-alias-button-ghost-active-fill', '#d0e1ff', '#2e3d5e'],
      ['--dsw-alias-button-ghost-active-hover', '#c2d7ff', '#384a70'],
      ['--dsw-alias-button-info-fill', '#3b6ae8', '#466ee0'],
      ['--dsw-alias-button-info-hover', '#2f5bd4', '#3f63d6'],
      ['--dsw-alias-button-primary-dimmed', '#c7d6fb', '#34415f'],
      ['--dsw-alias-button-primary-fill', '#3b6ae8', '#6b9cff'],
      ['--dsw-alias-button-primary-hover', '#2f5bd4', '#8ab4ff'],
      ['--dsw-alias-button-tool-bar-fill', 'rgba(84, 85, 87, 0.5)', 'rgba(84, 85, 87, 0.5)'],
      ['--dsw-alias-button-tool-bar-fill-invisible', 'rgba(31, 31, 31, 0.36)', 'rgba(31, 31, 31, 0.36)'],
      ['--dsw-alias-button-tool-bar-hover', 'rgba(84, 85, 87, 0.6)', 'rgba(84, 85, 87, 0.6)'],

      // ---- Cards & charts -------------------------------------------------
      ['--dsw-alias-card-fill', '#ffffff', '#242424'],
      ['--dsw-alias-card-fill-hover', '#f2f6ff', '#2f2f2f'],
      ['--dsw-alias-card-tile-fill', '#f5f8ff', '#2c2c2c'],
      ['--dsw-alias-chart-messages', '#4f86ff', '#6b9cff'],
      ['--dsw-alias-chart-system', '#94a3b8', '#94a3b8'],
      ['--dsw-alias-chart-tools', '#a78bfa', '#a78bfa'],

      // ---- Diffs & code ---------------------------------------------------
      ['--dsw-alias-code-diff-added', 'rgba(12, 191, 91, 0.10)', 'rgba(46, 224, 126, 0.12)'],
      ['--dsw-alias-code-diff-deleted', 'rgba(246, 64, 65, 0.09)', 'rgba(255, 107, 107, 0.12)'],
      ['--dsw-alias-file-diff-added-bg', '#e9f7ef', '#1b3227'],
      ['--dsw-alias-file-diff-added-gutter', '#eff9f3', '#162a20'],
      ['--dsw-alias-file-diff-added-marker', '#0cbf5b', '#43f08f'],
      ['--dsw-alias-file-diff-deleted-bg', '#fdecea', '#3a2020'],
      ['--dsw-alias-file-diff-deleted-gutter', '#fef1ef', '#2e1818'],
      ['--dsw-alias-file-diff-deleted-marker', '#f64041', '#ff6b6b'],

      // ---- Hover cards (stay dark in both palettes) -----------------------
      ['--dsw-alias-hovercard-bg', '#1e2a45', '#2b3448'],
      ['--dsw-alias-hovercard-label-primary', '#ffffff', '#ffffff'],
      ['--dsw-alias-hovercard-label-secondary', '#c9d4ea', '#c9d4ea'],
      ['--dsw-alias-hovercard-label-tertiary', '#9fb0d0', '#9fb0d0'],
      ['--dsw-alias-hovercard-state-done', '#a78bfa', '#a78bfa'],
      ['--dsw-alias-hovercard-state-error', '#ff8a8a', '#ff8a8a'],

      // ---- Illustrations --------------------------------------------------
      ['--dsw-alias-illustration-background', '#e8eeff', '#232a3a'],
      ['--dsw-alias-illustration-backing', '#c5d3f2', '#3d475c'],
      ['--dsw-alias-illustration-detail', '#b9c9e8', '#57607a'],
      ['--dsw-alias-illustration-inset', '#f2f6ff', '#3d475c'],
      ['--dsw-alias-illustration-shadow', '#f2f6ff', '#3d475c'],
      ['--dsw-alias-illustration-surface', '#f2f6ff', '#303b52'],

      // ---- Interactive fills ----------------------------------------------
      ['--dsw-alias-interactive-bg-active', 'rgba(79, 125, 243, 0.13)', 'rgba(255, 255, 255, 0.14)'],
      ['--dsw-alias-interactive-bg-hover', 'rgba(79, 125, 243, 0.07)', 'rgba(255, 255, 255, 0.08)'],
      ['--dsw-alias-interactive-bg-hover-accent', 'rgba(79, 125, 243, 0.16)', 'rgba(255, 255, 255, 0.22)'],
      ['--dsw-alias-interactive-bg-hover-danger', 'rgba(246, 64, 65, 0.08)', 'rgba(255, 107, 107, 0.16)'],
      ['--dsw-alias-interactive-bg-hover-solid', '#eaf0ff', '#323232'],

      // ---- JSON tree ------------------------------------------------------
      ['--dsw-alias-json-tree-hover', 'rgba(15, 23, 42, 0.05)', 'rgba(255, 255, 255, 0.06)'],
      ['--dsw-alias-json-tree-icon', '#6b7a99', '#a5b3cc'],
      ['--dsw-alias-json-tree-keyword', '#7b61ff', '#b4a5ff'],
      ['--dsw-alias-json-tree-number', '#2563eb', '#7ab0ff'],
      ['--dsw-alias-json-tree-property', '#9a5b13', '#e0b06b'],
      ['--dsw-alias-json-tree-punctuation', '#334155', '#cbd5e1'],
      ['--dsw-alias-json-tree-string', '#0c9a5c', '#6fe0a5'],

      // ---- Labels ---------------------------------------------------------
      ['--dsw-alias-label-caption', '#5f6e8f', '#7e889b'],
      ['--dsw-alias-label-deep-diving', '#3b6ae8', '#8ab4ff'],
      ['--dsw-alias-label-deep-diving-shimmer', '#8aa9f8', '#b9d2ff'],
      ['--dsw-alias-label-dimmed', '#c3cde2', '#4a5263'],
      ['--dsw-alias-label-document-preview', '#4b5a7a', '#b3bdd2'],
      ['--dsw-alias-label-on-color', '#ffffff', '#ffffff'],
      ['--dsw-alias-label-primary', '#0b1636', '#f5f7fb'],
      ['--dsw-alias-label-primary-bluish', '#1e3a8a', '#dfe8ff'],
      ['--dsw-alias-label-primary-dimmed', '#16264a', '#dfe6f5'],
      ['--dsw-alias-label-primary-foreground', '#ffffff', '#0b1636'],
      ['--dsw-alias-label-primary-inverted', '#ffffff', '#0b1636'],
      ['--dsw-alias-label-shimmer', 'rgba(11, 22, 54, 0.28)', 'rgba(255, 255, 255, 0.42)'],
      ['--dsw-alias-label-secondary', '#4b5a7a', '#b3bdd2'],
      ['--dsw-alias-label-tertiary', '#566584', '#8a94a8'],
      ['--dsw-alias-link', '#2563eb', '#6baaf8'],

      // ---- Markdown & menus ----------------------------------------------
      ['--dsw-alias-markdown-citation', '#edf2ff', '#2c3a57'],
      ['--dsw-alias-markdown-code-block', '#f4f6fb', '#242424'],
      ['--dsw-alias-markdown-code-block-banner', '#eef2fa', '#2c2c2c'],
      ['--dsw-alias-markdown-code-segment-selected', '#ffffff', '#343b4f'],
      ['--dsw-alias-markdown-code-segment-unselected', '#eef2fb', '#2a2f3d'],
      ['--dsw-alias-markdown-inline-code', '#eef2f9', '#333333'],
      ['--dsw-alias-markdown-placeholder', '#eef2ff', '#2f3542'],
      ['--dsw-alias-markdown-tag', '#e9eeff', '#2c3a57'],
      ['--dsw-alias-menu-group-header-fill', 'rgba(249, 250, 254, 0.94)', 'rgba(36, 36, 36, 0.94)'],
      ['--dsw-alias-menu-icon', '#2c3e66', '#c5cfe3'],

      // ---- Scrollbars -----------------------------------------------------
      ['--dsw-alias-scrollbar-bg-l1', '#d8e0f0', '#3a3f4d'],
      ['--dsw-alias-scrollbar-bg-l2', '#d8e0f0', '#3f4555'],
      ['--dsw-alias-scrollbar-hover-l1', '#b9c6e3', '#4a5163'],
      ['--dsw-alias-scrollbar-hover-l2', '#b9c6e3', '#565e72'],

      // ---- States ---------------------------------------------------------
      ['--dsw-alias-state-business-primary', '#3b6ae8', '#7aa7ff'],
      ['--dsw-alias-state-business-tertiary', '#e6efff', '#22304f'],
      ['--dsw-alias-state-done-primary', '#7b61ff', '#a78bfa'],
      ['--dsw-alias-state-error-primary', '#f64041', '#ff6b6b'],
      ['--dsw-alias-state-error-secondary', '#f98a8b', '#ff8a8a'],
      ['--dsw-alias-state-idle-primary', '#9aa8c2', '#5c6577'],
      ['--dsw-alias-state-success-primary', '#0cbf5b', '#2ee07e'],
      ['--dsw-alias-state-success-secondary', '#47cf84', '#66d799'],
      ['--dsw-alias-state-success-tertiary', '#e7f8f0', '#153825'],
      ['--dsw-alias-state-warn-label', '#b45309', '#fbbf24'],
      ['--dsw-alias-state-warn-primary', '#ff7800', '#ff9540'],
      ['--dsw-alias-state-warn-secondary', '#ffa760', '#ffb980'],
      ['--dsw-alias-state-warn-tertiary', '#fff4e5', '#3d2a12'],
      ['--dsw-alias-switch-thumb', '#ffffff', '#cfd8ea'],

      // ---- Toast / tooltip / trajectory -----------------------------------
      ['--dsw-alias-toast-action', '#93c5fd', '#93c5fd'],
      ['--dsw-alias-toast-bg', '#1e2a45', '#2b3448'],
      ['--dsw-alias-toast-label', '#ffffff', '#ffffff'],
      ['--dsw-alias-tooltip-bg', '#1e2a45', '#2b3448'],
      ['--dsw-alias-tooltip-key-bg', 'rgba(255, 255, 255, 0.16)', 'rgba(255, 255, 255, 0.16)'],
      ['--dsw-alias-tooltip-label', '#ffffff', '#ffffff'],
      ['--dsw-alias-trajectory-accent', '#4f7df3', '#6b9cff'],
      ['--dsw-alias-turn-trigger-bg', '#eef3ff', '#2b3448'],
      ['--dsw-alias-turn-trigger-bg-hover', '#e0eaff', '#333e58'],

      // ---- Component-specific tokens (sidebar, bubbles, menus) ------------
      ['--dsw-specific-bubble', '#e9eefb', '#2a3448'],
      ['--dsw-specific-bubble-highlight', '#d0e1ff', '#3a4b6b'],
      ['--dsw-specific-file-upload-track', 'rgba(15, 23, 42, 0.08)', 'rgba(255, 255, 255, 0.10)'],
      ['--dsw-specific-guide-hero', '#e3ebff', '#242424'],
      ['--dsw-specific-input-major', '#ffffff', '#2a2a2a'],
      ['--dsw-specific-login-input', '#f4f7ff', '#2a2a2a'],
      ['--dsw-specific-menu', 'rgba(255, 255, 255, 0.86)', 'rgba(42, 42, 42, 0.90)'],
      ['--dsw-specific-selector', '#eef3ff', '#2c3345'],
      ['--dsw-specific-sidebar-fill', '#e3ebff', '#1f1f1f'],
      ['--dsw-specific-sidebar-nav-item-active-accent', '#4f7df3', '#6b9cff'],
      ['--dsw-specific-sidebar-nav-item-active', '#d0e1ff', '#2c3a5c'],
      ['--dsw-specific-sidebar-right-flash', '#4f7df3', '#6b9cff'],
      ['--dsw-specific-tip', '#eef3ff', '#2c3345'],
      ['--dsw-menu-surface-fill', 'rgba(255, 255, 255, 0.82)', 'rgba(42, 42, 42, 0.86)'],
      // macOS sidebar vibrancy: paint WorkBuddy's flat sky-blue instead of the stock translucent tint.
      // Calibrated on macOS: DSH composites the tint with vibrancy one step lighter than the raw
      // WorkBuddy pixel (#e3ebff), so the tint is #e2ebff to land on #e3ebff in the running UI.
      ['--dsw-specific-sidebar-tint', '#e2ebff', '#1f1f1f'],
      ['--dsw-specific-sidebar-wash-top', 'rgba(227, 235, 255, 0)', 'rgba(31, 31, 31, 0)'],
      ['--dsw-specific-sidebar-wash-top-clear', 'rgba(227, 235, 255, 0)', 'rgba(31, 31, 31, 0)'],
      ['--dsw-specific-sidebar-wash-bottom', 'rgba(227, 235, 255, 0)', 'rgba(31, 31, 31, 0)'],
      ['--dsw-specific-sidebar-wash-bottom-clear', 'rgba(227, 235, 255, 0)', 'rgba(31, 31, 31, 0)'],
      ['--dsw-specific-sidebar-glass-fill', 'rgba(255, 255, 255, 0.42)', 'rgba(255, 255, 255, 0.12)'],
      ['--dsw-specific-sidebar-glass-hover', 'rgba(255, 255, 255, 0.62)', 'rgba(255, 255, 255, 0.18)'],
      ['--dsw-specific-sidebar-glass-collapsed-fill', 'rgba(255, 255, 255, 0.42)', 'rgba(255, 255, 255, 0.12)'],
      ['--dsw-specific-sidebar-glass-collapsed-hover', 'rgba(255, 255, 255, 0.62)', 'rgba(255, 255, 255, 0.18)'],
    ];

    var TOKENS = {};
    for (var i = 0; i < ROWS.length; i++) {
      var row = ROWS[i];
      TOKENS[row[0]] = { light: row[1], dark: row[2] };
    }

    /**
     * DSH paints the selected session row with --dsw-alias-interactive-bg-hover
     * (a 7% tint), while WorkBuddy's active sidebar item is the stronger #d0e1ff.
     * One small scoped rule closes that gap without changing hover tints app-wide.
     */
    var SIDEBAR_CSS = [
      '[class*="_sidebarCol"] [role="treeitem"][aria-selected="true"],',
      '[class*="_sidebarCol"] [class*="_sessionRow"][class*="_selected"] {',
      '  background-color: var(--dsw-specific-sidebar-nav-item-active);',
      '}',
      /* WorkBuddy's "新建任务" row is flat on the sidebar until hovered/active. */
      'html[data-platform] body [class*="sidebarCol"] button[class*="_newSession"] {',
      '  background-color: transparent;',
      '  border-color: transparent;',
      '}',
      'html[data-platform] body [class*="sidebarCol"] button[class*="_newSession"]:hover {',
      '  background-color: var(--dsw-specific-sidebar-nav-item-active);',
      '}',
    ].join('\n');

    return {
      inject: ['theme'],
      apply: function apply(ctx) {
        ctx.effect(function () {
          return ctx.theme.overrideTokens('dsh-workbuddy-sky-theme', TOKENS);
        }, 'dsh-workbuddy-sky-theme: WorkBuddy light/dark token overrides');
        if (typeof document !== 'undefined') {
          ctx.effect(function () {
            var style = document.createElement('style');
            style.setAttribute('data-plugin', 'dsh-workbuddy-sky-theme');
            style.textContent = SIDEBAR_CSS;
            (document.head || document.documentElement).appendChild(style);
            return function () {
              if (style.parentNode) style.parentNode.removeChild(style);
            };
          }, 'dsh-workbuddy-sky-theme: WorkBuddy sidebar selection color');
        }
      },
      /** Exposed for tests and inspection only; DSH never reads it. */
      tokens: TOKENS,
      sidebarCss: SIDEBAR_CSS,
    };
  },
});
