/**
 * Zero-dependency checks for dsh-workbuddy-sky-theme.
 *
 * Loads the real browser bundle in a vm sandbox, runs its apply() against a
 * fake ctx.theme, then validates the captured override layer:
 *
 *   - client module id, inject contract and dispose path;
 *   - every value is a { light, dark } pair of non-empty strings;
 *   - every DSH alias token (135) and every specific token (14) is covered,
 *     and every name exists in the DSH 0.4.0-alpha.1 token sheet;
 *   - key WorkBuddy colors match the sampled window and source tokens;
 *   - core text/button contrast ratios pass in both palettes.
 *
 * Run: node test/theme.mjs
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const clientCode = readFileSync(join(root, 'client.js'), 'utf8')
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const dsh = JSON.parse(readFileSync(join(here, 'fixtures/dsh-default-tokens.json'), 'utf8'))

let failed = 0
function check(name, pass, detail = '') {
  if (!pass) failed++
  console.log(`${pass ? 'ok  ' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`)
}
function eq(name, actual, expected) {
  check(name, JSON.stringify(actual) === JSON.stringify(expected), `actual=${JSON.stringify(actual)}`)
}

/* ------------------------------------------------------------------ *
 * 0. DSH checks engines.dsh before importing any bundle or plugin code
 * ------------------------------------------------------------------ */
const DSH_UNDER_TEST = '0.4.0-alpha.1'
check('manifest engine range targets the DSH 0.4 line from 0.4.0-alpha.1',
  manifest.engines?.dsh === '^0.4.0-alpha.1', `engines.dsh=${manifest.engines?.dsh}`)
check('token fixture is labelled with the DSH release it was checked against',
  dsh.dshVersion === DSH_UNDER_TEST
  && dsh.source === `@deepseek-ai/dsh-client-ui-theme ${DSH_UNDER_TEST} src/styles/design-platform.css`)

/* ------------------------------------------------------------------ *
 * 1. Load the client bundle the way DSH's ModuleLoader does
 * ------------------------------------------------------------------ */
let loaded = null
const sandbox = {
  window: {
    __ModuleLoader__: {
      load(definition) { loaded = definition },
    },
  },
}
runInNewContext(clientCode, sandbox)
check('client bundle registers through window.__ModuleLoader__.load', loaded !== null)
eq('module id equals the package name', loaded && loaded.id, manifest.name)

const plugin = loaded.factory()
check('plugin exposes apply()', typeof plugin.apply === 'function')
check('plugin injects the theme service', Array.isArray(plugin.inject) && plugin.inject.includes('theme'))

/* ------------------------------------------------------------------ *
 * 2. Run apply() against a minimal fake theme runtime
 * ------------------------------------------------------------------ */
let overrideCall = null
let disposed = 0
let effectLabel = ''
const ctx = {
  effect(fn, label) {
    effectLabel = label
    const cleanup = fn()
    check('apply() registers its layer inside ctx.effect and returns a disposer', typeof cleanup === 'function')
    ctx._cleanup = cleanup
  },
  theme: {
    overrideTokens(source, tokens) {
      overrideCall = { source, tokens }
      return () => { disposed++ }
    },
  },
}
plugin.apply(ctx)
check('overrideTokens was called once', overrideCall !== null)
eq('override source is the package name', overrideCall.source, manifest.name)
check('effect label mentions the plugin', effectLabel.includes(manifest.name))

const tokens = overrideCall.tokens
const names = Object.keys(tokens)
check('158 tokens are registered (135 alias + 14 specific + 9 macOS sidebar)', names.length === 158, `count=${names.length}`)

for (const [name, value] of Object.entries(tokens)) {
  if (typeof value?.light !== 'string' || typeof value?.dark !== 'string' || !value.light.trim() || !value.dark.trim()) {
    check(`token ${name} has a non-empty { light, dark } pair`, false, JSON.stringify(value))
  }
}
check('all values are non-empty { light, dark } pairs', Object.values(tokens).every(v => typeof v?.light === 'string' && v.light.trim() && typeof v?.dark === 'string' && v.dark.trim()))

/* ------------------------------------------------------------------ *
 * 3. Coverage against the shipped DSH token sheets
 * ------------------------------------------------------------------ */
const known = new Set(dsh.tokenNames)
const unknown = names.filter(n => !known.has(n))
check('no token name is misspelled or invented', unknown.length === 0, unknown.join(', '))

const missingAlias = dsh.aliasTokens.filter(n => !(n in tokens))
check('every DSH alias token is overridden', missingAlias.length === 0, missingAlias.join(', '))

const specifics = ['--dsw-specific-bubble', '--dsw-specific-bubble-highlight', '--dsw-specific-file-upload-track',
  '--dsw-specific-guide-hero', '--dsw-specific-input-major', '--dsw-specific-login-input', '--dsw-specific-menu',
  '--dsw-specific-selector', '--dsw-specific-sidebar-fill', '--dsw-specific-sidebar-nav-item-active',
  '--dsw-specific-sidebar-nav-item-active-accent', '--dsw-specific-sidebar-right-flash', '--dsw-specific-tip',
  '--dsw-menu-surface-fill']
check('every WorkBuddy-relevant specific token is overridden', specifics.every(n => n in tokens))
check('macOS sidebar vibrancy tokens are overridden', ['--dsw-specific-sidebar-tint', '--dsw-specific-sidebar-glass-fill', '--dsw-specific-sidebar-wash-top'].every(n => n in tokens))

/* ------------------------------------------------------------------ *
 * 4. Key colors match the parsed WorkBuddy theme
 * ------------------------------------------------------------------ */
const expect = (name, light, dark) => {
  eq(`${name} light=${light}`, tokens[name]?.light, light)
  eq(`${name} dark=${dark}`, tokens[name]?.dark, dark)
}
expect('--dsw-specific-sidebar-fill', '#e3ebff', '#1f1f1f')
expect('--dsw-specific-sidebar-tint', '#e2ebff', '#1f1f1f')
expect('--dsw-specific-sidebar-nav-item-active', '#d0e1ff', '#2c3a5c')
expect('--dsw-alias-bg-base', '#f9fafe', '#1a1a1a')
expect('--dsw-alias-bg-layer-1', '#ffffff', '#242424')
expect('--dsw-alias-label-primary', '#0b1636', '#f5f7fb')
expect('--dsw-alias-label-secondary', '#4b5a7a', '#b3bdd2')
expect('--dsw-alias-brand-primary', '#3b6ae8', '#6b9cff')
expect('--dsw-alias-button-primary-fill', '#3b6ae8', '#6b9cff')
expect('--dsw-alias-button-primary-hover', '#2f5bd4', '#8ab4ff')
expect('--dsw-alias-button-info-fill', '#3b6ae8', '#466ee0')
expect('--dsw-alias-button-info-hover', '#2f5bd4', '#3f63d6')
expect('--dsw-alias-label-tertiary', '#566584', '#8a94a8')
expect('--dsw-alias-label-caption', '#5f6e8f', '#7e889b')
expect('--dsw-alias-label-primary-inverted', '#ffffff', '#0b1636')
expect('--dsw-alias-link', '#2563eb', '#6baaf8')
expect('--dsw-alias-state-error-primary', '#f64041', '#ff6b6b')
expect('--dsw-alias-state-success-primary', '#0cbf5b', '#2ee07e')
expect('--dsw-specific-bubble', '#e9eefb', '#2a3448')
expect('--dsw-alias-markdown-code-block', '#f4f6fb', '#242424')

/* ------------------------------------------------------------------ *
 * 5. Contrast checks for core surfaces in both palettes
 * ------------------------------------------------------------------ */
function parseColor(c) {
  const s = c.trim()
  if (s.startsWith('#')) {
    let h = s.slice(1)
    if (h.length === 3) h = [...h].map(ch => ch + ch).join('')
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
  }
  const m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/)
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])]
  throw new Error(`unsupported test color: ${c}`)
}
function luminance(c) {
  const [r, g, b] = parseColor(c).map(v => v / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const mode = (name, m) => tokens[name][m]
const contrastChecks = [
  // Base text ladder (both palettes use the actual overridden token values).
  ['light primary text on canvas', mode('--dsw-alias-label-primary', 'light'), mode('--dsw-alias-bg-base', 'light'), 10],
  ['light secondary text on canvas', mode('--dsw-alias-label-secondary', 'light'), mode('--dsw-alias-bg-base', 'light'), 4.5],
  ['light tertiary text on canvas', mode('--dsw-alias-label-tertiary', 'light'), mode('--dsw-alias-bg-base', 'light'), 4.5],
  ['light caption text on canvas', mode('--dsw-alias-label-caption', 'light'), mode('--dsw-alias-bg-base', 'light'), 4.5],
  ['light primary text on sidebar', mode('--dsw-alias-label-primary', 'light'), mode('--dsw-specific-sidebar-fill', 'light'), 10],
  ['light secondary text on sidebar', mode('--dsw-alias-label-secondary', 'light'), mode('--dsw-specific-sidebar-fill', 'light'), 4.5],
  ['light tertiary text on sidebar', mode('--dsw-alias-label-tertiary', 'light'), mode('--dsw-specific-sidebar-fill', 'light'), 4.5],
  ['light link on canvas', mode('--dsw-alias-link', 'light'), mode('--dsw-alias-bg-base', 'light'), 4.5],
  // Real component pairings from DSH 0.4.0-alpha.1 client CSS.
  ['light send button (label-on-color on button-info-fill)', mode('--dsw-alias-label-on-color', 'light'), mode('--dsw-alias-button-info-fill', 'light'), 4.5],
  ['light send button hover (label-on-color on button-info-hover)', mode('--dsw-alias-label-on-color', 'light'), mode('--dsw-alias-button-info-hover', 'light'), 4.5],
  ['light primary button (label-primary-foreground on button-primary-fill)', mode('--dsw-alias-label-primary-foreground', 'light'), mode('--dsw-alias-button-primary-fill', 'light'), 4.5],
  ['light primary button hover', mode('--dsw-alias-label-primary-foreground', 'light'), mode('--dsw-alias-button-primary-hover', 'light'), 4.5],
  ['light contrast button (label-primary-inverted on button-contrast-fill)', mode('--dsw-alias-label-primary-inverted', 'light'), mode('--dsw-alias-button-contrast-fill', 'light'), 4.5],
  ['light version badge (label-primary-inverted on label-primary)', mode('--dsw-alias-label-primary-inverted', 'light'), mode('--dsw-alias-label-primary', 'light'), 4.5],
  ['dark primary text on canvas', mode('--dsw-alias-label-primary', 'dark'), mode('--dsw-alias-bg-base', 'dark'), 10],
  ['dark secondary text on canvas', mode('--dsw-alias-label-secondary', 'dark'), mode('--dsw-alias-bg-base', 'dark'), 4.5],
  ['dark tertiary text on canvas', mode('--dsw-alias-label-tertiary', 'dark'), mode('--dsw-alias-bg-base', 'dark'), 4.5],
  ['dark caption text on canvas', mode('--dsw-alias-label-caption', 'dark'), mode('--dsw-alias-bg-base', 'dark'), 4.5],
  ['dark primary text on sidebar', mode('--dsw-alias-label-primary', 'dark'), mode('--dsw-specific-sidebar-fill', 'dark'), 10],
  ['dark link on canvas', mode('--dsw-alias-link', 'dark'), mode('--dsw-alias-bg-base', 'dark'), 4.5],
  ['dark send button (label-on-color on button-info-fill)', mode('--dsw-alias-label-on-color', 'dark'), mode('--dsw-alias-button-info-fill', 'dark'), 4.5],
  ['dark send button hover (label-on-color on button-info-hover)', mode('--dsw-alias-label-on-color', 'dark'), mode('--dsw-alias-button-info-hover', 'dark'), 4.5],
  ['dark primary button (label-primary-foreground on button-primary-fill)', mode('--dsw-alias-label-primary-foreground', 'dark'), mode('--dsw-alias-button-primary-fill', 'dark'), 4.5],
  ['dark primary button hover', mode('--dsw-alias-label-primary-foreground', 'dark'), mode('--dsw-alias-button-primary-hover', 'dark'), 4.5],
  ['dark contrast button (label-primary-inverted on button-contrast-fill)', mode('--dsw-alias-label-primary-inverted', 'dark'), mode('--dsw-alias-button-contrast-fill', 'dark'), 4.5],
  ['dark version badge (label-primary-inverted on label-primary)', mode('--dsw-alias-label-primary-inverted', 'dark'), mode('--dsw-alias-label-primary', 'dark'), 4.5],
]
for (const [label, fg, bg, min] of contrastChecks) {
  const ratio = contrast(fg, bg)
  check(`${label} >= ${min}:1`, ratio >= min, `${ratio.toFixed(2)}:1`)
}

/* ------------------------------------------------------------------ *
 * 6. Dispose restores the stock theme
 * ------------------------------------------------------------------ */
ctx._cleanup()
eq('dispose calls the returned retraction', disposed, 1)

/* ------------------------------------------------------------------ *
 * 6b. Sidebar selection CSS is injected once and removed with the plugin
 * ------------------------------------------------------------------ */
const styleCss = plugin.sidebarCss
check('sidebar CSS targets selected sidebar tree rows', typeof styleCss === 'string'
  && styleCss.includes('[class*="_sidebarCol"]')
  && styleCss.includes('[role="treeitem"][aria-selected="true"]')
  && styleCss.includes('[class*="_sessionRow"][class*="_selected"]'))
check('sidebar CSS uses the WorkBuddy active-item token, not a raw color', styleCss.includes('var(--dsw-specific-sidebar-nav-item-active)'))
check('sidebar CSS flattens the new-session button and reuses the active-item color on hover', styleCss.includes('button[class*="_newSession"]') && styleCss.includes('background-color: transparent') && styleCss.includes('button[class*="_newSession"]:hover'))
{
  let loadedB = null
  const headB = {
    children: [],
    appendChild(el) { el.parentNode = headB; headB.children.push(el); return el },
    removeChild(el) { const i = headB.children.indexOf(el); if (i >= 0) headB.children.splice(i, 1); el.parentNode = null; return el },
  }
  const docB = {
    head: headB,
    documentElement: headB,
    createElement(tag) {
      return {
        tag, attrs: {}, textContent: '', parentNode: null,
        setAttribute(k, v) { this.attrs[k] = v },
        remove() { const i = headB.children.indexOf(this); if (i >= 0) headB.children.splice(i, 1); this.parentNode = null },
      }
    },
  }
  runInNewContext(clientCode, {
    window: { __ModuleLoader__: { load(d) { loadedB = d } } },
    document: docB,
  })
  const pluginB = loadedB.factory()
  const cleanupsB = []
  pluginB.apply({
    effect(fn) { const c = fn(); check('sidebar effect returns a disposer', typeof c === 'function'); cleanupsB.push(c) },
    theme: { overrideTokens() { return () => {} } },
  })
  check('a style element is appended to document.head', headB.children.length === 1
    && headB.children[0].tag === 'style'
    && headB.children[0].attrs['data-plugin'] === manifest.name)
  check('style element carries the sidebar selection CSS', headB.children[0].textContent === styleCss)
  for (const c of cleanupsB) c()
  check('dispose removes the injected style element', headB.children.length === 0)
}

/* ------------------------------------------------------------------ *
 * 7. Display metadata and artwork follow DSH plugin-detail rules
 * ------------------------------------------------------------------ */
const readRoot = f => readFileSync(join(root, f), 'utf8')
const zh = JSON.parse(readRoot('locale/zh.json'))
const en = JSON.parse(readRoot('locale/en.json'))
for (const [lang, meta, detail] of [
  ['zh', zh.meta, 'docs/DETAIL.zh.md'],
  ['en', en.meta, 'docs/DETAIL.md'],
]) {
  check(`${lang} locale has title`, typeof meta.title === 'string' && meta.title.length > 0)
  check(`${lang} locale description explains usage/limits`, typeof meta.description === 'string' && meta.description.length > 40 && /158/.test(meta.description))
  eq(`${lang} locale detail path`, meta.detail, detail)
  const doc = readRoot(detail).trim().split('\n')
  check(`${lang} detail document is exactly one image line`, doc.length === 1 && /^!\[[^\]]+\]\([^)]+\)$/.test(doc[0]), doc.join(' | '))
  const img = doc[0].match(/\(([^)]+)\)/)[1]
  check(`${lang} detail image exists beside the document`, img === 'preview.svg')
}
const preview = readRoot('docs/preview.svg')
check('preview is 640×300', /width="640" height="300" viewBox="0 0 640 300"/.test(preview))
check('preview is text-free vector artwork', !/<(text|style|script|foreignObject|image)\b/.test(preview))
check('preview fits the feature-image budget', Buffer.byteLength(preview) < 1024 * 1024)
const icon = readRoot('icon.svg')
check('icon is a 36×36 transparent artwork without a tile/background rect', /width="36" height="36" viewBox="0 0 36 36"/.test(icon) && !/<rect\b/.test(icon) && !/<text\b/.test(icon))
check('manifest files list includes locale, docs, icon', ['docs', 'locale', 'icon.svg', 'client.js', 'cordis.patch.yml'].every(f => manifest.files.includes(f)))

console.log(`\n${failed === 0 ? 'PASS' : `FAILED: ${failed}`} — ${names.length} tokens checked in light and dark (${names.length * 2} values)`)
process.exit(failed === 0 ? 0 : 1)
