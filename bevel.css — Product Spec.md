# bevel.css — Product Spec

Oct 8, 2026, look revised Dec 19, 2026 · @Khushmeet Singh

## Summary

bevel.css is one plain stylesheet that gives every app hosted on hearth the same quiet, warm look, on Bootstrap 2.0's class names, built only on CSS that has worked in every major browser for at least 30 months.

It is for one person's own apps: server-rendered Go pages with little or no JavaScript. Since 0.7.0 the look follows the design language in [bevel.css spec: lean, warm, depth-means-interactive](https://claude.ai/artifact/3NdJZyxDVELxZQyUVdzhUC) and its canvas, [bevel — design language demo](https://claude.ai/artifact/6UMMV46Mn7GycJTPzznWm4): warm greys on a white page, one blue, the system's own font, 30px controls, and depth only on what you can press. The frame is still 2.0's: its class names, its layout and its components, so an app upgrades by swapping the file.

That design language proposes its own lean class set (`.bar`, `.field`, `.seg`, `.row` and so on) in a file under 12 KB with no layers. bevel keeps 0.6.0's classes, layers, components and dark mode instead, and applies the look to them; it is larger for that. Where the two differ, this document describes bevel as built.

## Goals, principles and non-goals

The library succeeds if every app looks like it came from the same hand, loads instantly, and still works untouched in ten years.

### Goals

1. **One look across all apps.** One warm, quiet visual language on Bootstrap 2.0's class names, applied consistently.
2. **Light.** At most 20 KB gzipped, zero web fonts, zero images, zero JavaScript.
3. **Durable.** One plain CSS file, no build step, only Baseline Widely available features.
4. **Grown on demand.** Small core first; components are added only when a real app needs them.

### Design principles

- **Depth means you can press it.** Buttons and pagination links are raised, fields and tracks sunk, and a press sinks a control 1px. Content (tables, alerts, labels, wells, the hero) is flat, drawn with hairlines. Shadows are warm and faint, and `--bv-lift` scales them.
- **One rhythm.** 14px text on a 20px line, with the grid paper ruled at the same 20px. Controls are 30px, 40px on a touch screen. Blocks keep 2.0's spacing in steps of 9px.
- **Color means something.** Blue is action and links. Green, amber and red are status. Everything else is a warm grey.
- **Light and dark.** Every color and shadow has a dark value, and the page follows the system's setting.
- **Small, quick motion.** A press takes 80ms and a change of state 150ms. Nothing moves the layout.
- **The app speaks, not the library.** Personal voice lives in each app's copy; the library stays neutral.

### Non-goals

- A Bootstrap clone. No jQuery plugins, no 12-column grid, no LESS or Sass.
- A framework for other people. No theming API beyond tokens, no backwards-compatibility promises to strangers.
- Legacy browsers. Nothing that isn't Baseline Widely available is supported or polyfilled.
- Utility-first styling. A handful of utilities at most; components carry the design.

## Scope

v0.1 ships ten areas: enough for a page, a nav, text, a form, a table and feedback. v0.2 adds input add-ons, pagination, wells with empty states, progress bars, stats, a screen-reader-only utility, spacing after rows and around headings, and a documented pattern for confirming before deleting, all found missing while building the money demo. v0.3 redraws every component on the same classes, with 14px type, a new palette and softer depth, and adds a dark mode, the grid paper behind each page's title, and `h2` as a section label. Candidates are added only under the promotion rule in *Distribution and versioning*.

| Area | Release | Includes |
| --- | --- | --- |
| Tokens and base typography | v0.1 | Color, type, spacing, radius, shadow and motion tokens; headings, paragraphs, links, `small`, `code`, `pre`, `hr` |
| Layout | v0.1 | `.container`, `.row` with `.cols-2`, `.cols-3`, `.cols-4`; `.page-header` |
| Navbar | v0.1 | Top bar, links, active state, vertical divider, brand on either side, `.nav-end` for links on the right, optional sticky bar |
| Buttons | v0.1 | Default, primary, danger; small and large; disabled; `.btn-group`, `.btn-toolbar` |
| Forms | v0.1 | Stacked only: label, text inputs, select, textarea, checkbox, radio, help text, error state, `.form-actions` |
| Tables | v0.1 | `.table` with bordered, striped and condensed modifiers; row hover |
| Alerts | v0.1 | Warning (default), error, success, info; `.alert-block` |
| Labels and badges | v0.1 | Default, success, warning, important, info, inverse |
| Hero unit | v0.1 | `.hero-unit`, an opt-in large callout to open a page; `.hero-unit-grid` for the grid paper on the page color |
| Utilities | v0.1 | `.muted`, `.text-right`, `.table-scroll`; `.visually-hidden` from v0.2 |
| Input add-ons | v0.2 | `.input-prepend`, `.input-append` and `.add-on`, for a unit or fixed part such as `$`, `MB` or `git@` |
| Pagination | v0.2 | `.pagination`, numbered page links for long lists |
| Wells and empty states | v0.2 | `.well`, an inset panel; `.well-empty`, the message in place of an empty list |
| Progress bars | v0.2 | `.progress` and `.bar`: plain, striped and animated striped; default, success, warning and danger |
| Stats | v0.2 | `.stats`, a big figure with a small label, for a home page's numbers |
| Confirm before deleting | v0.2 | A documented pattern, no CSS: a confirmation page in place of a dialog |
| Dark mode | v0.3 | A dark value for every color and shadow, following the system's setting |
| Forced color scheme | Unreleased | `data-theme="light"` or `"dark"` on `<html>` overrides the system's setting, for an app that must stay one way or offers a switch |
| Grid paper and section labels | v0.3 | `.grid-paper`, the 20px grid behind the top of the page that opens an app; `h2` as a small-capitals label with a dotted leader to its subtitle |
| Masthead and section bar | Candidate | `.subhead`, a masthead on the grid paper; sticky `.subnav` |
| Tabs and pills | Candidate | CSS only, for links between pages |
| Dropdowns and carets | Candidate | Built on `<details>`; a small `bevel.js` only if a case needs it |
| Modal | Candidate | Built on `<dialog>`; for confirming a delete, see *Patterns* |
| Breadcrumbs | Candidate | For deep pages |
| Code blocks with line numbers | Candidate | Docs-style gutter and syntax colors |
| Horizontal forms | Candidate | Label-left layout |
| More button colors | Candidate | Success, info, warning, inverse |
| Dismissible alerts | Candidate | Close button; needs JavaScript |
| Carousel, typeahead, scrollspy, affix, popovers, thumbnails, collapsing navbar, 12-column grid | Never | Marketing-site features, or replaced by plain CSS |

## Technical baseline

Only features that are Baseline Widely available (in every major browser for 30+ months) may be used; lint enforces this, and anything newer must sit inside `@supports` with a working fallback.

| Feature | Decision | Where it's used |
| --- | --- | --- |
| Custom properties | Use | All tokens and component variables |
| Cascade layers (`@layer`) | Use | Library order below; app CSS stays unlayered and always wins |
| Flexbox, grid, `gap` | Use | All layout |
| Media queries with range syntax; `prefers-reduced-motion`; `hover` | Use | Breakpoints; turning motion off; hover styles only where a pointer hovers |
| `:focus-visible`, `:is()`, `:where()` | Use | Focus rings; zero-specificity base styles |
| Logical properties (`padding-inline`, `margin-block`) | Use | All spacing |
| `rem`, `min()`, `clamp()` | Use | Type sizes and widths |
| `color-mix()` | Use | Derived tints only, never a base token: link underlines, a button's darker bottom edge |
| `accent-color` | Use | Checkbox and radio tint |
| `<dialog>`, `<details>` | Use | Modal and dropdowns without JavaScript (v0.2) |
| `text-underline-offset` | Use | Link underlines |
| `text-wrap: pretty`, `balance` | No | `pretty` renders differently from run to run in Firefox, which breaks the visual gate; `balance` splits a title from its subtitle |
| `prefers-color-scheme`, `color-scheme` | Use | Dark mode, and native controls that follow it |
| `:has()` | Use | The sticky navbar's scroll padding; an `h2`'s leader |
| Native nesting | Later | Widely available since mid-2026 |
| Popover API, `light-dark()` | Later | Become Widely available late 2026 |
| Container queries | Later | Available, but media queries cover v0.1 |
| Anchor positioning, `@scope`, `@property`, relative color syntax, view transitions | No | Not yet Widely available |

### Layer order

```css
@layer bevel.reset, bevel.base, bevel.layout, bevel.components, bevel.utilities;
```

1. `bevel.reset`: `box-sizing: border-box` everywhere; margins removed from headings, paragraphs and lists; images and video capped at their container's width.
2. `bevel.base`: element styles (body, headings, links, `code`, `pre`, `hr`, form controls), all inside `:where()` so their specificity is zero.
3. `bevel.layout`: `.container`, `.row`, `.grid-paper`, `.page-header`.
4. `bevel.components`: navbar, buttons, form classes and add-ons, tables, alerts, labels, badges, hero unit, pagination, progress bars, stats, wells.
5. `bevel.utilities`: `.muted`, `.text-right`, `.table-scroll`, `.visually-hidden`; the rule that trims the last margin in each `.row` column, and the reduced-motion override, both here because they must beat component styles.

An app's own CSS is written outside any layer, so it overrides the library without `!important` or specificity tricks.

### Conventions

- **One file.** `bevel.css`, UTF-8, unminified, with a comment heading each section. No preprocessor, no build step, no JavaScript in v0.1.
- **Class names follow Bootstrap 2.x** (`.btn`, `.btn-primary`, `.btn-small`, `.table-striped`, `.alert-error`, `.label-important`, `.control-group`, `.help-block`, `.form-actions`), so the 2.x docs double as documentation.
- **States accept the class or the ARIA form.** `.active` or `[aria-current="page"]`; `.disabled`, `:disabled` or `[aria-disabled="true"]`; `.control-group.error` or `[aria-invalid="true"]`.
- **Every custom property starts with `--bv-`.** Global tokens are `--bv-<group>-<name>` (`--bv-color-link`). Component variables are `--bv-<component>-<property>` (`--bv-btn-bg`), declared on the component's root; variants only reassign variables.
- **Specificity stays flat.** No IDs, no `!important`, at most one class plus one state (0,2,0).
- **Units.** `rem` for type, line heights and spacing, with the root left at the browser default of 16px; `px` for borders, radii and shadows. Line heights are rem lengths (20px = 1.25rem), except the body's, a ratio so larger text keeps proportional leading.
- **Breakpoints.** Mobile-first at 768px, 980px and 1200px, written as `@media (width >= 768px)`.

## Color

Warm greys on a white page, one blue for everything you can press or follow, and red for what can't be undone; green, amber and red also carry status. The greys are warm, never cool, and so are the shadows. Every color has a light value and a dark one. The dark values apply under `prefers-color-scheme: dark`, and `color-scheme: light dark` turns native parts such as select arrows and scrollbars dark with them. Each text pair is measured where it renders, in both schemes, and reaches 4.5:1.

### Neutrals

| Token | Light | Dark | Used for | Contrast, light / dark |
| --- | --- | --- | --- | --- |
| `--bv-color-text` | #26221D | #ECE6DC | Body text, headings, field text, inline code | 15.8:1 / 14.1:1 on the page |
| `--bv-color-text-soft` | #4D473F | #CFC7BA | The lead and hero text | 9.2:1 / 10.4:1 on the page |
| `--bv-color-muted` | #726B61 | #A39B8E | Help text, subtitles, `.muted`, placeholders, `h2` labels, column heads, stat labels, add-ons | 5.3:1 / 6.4:1 on the page; 4.8:1 / 5.8:1 on `--bv-color-surface-alt` |
| `--bv-color-surface` | #FFFFFF | #1C1916 | Page, disabled pagination links, grid hero unit |  |
| `--bv-color-surface-alt` | #F7F3ED | #25211D | Hero unit, wells, form actions bar, add-ons, `pre`, disabled fields |  |
| `--bv-color-stripe` | #FAF8F4 | #211E1A | Odd rows of a striped table |  |
| `--bv-color-field` | #FFFFFF | #171411 | Text field background |  |
| `--bv-color-field-border` | #D6CFC3 | #4C463E | Field and add-on edges, the empty well's dashed edge, the navbar divider | 1.5:1 / 2.0:1 on the page; see *Exceptions* |
| `--bv-color-track` | #F3EFE8 | #2E2924 | Progress track |  |
| `--bv-color-border` | #ECE7DE | #36312B | Hairlines: page header rule, `hr`, rule under a table's head, bordered tables, alerts' fallback, wells, hero edge, `pre`, form actions top edge |  |
| `--bv-color-border-soft` | #F3EFE8 | #2C2823 | Rules between table rows |  |
| `--bv-color-border-strong` | #C2BAAC | #6A6257 | A field's top edge, the `h2` leader, skip link border |  |
| `--bv-color-grid` | rgba(80, 55, 20, 0.05) | rgba(236, 230, 220, 0.035) | `.grid-paper` and `.hero-unit-grid`; `transparent` turns both off |  |

### Action and focus

| Token | Light | Dark | Used for | Contrast, light / dark |
| --- | --- | --- | --- | --- |
| `--bv-color-link` | #1A5AE0 | #79A8F7 | Links, checkbox and radio tint | 5.9:1 / 7.3:1 on the page; 5.3:1 / 6.4:1 or more on every warm surface and alert tint |
| `--bv-color-link-hover` | #1448BD | #A3C3FA | Hovered links | 7.8:1 / 9.8:1 |
| `--bv-color-primary-top` | #4379E5 | #4477E4 | Top of a primary button's face |  |
| `--bv-color-primary` | #1A5AE0 | #2360DA | Bottom of a primary button's face; its pressed fill; the current page in pagination | 5.9:1 / 5.6:1 for white text |
| `--bv-color-primary-hover` | #1752D2 | #1F58CB | Bottom of a hovered primary button's face | 6.6:1 / 6.3:1 |
| `--bv-color-primary-active` | #1448BD | #1A4BAF | A primary button's edge; the current page's edge in pagination |  |
| `--bv-color-danger-top` | #D35444 | #CF5245 | Top of a danger button's face |  |
| `--bv-color-danger` | #B5301E | #B93A2B | Bottom of a danger button's face; its pressed fill | 6.2:1 / 5.7:1 for white text |
| `--bv-color-danger-hover` | #A62B1B | #AA3427 | Bottom of a hovered danger button's face | 7.0:1 / 6.5:1 |
| `--bv-color-danger-active` | #93241A | #8F2B20 | A danger button's edge |  |
| `--bv-color-on-accent` | #FFFFFF | #FFFFFF | Text on primary and danger buttons and the current page in pagination |  |
| `--bv-color-button-top` | #FFFFFF | #36312B | Top of a default button's face, and of pagination links |  |
| `--bv-color-button` | #F7F4EE | #2B2723 | Bottom of a default button's face | 14.4:1 / 11.9:1 for text |
| `--bv-color-button-hover` | #EFEAE1 | #322D28 | Bottom of a hovered default button's face | 13.2:1 / 11.0:1 |
| `--bv-color-button-active` | #EDE8DF | #211E1A | Pressed default button, flat | 12.9:1 / 13.4:1 |
| `--bv-color-button-border` | #D6CFC3 | #48423A | Default button border; its bottom edge is mixed 10% toward black |  |
| `--bv-color-focus` | #1A5AE0 | #79A8F7 | Focus outline | 5.9:1 / 7.3:1 on the page; 5.3:1 / 6.7:1 on `--bv-color-surface-alt` |

White text on a colored button is measured from the tops of the letters, about a third of the way down the face, to the bottom: the face darkens toward the bottom, and every pair stays at 4.5:1 or more, about 4.6:1 at the letter tops. The design reference's #4A85F5 top is darkened to #4379E5 for this.

### Navbar

| Token | Light | Dark | Used for | Contrast, light / dark |
| --- | --- | --- | --- | --- |
| `--bv-color-navbar-top` | #F7F3EC | #27231F | Top of the bar's gradient |  |
| `--bv-color-navbar` | #EFEAE1 | #1F1C19 | Bottom of the gradient; flat fallback |  |
| `--bv-color-navbar-current` | #E2DBCF | #161411 | The current link's sunken tab |  |
| `--bv-color-navbar-link` | #6E675D | #A39B8E | Links | 4.8:1 / 5.9:1 at the bar's midpoint; 4.7:1 light at its bottom |
| `--bv-color-navbar-link-active` | #26221D | #ECE6DC | Hovered and current links | 11.5:1 / 14.8:1 on the tab |
| `--bv-color-navbar-focus` | #1A5AE0 | #79A8F7 | Focus ring inside the bar | 5.1:1 / 7.1:1 against the bar |
| `--bv-color-brand` | #26221D | #ECE6DC | Brand | 13.7:1 / 13.2:1 |

**Kept for later: the sand bar.** A stronger light bar, two steps darker than the page, was the runner-up when the bar's tone was chosen. To try it, set these in light mode, the colors on `:root` and `--bv-shadow-navbar` on `.navbar-inner`, since shadow tokens are worked out on each element; dark mode is unchanged.

| Token | Sand value | Contrast |
| --- | --- | --- |
| `--bv-color-navbar-top` | #EFE9DF |  |
| `--bv-color-navbar` | #E4DDD0 |  |
| `--bv-color-navbar-current` | #D6CDBF |  |
| `--bv-color-navbar-link` | #665F55 | 4.7:1 at the bar's bottom |
| `--bv-shadow-navbar` | inset 0 1px 0 rgba(255,255,255,.6), 0 1px 0 #D2C9BA, 0 1px 4px rgba(80,55,20,.14 × lift) |  |
| Divider (`.divider-vertical` background) | #C9C0B1 |  |

The current link's text, #26221D, is 10.0:1 on the sand tab.

### Labels and badges

| Variant | Light background / text | Dark background / text | Text contrast, light / dark |
| --- | --- | --- | --- |
| Default (`.label`, `.badge`) | #F3EFE8 / #4D473F | #2E2A25 / #C9C1B4 | 8.0:1 / 8.0:1 |
| Success | #E6F4E8 / #22663A | #1C2E21 / #86D49A | 6.1:1 / 8.1:1 |
| Warning | #FCF0D6 / #7A5208 | #33291A / #E8C177 | 6.1:1 / 8.4:1 |
| Important | #FDE6E2 / #A12A1C | #37221E / #F4A59C | 6.1:1 / 7.6:1 |
| Info | #F2F7FF / #1A5AE0 | #1B2740 / #8EBCF7 | 5.4:1 / 7.6:1 |
| Inverse | #26221D / #FFFFFF | #ECE6DC / #1C1916 | 15.8:1 / 14.1:1 |

A chip is a tint and its text, flat, with no edge. Tokens follow `--bv-label-<variant>-bg` and `-text`.

### Alerts

| Variant | Light background / border / text | Dark background / border / text | Text contrast, light / dark |
| --- | --- | --- | --- |
| Warning (default `.alert`) | #FDF6E6 / #F3DFB0 / #7A5208 | #2B2418 / #534526 / #E8C177 | 6.4:1 / 9.0:1 |
| Error (`.alert-error`) | #FEF1EE / #F5CFC7 / #A12A1C | #2E1E1B / #58332E / #F4A59C | 6.6:1 / 8.1:1 |
| Success (`.alert-success`) | #EEF7EF / #CBE5D0 / #22663A | #1A271E / #2C4A33 / #86D49A | 6.3:1 / 8.8:1 |
| Info (`.alert-info`) | #F2F7FF / #CFE0FA / #1448BD | #19243A / #2C4672 / #8EBCF7 | 7.3:1 / 7.9:1 |

Paler tints than the labels, flat, edged with a hairline. Tokens follow `--bv-alert-<variant>-bg`, `-border` and `-text`.

### Progress bars

| Variant | Light | Dark | Against the track, light / dark |
| --- | --- | --- | --- |
| Default (`.progress`) | #1A5AE0 | #79A8F7 | 5.1:1 / 6.0:1 |
| Success (`.progress-success`) | #2E7D46 | #4FA864 | 4.4:1 / 4.9:1 |
| Warning (`.progress-warning`) | #B07210 | #D9A23F | 3.5:1 / 6.3:1 |
| Danger (`.progress-danger`) | #C2392A | #E0645A | 4.7:1 / 4.2:1 |

Every bar keeps 3:1 against its track (WCAG 1.4.11). Tokens follow `--bv-progress-<variant>`.

### Form errors and code

| Token | Light | Dark | Used for | Contrast, light / dark |
| --- | --- | --- | --- | --- |
| `--bv-color-error` | #A12A1C | #F4A59C | Error label, legend, help text and field text | 7.3:1 / 9.4:1 on the field |
| `--bv-color-error-border` | #C2392A | #E0645A | Field border and focus ring in error | 5.4:1 / 5.4:1 on the field |
| `--bv-color-code-bg` | #F3EFE8 | #2A2622 | Inline `code` background | 13.8:1 / 12.1:1 for text |

## Typography

Text is the system's own interface font at 14px on a 20px line, so nothing is downloaded and a page reads like the platform it runs on.

### Families

| Token | Stack | Renders as |
| --- | --- | --- |
| `--bv-font-sans` | system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | San Francisco on Apple systems, Segoe UI on Windows, Roboto on Android, the desktop's UI font on Linux |
| `--bv-font-mono` | ui-monospace, "SF Mono", Menlo, "Cascadia Mono", Consolas, "Liberation Mono", monospace | For `code` and `pre` only |

`--bv-font-size` is 14px (0.875rem) and `--bv-line-height` 20px (1.25rem).

### Scale

The design language's sizes are 11, 12, 13, 14, 15, 20 and 28px. bevel keeps the 20px line from 0.6.0 so layouts don't move.

| Role | Selector | Size | Line height | Weight and spacing | Color |
| --- | --- | --- | --- | --- | --- |
| Body | `body` | 14px (0.875rem) | 20px, as the ratio 1.4286 | 400 | `--bv-color-text` |
| Lead | `.lead` | 15px (0.9375rem) | 24px (1.5rem) | 400 | `--bv-color-text-soft` |
| Page header title | `.page-header h1` | 28px (1.75rem) | 40px (2.5rem) | 600, -0.02em | `--bv-color-text` |
| Heading 1 | `h1` | 28px (1.75rem) | 36px (2.25rem) | 600, -0.02em | `--bv-color-text` |
| Heading 2, a section label | `h2` | 11px (0.6875rem) | 20px (1.25rem) | 700, uppercase, 0.1em | `--bv-color-muted` |
| Heading 3 | `h3` | 15px (0.9375rem) | 24px (1.5rem) | 600 | `--bv-color-text` |
| Heading 4 | `h4` | 14px (0.875rem) | 20px (1.25rem) | 600 | `--bv-color-text` |
| Heading 5 | `h5` | 13px (0.8125rem) | 20px (1.25rem) | 600 | `--bv-color-text` |
| Heading 6 | `h6` | 11px (0.6875rem) | 20px (1.25rem) | 600, uppercase, 0.1em | `--bv-color-muted` |
| Heading subtitle | `h1 small` | 15px (0.9375rem) | 1, so the heading keeps its line height | 400, no tracking | `--bv-color-muted` |
| Leader subtitle | `h2 small` | 12px (0.75rem) | 1 | 400, not uppercase, no tracking | `--bv-color-muted` |
| Heading subtitle | `h3 small` | 13px (0.8125rem) | 1 | 400 | `--bv-color-muted` |
| Field label, legend | `label`, `legend` | 14px (0.875rem) | 20px (1.25rem) | 500 | `--bv-color-text` |
| Button | `.btn` | 13px (0.8125rem); 12px small, 14px large | 18px; 20px large | 600 | per variant |
| Navbar link | `.nav > a` | 13px (0.8125rem) | 18px | 400 | `--bv-color-navbar-link` |
| Column head | `.table thead th` | 11px (0.6875rem) | 20px (1.25rem) | 700, uppercase, 0.08em | `--bv-color-muted` |
| Label, badge | `.label`, `.badge` | 11px (0.6875rem) | 16px | 600 | per variant |
| Stat label | `.stats dt` | 11px (0.6875rem) | 20px (1.25rem) | 700, uppercase, 0.1em | `--bv-color-muted` |
| Stat figure | `.stats dd` | 28px (1.75rem) | 36px (2.25rem) | 600, -0.02em, tabular figures | `--bv-color-text` |
| Inline code | `code` | 13px (0.8125rem) | 1, so a line with code stays 20px | 400 | `--bv-color-text` |
| Code block | `pre` | 13px (0.8125rem) | 20px (1.25rem) | 400 | `--bv-color-text` |
| Hero title | `.hero-unit h1` | 36px (2.25rem); 28px below 768px | 48px (3rem); 36px below 768px | 600, -0.02em | `--bv-color-text` |
| Hero text | `.hero-unit p` | 15px (0.9375rem) | 24px (1.5rem) | 400 | `--bv-color-text-soft` |

### Text elements

- **Paragraphs:** margin 0 0 9px; at most 56ch wide, about 70 characters a line at any size. `.text-right` lifts the cap.
- **Links:** `--bv-color-link` with a faint underline at 35% of the link color, so a link never relies on color alone, set 0.2em below the text so it clears descenders; on hover, `--bv-color-link-hover` and a full-strength underline. Navbar links, the brand and link buttons have no underline.
- **Body:** line height 1.4286, a ratio that gives 20px at 14px; `overflow-wrap: break-word`.
- **Grid paper (`.grid-paper`):** opt in, on `<body>`, for the page that opens an app. A 320px band under the 40px navbar, ruled with 1px `--bv-color-grid` lines every 20px both ways and every fifth vertical one darker, fading into the page over its last 120px.
- **Images and video:** at most 100% of their container's width.
- **Headings:** margin 0 0 9px, plus an 18px top margin when the heading isn't the first child of its parent, 36px for an `h2`.
- **Section labels:** an `h2` that holds only text and a `<small>` is a flex row with a 12px gap: a 1px dotted `--bv-color-border-strong` leader runs from the label to the `<small>` at the end of the line.
- **`strong`, `b`:** weight 600. **`small`** outside headings keeps the surrounding size.
- **`code`:** padding 2px 5px, radius 5px, `--bv-color-text` on `--bv-color-code-bg`, no border.
- **`pre`:** block, padding 12px 16px, margin 0 0 9px, `--bv-color-surface-alt` with a 1px `--bv-color-border` hairline, radius 7px, `white-space: pre-wrap`.
- **`hr`:** margin 18px 0, a single 1px `--bv-color-border` hairline.

## Spacing, radius, depth and motion

Depth means you can press it. Controls are raised or sunk; content is flat, drawn with hairlines. Component padding is fixed in each component; the spacing tokens are for layout and shared gaps.

### Spacing

| Token | Value | Used for |
| --- | --- | --- |
| `--bv-space-1` | 4px (0.25rem) | Tight gaps inside components |
| `--bv-space-2` | 5px (0.3125rem) | Label to field; between buttons in a form actions bar |
| `--bv-space-3` | 9px (0.5625rem) | Paragraph, heading and code block margins |
| `--bv-space-4` | 14px (0.875rem) | Alert inline padding; block alert vertical padding |
| `--bv-space-5` | 18px (1.125rem) | Margins under tables, alerts, rows, field groups and form actions; space above a heading |
| `--bv-space-6` | 20px (1.25rem) | Gutter: container padding, column gap; hero unit padding below 768px |
| `--bv-space-7` | 36px (2.25rem) | Space above an `h2`; empty well padding |
| `--bv-space-8` | 60px (3.75rem) | Space above each page section; hero unit padding |

### Radius and borders

| Token | Value | Used for |
| --- | --- | --- |
| `--bv-radius-sm` | 5px | Labels, inline code |
| `--bv-radius` | 7px | Buttons, fields, add-ons, button groups, alerts, bordered tables, `pre`, the ends of a pagination strip, form actions bar, skip link |
| `--bv-radius-lg` | 9px | Large buttons, hero unit, wells |
| `--bv-radius-pill` | 999px | Badges, progress tracks |

Every border is 1px, and solid except the dashed edge of an empty well. The navbar and its links have no radius.

### Shadows

Raised controls have a white line along their top inside edge and a 1px shadow under them; sunk ones a shade along their top inside edge. Light-mode shadows are a warm brown, `--bv-shadow-rgb` (80, 55, 20), and `--bv-lift` (default 1) scales every resting shadow: 0 is flat, 2 heavier. Dark values are black and deeper. The shadow tokens are declared on every element (`:where(*)`), not once on `:root`, so `--bv-lift` and `--bv-shadow-rgb` set on any element reach the shadows inside it; the cost is that an app replaces a shadow token on the control's class or on `*`, not on `:root`.

| Token | Light value | Used on |
| --- | --- | --- |
| `--bv-shadow-button` | inset 0 1px 0 #FFF, 0 1px 1px rgba(80,55,20,.08 × lift) | Default buttons and pagination links at rest |
| `--bv-shadow-button-accent` | inset 0 1px 0 rgba(255,255,255,.22), 0 1px 1px rgba(80,55,20,.14 × lift) | Primary and danger buttons at rest |
| `--bv-shadow-pressed` | inset 0 1px 2px rgba(80,55,20,.14) | Pressed and latched default buttons and pagination links |
| `--bv-shadow-pressed-accent` | inset 0 1px 3px rgba(80,55,20,.25) | Pressed primary and danger buttons; the current page in pagination |
| `--bv-shadow-field` | inset 0 1px 2px rgba(80,55,20,.07 × lift) | Text fields, selects, textareas |
| `--bv-shadow-track` | inset 0 1px 2px rgba(80,55,20,.07 × lift) | Progress track |
| `--bv-shadow-navbar` | inset 0 1px 0 rgba(255,255,255,.6), 0 1px 0 #DDD5C8, 0 1px 4px rgba(80,55,20,.14 × lift) | A highlight along the navbar's top, the hairline under it and a faint shadow on the page, so the bar sits very slightly raised; shadows so the bar stays 40px. Dark: 0 1px 0 #34302A, 0 1px 4px rgba(0,0,0,.45 × lift) |
| `--bv-shadow-navbar-current` | inset 0 2px 3px rgba(80,55,20,.1) | The current navbar link's sunken tab: a light shade inside its top edge; dark: inset 0 2px 4px rgba(0,0,0,.3) |

- A button's face is a gradient from its `-top` color to transparent over its fill, which draws the same as a gradient to the fill, under its own shadow. Hover changes the fill, easing over 150ms (a gradient can't ease); pressing drops the gradient for the flat `-active` fill, swaps in the pressed shadow and moves the button down 1px.
- Wells, alerts, labels, badges, tables and the hero unit have no shadow.

### Motion

| Token | Value | Used for |
| --- | --- | --- |
| `--bv-duration-fast` | 80ms | A press of a button or page link: its transform, shadow and fill; a toggle latching |
| `--bv-duration` | 150ms | Link and navbar link color; field border; the hover fill of buttons and page links |
| `--bv-ease` | ease | All transitions |

- Only `color`, `background-color`, `border-color`, `box-shadow` and the 1px press `transform` of a button or page link may animate. Nothing that changes layout.
- Under `prefers-reduced-motion: reduce`, every transition and animation runs in 0.01ms.
- The animated striped progress bar is the only looping animation, as before.

## Layout

Pages use a centered container whose content width steps through 2.0's responsive widths, with equal-width columns on CSS grid instead of the 12-column span system.

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="navbar">…</header>
  <main class="container" id="main">
    <section class="section">
      <div class="page-header"><h1>Apps <small>Five apps on hearth-01</small></h1></div>
      <div class="row cols-3">…</div>
    </section>
  </main>
</body>
```

### Container

| Viewport width | Content width | Inline padding |
| --- | --- | --- |
| Below 768px | Fluid | 20px each side |
| 768px to 979px | 724px | 20px each side |
| 980px to 1199px | 940px | 20px each side |
| 1200px and up | 1170px | 20px each side |

`.container` is `margin-inline: auto` with `max-width` equal to content width plus 40px, so content never touches the screen edge.

### Rows and columns

- `.row` is a grid with an 18px row gap and a 20px column gap, and an 18px bottom margin, like a table or an alert.
- Each column, and the last block in it, drops its bottom margin (a rule in `bevel.utilities`, so it beats component margins), so the space after a row is always the row's own 18px, whether its columns end in a paragraph, a table or a form, or are themselves a well.
- With no modifier, columns are `repeat(auto-fit, minmax(min(100%, 220px), 1fr))`: as many equal columns as fit, each at least 220px.
- `.cols-2`, `.cols-3` and `.cols-4` fix the count at 768px and up, and stack to one column below 768px.
- At the 940px container these produce 460px, 300px and 220px columns, the same widths as 2.0's `span6`, `span4` and `span3`.
- No spans, offsets or nesting rules in v0.1.

### Page header and sections

- `.page-header`: padding-bottom 17px, margin 18px 0, 1px bottom border `--bv-color-border`.
- Its `h1` is 36px on a 40px line; a `small` after a space is the subtitle at 18px, weight 400, `--bv-color-muted`.
- `.section`: padding-top 60px. The first section on a page sits 18px below the navbar instead.

## Components

Each v0.1 component is specified by its markup, its exact measurements and every state; anything not listed here is not part of the component.

### Navbar

A light warm bar across the top: 40px tall, a step darker than the page, very slightly raised, with a highlight along its top and a hairline under it; links on the left, the brand on the right. Put the brand before the links to move it to the left, and add `.nav-end` to push a group of links to the right. Add `.navbar-sticky` to keep it at the top while the page scrolls.

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="navbar">
  <div class="navbar-inner">
    <div class="container">
      <nav class="nav" aria-label="Main">
        <a href="/apps" aria-current="page">Apps</a>
        <a href="/logs">Logs</a>
        <span class="divider-vertical"></span>
        <a href="/settings">Settings</a>
      </nav>
      <a class="brand" href="/">hearth</a>
    </div>
  </div>
</header>
```

| Part | Spec |
| --- | --- |
| Bar (`.navbar-inner`) | Min-height 40px; `linear-gradient(--bv-color-navbar-top, --bv-color-navbar)` over `--bv-color-navbar`; `--bv-shadow-navbar`, a highlight along its top, a 1px hairline under it and a faint 4px shadow on the page, drawn as shadows so the bar stays 40px; no radius; full viewport width |
| Row (`.navbar .container`) | Flex, wraps, items stretch to full bar height |
| Link (`.nav > a`) | 13px on an 18px line; padding 11px 10px, so it fills the 40px bar from top to bottom, as in 0.6.0; no radius; `--bv-color-navbar-link`; no underline; never wraps |
| Link, hover | `--bv-color-navbar-link-active` over 150ms; background unchanged; only on pointers that hover |
| Link, current (`.active` or `aria-current="page"`) | Sinks into the bar, as in 0.6.0: a tab the bar's full height, filled with `--bv-color-navbar-current` under `--bv-shadow-navbar-current`, a light shade inside its top edge; text in `--bv-color-navbar-link-active`. The tab's shape and the stronger text mark it, so it doesn't rely on color |
| Button (`.nav > button`) | Looks like a link, for an action in the bar such as a light and dark switch: the link's type, padding and colors, no border or fill, `cursor: pointer`. Its content is centered in the bar with a 5px gap, so an icon on its own sits in the middle; name an icon-only button with a `.visually-hidden` span. A `hidden` button stays hidden |
| Link and brand, focus | 2px `--bv-color-navbar-focus` outline with `outline-offset: -2px`, so it stays inside the bar and shows on it |
| Divider (`.divider-vertical`) | 1px wide, margin 12px 9px; `--bv-color-field-border`, a hairline; hidden below 768px |
| Brand (`.brand`) | 13px bold on a 20px line, uppercase, 0.14em letter-spacing; `--bv-color-brand`; no underline; padding 10px 20px. Source order picks the side: first in the row, on the left with a -20px start margin; after a `.nav`, pushed right with `margin-inline-start: auto` and a -20px end margin. Either way the text sits on the content edge, as in 2.0, with room inside the box for the focus ring. After a `.nav-end`, it sits flush against those links, and still ends the last row if it wraps |
| End links (`.nav-end`) | Optional, on a `.nav`. `flex-grow: 1` with `justify-content: flex-end`: the group takes the free space and sets its links at the far end, pushing it and everything after it to the right |
| Below 768px | Links wrap onto more rows; no hamburger; the brand ends the last row, or starts the first when it comes before the links |
| Skip link (`.skip-link`) | First element in the page, pointing at `<main id="main">`. Off-screen until it takes keyboard focus, then a box over the top-left of the bar (z-index 1031, above the sticky bar): `--bv-color-link` on `--bv-color-surface`, 1px `--bv-color-border-strong` border, padding 4px 10px, radius 7px |
| Sticky (`.navbar-sticky`) | From 768px: `position: sticky` at the top, z-index 1030 (2.0's fixed-navbar layer), with the same shadow as the static bar. The page gets a 58px `scroll-padding-top` (bar plus 18px), so anchor jumps and keyboard focus land below the bar (WCAG 2.4.11). Below 768px the bar scrolls away with the page, as in 2.0 |

## Accessibility

bevel targets WCAG 2.2 AA in light and dark, with the documented exceptions below.

- **Text contrast:** at least 4.5:1, or 3:1 for text 24px and up or 18.66px bold, in both schemes. Every text color in *Color* lists its measured ratio.
- **Focus:** every interactive element shows a visible indicator through `:focus-visible`: a 2px `--bv-color-focus` outline, 1px out, at 3:1 or more against everything it crosses; inside the navbar, `--bv-color-navbar-focus`, inset. A text field shows the same ring whenever it has focus, by mouse or keyboard, in `--bv-color-error-border` when it's in error. `outline: none` is never used without a replacement.
- **Bypass:** a `.skip-link` first in the page lets keyboard users jump past the navbar.
- **Keyboard:** bevel uses only native elements and no JavaScript, so keyboard behavior is the browser's own.
- **Target size:** the smallest control is 30px tall (buttons, fields), above WCAG 2.2's 24×24px minimum, and 40px on a touch screen (`pointer: coarse`). Stacked checkboxes and radios sit 26px apart. Navbar links fill the 40px bar.
- **Zoom and reflow:** type is in `rem`, so browser font settings apply. Pages reflow with no horizontal scrolling at 320px width and at 200% zoom, except inside `.table-scroll`.
- **Motion:** `prefers-reduced-motion` is honored as described under *Motion*.
- **State hooks:** `aria-current`, `aria-pressed`, `aria-disabled` and `aria-invalid` style components directly, so the accessible markup is also the styled markup. Error help is tied to its field with `aria-describedby`.
- **Color is never the only signal:** labels carry words, badges carry numbers, errors carry text, links carry an underline, a pressed button and the current page in a pagination strip sink in, and the current navbar link is a sunken tab in the stronger link color.
- **Hidden text:** `.visually-hidden` gives a field a real `<label>`, or an icon-only button its words, without showing them. Prefer it to `aria-label`, so the name is translated with the page.

### Exceptions

| Item | Issue | Mitigation |
| --- | --- | --- |
| Field text size | Fields use 14px text, and iOS Safari zooms the page when a field under 16px takes focus | Zoom is reversible and doesn't block input; accepted to keep fields the size of the text around them |
| Field edges | `--bv-color-field-border` is 1.5:1 on the page in light and 2.0:1 in dark, under WCAG 1.4.11's 3:1 for a component's boundary. The design language chose a quiet edge | Every field has a visible label above it, a darker #C2BAAC top edge and a sunk shadow, and a 5.9:1 focus ring; accepted for the look |
| Progress track | The track is 1.1:1 on the page in light and 1.2:1 in dark, so the full length of a bar is hard to see | The bar keeps 3:1 against the track; the value is always in words beside it or in its table row, and in `aria-valuenow` or `aria-valuetext` |

## Testing and quality gates

A release ships only when every automated gate passes; `make test` runs them all.

| Gate | Tool | Fails when |
| --- | --- | --- |
| Baseline | Stylelint with [stylelint-plugin-use-baseline](https://npmjs.com/package/stylelint-plugin-use-baseline), `available: "widely"` | A feature isn't Widely available and isn't inside `@supports` |
| House rules | Stylelint core rules | `!important`; an ID selector; specificity above 0,2,0; a custom property without the `--bv-` prefix; a rule outside `@layer` |
| Size | Go test | `bevel.css` exceeds 20 KB gzipped |
| Tokens | Go test | A `var(--bv-…)` is used but never defined, or a token is defined but never used |
| Coverage | Go test | A class in `bevel.css` is missing from the reference page, or the page uses a class the CSS doesn't define (allow-list for JavaScript hooks) |
| Visual | Playwright screenshot comparison | Any screenshot differs from its approved baseline by more than 0.1% of pixels |
| Accessibility | axe-core in Playwright | Any WCAG 2.2 AA violation on the reference page, other than the documented exception |

- **Reference page:** `site/reference.html` shows every class, variant and state, including long text, empty cells and wrapped toolbars. It is the fixture for the visual, accessibility and coverage gates, and the library's documentation.
- **Visual matrix:** Chromium, Firefox and WebKit at 375px and 1280px widths; the full page plus hover, focus, pressed and disabled states; animations frozen.
- **Baselines change only on purpose:** after reviewing the diff, update with `--update-snapshots` in the same commit as the CSS change.
- **Manual check before each release:** tab through the reference page, and look at it in Safari on macOS and iOS.

## Distribution and versioning

Each app carries its own copy of the CSS as a versioned file it serves itself; there is no package, import path or shared URL.

- **Repository:** `bevel.css`, the site's pages in `site/` (`reference.html` among them), `CHANGELOG.md`, the Stylelint config, the Playwright tests and the Go tests.
- **Release file:** each release is published as `bevel-<version>.css`, identical to `bevel.css` apart from a first-line header such as `/*! bevel.css 0.1.0 */`.
- **In an app:** copy the release file into the app's static folder and link it before the app's own stylesheet, for example `<link rel="stylesheet" href="/static/bevel-0.1.0.css">`. The folder is the app's choice, so any stack works.
- **Caching:** because the version is in the filename, apps can cache it forever (`Cache-Control: public, max-age=31536000, immutable`); a new version is a new filename.
- **Upgrading an app:** copy the new file in, update the link, delete the old file, and check the app. Each app upgrades on its own schedule and can stay on any version.
- **Unminified:** the shipped file is the readable source; gzip handles size.
- **End state:** once the component set settles, bevel reaches 1.0 and is expected to change rarely; apps simply keep the copy they have.

### Versions

| Change | Bump | Example |
| --- | --- | --- |
| Bug fix with no intended visual change | Patch | A focus ring clipped in Firefox |
| New component, variant, modifier or token | Minor | Adding `.progress` |
| Visual change to an existing component | Minor, with new baselines and a changelog entry | Darkening the danger fill |
| Renamed or removed class or token | Major | Renaming `.btn-small` |

Before 1.0, breaking changes ship in minor versions and are flagged in the changelog.

### Promoting a component

A component is styled locally inside an app first. When a second app needs it, it is promoted:

1. Add its section to this spec, with exact measurements and every state.
2. Add it, with every state, to `site/reference.html`.
3. Build it in the `bevel.components` layer, using `--bv-` variables only.
4. Pass every gate and approve the new baselines.
5. Add a changelog entry and bump the minor version.

## Open questions

- [x] **Brand:** decided: bold, in tracked capitals, in the text color on the light bar. 0.2.0 used 2.0's weight 200; 0.3.0 to 0.6.0 set it white on a graphite bar.
- [x] **Look:** decided in 0.7.0: the warm, depth-means-interactive design language, on 0.6.0's classes, layers, layout and dark mode, so apps upgrade by swapping the file.
- [x] **Base size:** decided: 14px on a 20px line. 0.2.0 kept 2.0's 13px on 18px, which reads small on today's screens.
- [x] **Field borders:** decided: #D6CFC3 with a #C2BAAC top edge, under an exception (see *Accessibility*). 0.3.0 to 0.6.0 used #8C949E, 3:1 on white.
- [ ] **Size budget:** is 20 KB gzipped the right ceiling?
- [x] **Naming:** decided: no import path or shared URL; each app ships its own copy as `bevel-<version>.css`.
- [x] **Dark mode:** decided: it follows the system setting, unless `<html>` has `data-theme="light"` or `"dark"`. The demo and the site needed a switch, so the override was added. The dark tokens appear twice, under the media query and under `data-theme="dark"`, and a Go test keeps the two copies the same.

## Sources

- [Bootstrap 2.0.0 documentation](https://bootstrapdocs.com/v2.0.0/docs/)
- [Bootstrap 2.0.0 Components](https://bootstrapdocs.com/v2.0.0/docs/components.html)
- [stylelint-plugin-use-baseline](https://npmjs.com/package/stylelint-plugin-use-baseline)

### Buttons

`.btn` works on `<button>`, `<a>` and `<input type="submit">`; three variants and two size modifiers.

| Property | `.btn` | `.btn-small` | `.btn-large` |
| --- | --- | --- | --- |
| Font size / line height | 13px / 18px | 12px / 18px | 14px / 20px |
| Weight | 600 | 600 | 600 |
| Padding | 5px 12px | 5px 10px | 9px 16px |
| Height, borders included | 30px; 40px on touch | 30px; 40px on touch | 40px |
| Radius | 7px | 7px | 9px |

| Variant | Face: top / bottom / hovered bottom / pressed | Text | Border | Shadow, rest / pressed |
| --- | --- | --- | --- | --- |
| Default (`.btn`) | `--bv-color-button-top`, `--bv-color-button`, `-hover`, `-active` | `--bv-color-text` | `--bv-color-button-border` | `--bv-shadow-button` / `--bv-shadow-pressed` |
| Primary (`.btn-primary`) | `--bv-color-primary-top`, `--bv-color-primary`, `-hover`; pressed `--bv-color-primary` | `--bv-color-on-accent` | `--bv-color-primary-active` | `--bv-shadow-button-accent` / `--bv-shadow-pressed-accent` |
| Danger (`.btn-danger`) | `--bv-color-danger-top`, `--bv-color-danger`, `-hover`; pressed `--bv-color-danger` | `--bv-color-on-accent` | `--bv-color-danger-active` | `--bv-shadow-button-accent` / `--bv-shadow-pressed-accent` |

Component variables: `--bv-btn-color`, `-top`, `-bg`, `-bg-hover`, `-bg-active`, `-border`, `-shadow`, `-shadow-pressed`, `-padding`, `-font-size`, `-line-height`, `-radius`.

- **Rest:** a face from the `-top` color down to the fill, a white line along its top inside edge, a 1px warm shadow under it, and a bottom border mixed 10% toward black (`color-mix()`). `display: inline-flex`, content centered, 6px between an icon and text; links lose their underline.
- **Hover** (pointers that hover only, so it never sticks after a tap): the bottom of the face darkens to the hover color over 150ms. Text is unchanged.
- **Pressed** (`:active`, `.active` or `aria-pressed="true"`): the face goes flat in the pressed fill and the pressed shadow sinks it into the page. While held (`:active`), it also moves down 1px over 80ms. The weight doesn't change, so a latched toggle doesn't push its neighbours.
- **Focus** (`:focus-visible`): 2px solid `--bv-color-focus` outline, 1px offset.
- **Disabled** (`:disabled`, `.disabled` or `aria-disabled="true"`): opacity .5, shadow removed, `cursor: not-allowed`, no hover or press change.

### Button groups and toolbars

```html
<div class="btn-toolbar">
  <div class="btn-group" role="group" aria-label="Filter apps">
    <button class="btn" aria-pressed="true">All</button>
    <button class="btn">Running</button>
    <button class="btn">Stopped</button>
  </div>
  <button class="btn btn-primary">Deploy an app</button>
</div>
```

- `.btn-group`: inline-flex; each button after the first overlaps the previous by 1px (`margin-inline-start: -1px`).
- Inner corners are square; the first button keeps its left corners and the last keeps its right corners at the button's radius.
- A hovered or focused button in a group gets `z-index: 1`, so its whole border shows over its neighbor.
- `.btn-toolbar`: flex, wraps, 10px gap between groups and loose buttons.

### Forms

Forms are stacked: label above field. Fields are styled as plain elements at zero specificity, so a bare `<input>` already looks right; classes add grouping, help and error states.

```html
<div class="control-group error">
  <label for="port">Port</label>
  <input id="port" class="input-small" type="text" value="8081"
         aria-invalid="true" aria-describedby="port-help">
  <p class="help-block" id="port-help">Taken by chess-trainer. Try 8086.</p>
</div>
<div class="form-actions">
  <button class="btn btn-primary">Deploy</button>
  <button class="btn">Cancel</button>
</div>
```

| Part | Spec |
| --- | --- |
| Label | Block; 14px / 20px; weight 500; `--bv-color-text`; margin-bottom 5px |
| Text fields: `input` (text, email, password, search, number, url, tel, date, datetime-local, month, week, time), `select` | Height 30px; padding 4px 8px; 14px / 20px; `--bv-color-text` on `--bv-color-field`; 1px `--bv-color-field-border` border with a `--bv-color-border-strong` top edge; radius 7px; `--bv-shadow-field`, so it sits into the page; width 100% up to 280px; 40px tall on a touch screen |
| `textarea` | Same box; min-height 90px; `resize: vertical` where supported |
| `select` | Same box with padding 3px 8px; native arrow kept. With `multiple` or `size`, height grows to show its rows |
| Width modifiers | `.input-block` removes the 280px cap; `.input-small` caps at 90px |
| Placeholder | `--bv-color-muted` at full opacity |
| Focus | The standard 2px `--bv-color-focus` ring, 1px out, whenever the field has focus, by mouse or keyboard |
| Disabled and read-only | Background `--bv-color-surface-alt`; border `--bv-color-border`; `cursor: not-allowed` when disabled |
| Checkbox and radio (`label.checkbox`, `label.radio`) | Flex, 6px gap, control aligned to the first text line, regular weight; `accent-color` = `--bv-color-link` where supported; 6px between stacked options, so they sit 26px apart |
| Field group (`.control-group`) | Label, field and help; margin-bottom 18px |
| Control group (`fieldset`, `legend`) | `fieldset` has no border, padding or margin; `legend` is styled as a label. Use it for radios and related checkboxes; it can also take `.control-group` |
| Help (`.help-block`) | Block; margin-top 5px; 14px / 20px; `--bv-color-muted` |
| Add-ons (`.input-prepend`, `.input-append`, `.add-on`) | See *Input add-ons* below |
| Error (`.control-group.error`, or a field with `aria-invalid="true"`) | Label, legend and help `--bv-color-error`; field text `--bv-color-error` and border `--bv-color-error-border`; on focus, the ring turns `--bv-color-error-border` |
| Actions bar (`.form-actions`) | Padding 17px 20px 18px; margin 18px 0; `--bv-color-surface-alt`; 1px `--bv-color-border` top border; radius 7px; flat; buttons in a row with a 5px gap, wrapping |

### Input add-ons

A unit or fixed part of the value beside a field, such as `$`, `MB` or `git@`.

```html
<label for="budget">Monthly budget</label>
<div class="input-prepend">
  <span class="add-on" id="budget-unit">$</span>
  <input id="budget" class="input-small" type="text" aria-describedby="budget-unit">
</div>
```

| Part | Spec |
| --- | --- |
| Group (`.input-prepend`, `.input-append`) | Flex. The add-on's place in the markup picks its side, so the two classes do the same thing and 2.x markup works as written; a field with an add-on on each side uses both, or either. The field keeps its width and its modifier (`.input-small`, `.input-block`), and shrinks with `min-width: 0` when the add-ons leave too little room, so a group never widens the page |
| Add-on (`.add-on`) | 14px / 20px; padding 4px 5px; at least 30px wide, 40px on a touch screen, so it's at least square beside the field; `--bv-color-muted` on `--bv-color-surface-alt`; 1px `--bv-color-field-border` border with the field's `--bv-color-border-strong` top, so the top line doesn't change shade at the join; radius 7px; never wraps or shrinks |
| Join | The add-on drops its border on the side that touches the field, so one 1px line divides them; the joined corners are square |
| Focus | The field's usual ring, lifted with `z-index: 1` so an add-on after it doesn't cover it |
| Error (`.control-group.error`) | Add-on text `--bv-alert-error-text` on `--bv-alert-error-bg`, border `--bv-color-error-border`, following the error alert. With `aria-invalid` alone, only the field turns red, as with the label |
| Disabled | The add-on is unchanged; the field shows its own disabled state |
| Accessibility | The add-on isn't part of the field's accessible name. Give it an `id` and list it in the field's `aria-describedby` |

### Tables

One table style with three modifiers; wide tables scroll inside their own box on small screens.

```html
<div class="table-scroll" role="region" aria-label="Apps on hearth-01" tabindex="0">
  <table class="table table-bordered table-striped">
    <thead><tr><th>App</th><th>Status</th><th class="text-right">Port</th></tr></thead>
    <tbody>
      <tr><td>chess-trainer</td><td><span class="label label-success">Running</span></td><td class="text-right">8081</td></tr>
    </tbody>
  </table>
</div>
```

| Part | Spec |
| --- | --- |
| Table (`.table`) | Width 100%; margin-bottom 18px; `border-collapse: separate`; `border-spacing: 0`; no outer frame |
| Cells (`th`, `td`) | Padding 8px; 14px / 20px; left-aligned; `vertical-align: middle`; 1px `--bv-color-border-soft` top border; `font-variant-numeric: tabular-nums`, so figures line up down a column |
| Header cells | Weight 600. In the head, column labels as small capitals: 11px, weight 700, uppercase, 0.08em letter-spacing, `--bv-color-muted`, `vertical-align: bottom`, with a 1px `--bv-color-border` rule under them. Neither the first row nor the first row under the head has a top border |
| Right-aligned cells (`.text-right`) | Never wrap, so a figure or an action stays on one line: a minus sign wrapped away from its amount reads as a different number |
| `.table-striped` | Odd body rows `--bv-color-stripe`, a faint warm band. Rows are content, so they have no hover |
| `.table-bordered` | 1px `--bv-color-border` outer border and a 1px start border on every cell after the first column; outer corners 4px, and the corner cells rounded to match, 7px |
| `.table-condensed` | Cell padding 4px 5px |
| `.table-scroll` | Wrapper with `overflow-x: auto`; the table keeps its natural width and scrolls inside it. Give it `role="region"`, an `aria-label` and `tabindex="0"`, so keyboard users can focus it and scroll; WebKit doesn't make a scroll box focusable on its own |

Cells are vertically centered rather than 2.0's top alignment, so small buttons in an actions column line up with the text.

### Pagination

Numbered links to the pages of a long list, joined into one strip.

```html
<nav class="pagination" aria-label="Pages">
  <ul>
    <li><span><span aria-hidden="true">&lsaquo;</span> Previous</span></li>
    <li><a href="?page=1" aria-current="page">1</a></li>
    <li><a href="?page=2">2</a></li>
    <li><a href="?page=2">Next <span aria-hidden="true">&rsaquo;</span></a></li>
  </ul>
</nav>
```

| Part | Spec |
| --- | --- |
| Strip (`.pagination`) | Margin-bottom 18px and none on top, like a table; 2.0 had 18px both. The list is flex, wraps on a narrow screen with a 4px row gap, and has no bullets or padding |
| Item (`li > a`, `li > span`) | 14px text on a 34px line; padding 0 14px; 36px tall; raised like a default button: a face from `--bv-color-button-top` to `--bv-color-button`, a 1px `--bv-color-button-border` border and `--bv-shadow-button`; no underline; tabular figures; never wraps. Each item overlaps the one before by 1px, so neighbours share one border. The first item keeps its start corners and the last its end corners at 7px |
| Link | `--bv-color-link`, and `--bv-color-link-hover` on hover |
| Hover | The bottom of the face darkens to `--bv-color-button-hover` over 150ms; only on pointers that hover. Pressed, it goes flat in `--bv-color-button-active` with `--bv-shadow-pressed` and moves down 1px over 80ms, as a button does; the current page and pages you can't go to don't move |
| Focus | Standard focus outline, lifted with `z-index: 1` so neighbours don't cover it |
| Current (`aria-current="page"`, or `.active` on the `li`) | Weight 600 `--bv-color-on-accent` on flat `--bv-color-primary`, a `--bv-color-primary-active` border, `--bv-shadow-pressed-accent`, default cursor: filled and sunk like a pressed primary button, so it reads without color |
| Disabled (a `span`, a link with `aria-disabled="true"`, or `.disabled` on the `li`) | `--bv-color-muted` on flat `--bv-color-surface` with no shadow, default cursor, no hover. Use a `span` for Previous on the first page, Next on the last, and an ellipsis between page numbers |
| Arrows | Wrap `&lsaquo;` and `&rsaquo;` in `aria-hidden="true"`, so a screen reader reads only the word |

### Alerts

Four tinted boxes for feedback; the default is warning, as in 2.0.

```html
<div class="alert alert-error alert-block" role="alert">
  <h4 class="alert-heading">eink-sync stopped responding</h4>
  <p>It exited with status 1 three days ago.</p>
</div>
<div class="alert alert-info" role="status"><strong>Heads up!</strong> notebook is deploying.</div>
```

| Part | Spec |
| --- | --- |
| Box (`.alert`) | Padding 10px 35px 10px 14px; margin-bottom 18px; 1px hairline border; radius 7px; 14px / 20px; flat; warning colors by default |
| Variants | `.alert-error`, `.alert-success`, `.alert-info`; colors in *Color → Alerts* |
| `.alert-block` | 14px top and bottom padding; paragraphs inside have no margin, 9px between consecutive ones |
| `.alert-heading` | Usually an `h4`; inherits the alert's text color; margin-bottom 4px |
| Lead word | Optional `<strong>` before the message |
| Roles | `role="alert"` for errors that need attention now; `role="status"` for everything else |
| Close button | Not yet. The 35px end padding stays so adding it later won't reflow text |

### Labels and badges

Labels are short status words; badges are counts.

```html
<span class="label label-success">Running</span>
<span class="badge badge-important">2</span>
```

| Part | Spec |
| --- | --- |
| Label (`.label`) | Inline-block; padding 1px 6px; 11px on a 16px line, 18px tall; weight 600; radius 5px; `vertical-align: middle`; never wraps; the variant's text on its tint, flat, with no edge |
| Badge (`.badge`) | As a label, with padding 1px 8px, fully round ends and tabular figures |
| Variants | `-success`, `-warning`, `-important`, `-info` and `-inverse`, applied as `.label-success`, `.badge-success` and so on; colors in *Color → Labels and badges* |
| Meaning | The word or number always carries the meaning; color only reinforces it |

### Progress bars

How far along some work is, or how full something is.

```html
<p id="disk">Disk: 118 of 192 GB used</p>
<div class="progress" role="meter" aria-labelledby="disk"
     aria-valuenow="118" aria-valuemin="0" aria-valuemax="192">
  <div class="bar" style="width: 61%"></div>
</div>
```

| Part | Spec |
| --- | --- |
| Track (`.progress`) | 8px tall; at least 90px wide, so a column of bars keeps its size; margin-bottom 18px, none in a table cell; `--bv-color-track`; `--bv-shadow-track`, so it sits into the page; fully round ends; clips the bar |
| Bar (`.bar`) | Full height; its width, set inline by the page, is the value, and it's empty without one; the variant's color, flat, a little lighter at its start. No text inside, and no width transition: 2.0 eased the width over 0.6s, which moves layout, and a server-rendered bar never changes |
| Variants | `.progress-success`, `.progress-warning`, `.progress-danger` on the track; colors in *Color → Progress bars* |
| Striped (`.progress-striped`) | Diagonal white stripes at 25%, 16px apart, over the fill |
| Animated (`.progress.active`) | The stripes move; see *Motion* |
| Over the maximum | Set the width to 100%, `aria-valuenow` to the maximum, and the real value in `aria-valuetext` |
| Accessibility | `role="progressbar"` for work under way, such as a backup or import; `role="meter"` for a level, such as disk space or a budget. Either needs `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and a name from `aria-labelledby` or `aria-label`. Say the value in words too: the track is faint (see *Accessibility → Exceptions*) |

### Stats

A big figure with a small label above it, for the few numbers a home page opens with: a balance, uptime, disk used.

```html
<dl class="row cols-4 stats">
  <div><dt>Apps running</dt><dd>4 <small>of 5</small></dd></div>
  <div><dt>Disk used</dt><dd>118 <small>of 192 GB</small></dd></div>
</dl>
```

| Part | Spec |
| --- | --- |
| List (`.stats`) | On a `<dl>`; margin-bottom 18px. Add `.row` and a column count to set the pairs side by side, each `dt` and `dd` in a `<div>` |
| Label (`dt`) | 11px bold on a 20px line, uppercase, 0.1em letter-spacing; `--bv-color-muted`, as a section label |
| Figure (`dd`) | 28px, h1's size, on a 36px line; weight 600; -0.02em letter-spacing; tabular figures; `--bv-color-text` |
| Unit (`dd small`) | 15px at weight 400, `--bv-color-muted`: "118 of 192 GB", "6 hours ago" |
| In wells | Give each pair's `<div>` the `.well` class. A column in a `.row` drops its bottom margin, so the wells keep the row's spacing |

### Hero unit

2.0's large callout, for the one message that opens a page such as an app's home. It is opt-in: nothing changes until a page uses the class.

```html
<div class="hero-unit">
  <h1>Welcome to hearth</h1>
  <p>Five apps on hearth-01.</p>
  <p><a class="btn btn-primary btn-large" href="/deploy">Deploy an app</a></p>
</div>
```

| Part | Spec |
| --- | --- |
| Box (`.hero-unit`) | Padding 60px; margin-bottom 30px; `--bv-color-surface-alt`; radius 9px; flat, with a 1px `--bv-color-border` hairline drawn as an inset shadow so the box keeps its size. Its last child drops its bottom margin, as in a well, so the space under the last line matches the space over the first |
| Heading (`.hero-unit h1`) | 36px on a 48px line; weight 600; h1's -0.02em letter-spacing; no top margin and 9px below, so its descenders clear the text under it |
| Text (`.hero-unit p`) | 15px on a 24px line at the regular weight, in `--bv-color-text-soft`; the usual 9px paragraph margin |
| Actions | A button in its own paragraph; 2.0 used `.btn-primary.btn-large` |
| Grid (`.hero-unit-grid`) | Optional. `--bv-color-surface` ruled with 1px `--bv-color-grid` lines every 20px both ways, every fifth vertical line darker where two layers meet, as in the band behind the top of the page; the hero's 1px hairline. On a `.grid-paper` page it drops its fill, grid and edge and sits on the page's grid paper, as the 2.0 docs' masthead did, since two grids that don't line up would show a seam. 2.0's hero had no grid |
| Below 768px | Padding 20px; heading 28px on a 36px line, the page header title's size, so it fits a 320px screen without horizontal scrolling. 2.0 had no small-screen hero |

### Wells and empty states

A flat panel, and the message that takes an empty list's place.

```html
<div class="well well-empty">
  <p><strong>No apps on hearth-01 yet.</strong> Each app deploys with a git push.</p>
  <p><a class="btn btn-primary" href="/deploy">Deploy an app</a></p>
</div>
```

| Part | Spec |
| --- | --- |
| Well (`.well`) | Padding 19px, 20px with the border; margin-bottom 18px, not 2.0's 20px; `--bv-color-surface-alt`; 1px `--bv-color-border` hairline; radius 9px; flat, with no shadow. Its last child drops its bottom margin, so the padding alone sets the space inside. 2.0 had no such rule, and a paragraph's margin showed below the text |
| Empty state (`.well-empty`) | On a `.well`. Padding 35px top and bottom, 36px with the border; no fill, and a 1px dashed `--bv-color-field-border` edge, a space waiting to be filled; text centered in `--bv-color-muted`; paragraphs centered as blocks too, so their 56ch cap doesn't push them to one side |
| Content | Say what would be here and how to add the first one, in a sentence or two; a lead-in in `<strong>`; a button or link for the next step in its own paragraph. Use it in place of the list, not inside an empty table |

### Patterns

#### Confirm before deleting

A button can't ask "are you sure?" without JavaScript: a `<dialog>` needs a script to open. These apps confirm on a page of their own instead, built from existing parts; no CSS is involved.

```html
<!-- GET /settings -->
<a class="btn" href="/settings/erase">Erase all data&hellip;</a>

<!-- GET /settings/erase -->
<div class="page-header"><h1>Erase all data?</h1></div>
<p class="lead">This deletes everything in money, and money can't bring it back.</p>
<dl class="row cols-4 stats">…</dl>
<form action="/settings/erase" method="post">
  <div class="form-actions">
    <button class="btn btn-danger" type="submit">Erase all data</button>
    <a class="btn" href="/settings">Keep my data</a>
  </div>
</form>
```

- **The way in** is a plain `.btn` link, not a red button: red is for the action that can't be undone, and this one only opens a page. Its label ends in an ellipsis, because another step follows.
- **The confirmation page** has its own URL and title. It says what will go, in numbers where it can (a `.stats` list does this well), and what, if anything, can bring it back.
- **The one red button** posts the form. Nothing is deleted by a GET, so a crawler, a prefetch or the back button can't delete anything.
- **The way back** says what it does ("Keep my data"), not "Cancel", and returns to the page that started it.
- **For something no backup covers,** the form can also ask for the thing's name, checked by the server, before it deletes.

### Utilities

- `.muted`: text in `--bv-color-muted`.
- `.text-right`: `text-align: end`, for numeric columns and right-aligned actions. On a paragraph it also lifts the line-length cap; in a table cell it keeps the cell on one line.
- `.table-scroll`: see *Tables*.
- `.visually-hidden`: kept for screen readers, never shown: a field's label when the page already makes it clear, the words for an icon-only button, or a unit in a label. Absolutely positioned, 1px square, clipped with `clip-path: inset(50%)`, no wrapping. Use a real element with it rather than `aria-label`, so the text is translated with the page.
