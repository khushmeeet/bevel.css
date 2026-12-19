# bevel.css spec: lean, warm, depth-means-interactive

Dec 18, 2026 · @Khushmeet Singh

This file mirrors the spec Doc [bevel.css spec: lean, warm, depth-means-interactive](https://claude.ai/artifact/3NdJZyxDVELxZQyUVdzhUC). It replaces the October product spec, which described the Bootstrap 2.0 look of 0.1 to 0.6.

## Summary

bevel.css moves to a lean, warm-neutral look in which only interactive elements have depth. Content sits flat on a white page; controls are bevelled like Bootstrap 2; one blue marks the main action. Every value below is final and comes from the approved demo, so agents implement it as written rather than reinterpreting it.

What changes from the current bevel.css:

- **Density:** controls drop from 44px to 30px tall, text from 15–17px to 13–14px, and section padding roughly halves.
- **Palette:** cool grays become warm grays, and black shadows become warm-brown shadows. The page stays pure white.
- **Action colour:** one saturated blue, `#1A5AE0`, replaces the previous blue.
- **Navbar:** a light, raised bar replaces the dark one.
- **Small rewards:** pressed buttons move down 1px, switches settle with an overshoot, checkboxes pop when ticked, and progress bars ease forward.

Out of scope: dark mode, web fonts, icon sets, grid frameworks and any component not listed under Components. Build components only as an app needs them.

## Design rules

Every styling decision follows these four rules. When a case is not covered by this spec, apply the rules rather than inventing a new look.

1. **Depth means interactive.** Gradients, bevels, inset highlights and shadows go only on things the user can click, type into, toggle or drag. Raised means press it: buttons, the selected tab or segment, the navbar, switch knobs. Sunken means fill it: text fields, switch tracks, unticked checkboxes, wells and progress tracks.
2. **Content lies flat.** Text, list rows, table rows, cards and panels that are only read have no gradient, no shadow and no hover lift. They are separated by 1px hairlines on a white page.
3. **Colour is a signal.** Warm grays carry the interface. The blue is reserved for the main action, links, checked or on states, focus rings and progress. Other hues appear only as status tints (paid, on track, close, over) and as small category dots. Never use colour for decoration, backgrounds or headings.
4. **Lean, with small rewards.** Keep controls at 30px and rows tight. Delight comes from how controls respond to touch, never from motion that plays on its own.

## Design tokens

Define every token once on `:root` in bevel.css. Components reference only these variables, never raw hex values, so that an app can retheme by overriding `--accent` and `--lift`.

```css
:root {
  /* Surfaces */
  --page: #ffffff;          /* page background, flat panels */
  --well: #f7f3ed;          /* sunken wells, hover fill on flat nav items */
  --well-2: #f3efe8;        /* segmented track, progress track, neutral pill */
  --bar-top: #ffffff;       /* navbar gradient top */
  --bar-bottom: #faf8f4;    /* navbar gradient bottom */

  /* Lines */
  --rule: #ece7de;          /* section and panel hairlines */
  --rule-soft: #f3efe8;     /* row dividers inside lists and tables */
  --rule-bar: #e6e0d6;      /* navbar bottom border, segmented border */
  --edge: #d6cfc3;          /* control borders */
  --edge-strong: #c2baac;   /* bottom edge of raised controls, top edge of sunken ones */

  /* Text */
  --text: #26221d;          /* body and headings */
  --text-2: #4d473f;        /* lead paragraphs */
  --muted: #726b61;         /* meta, labels, secondary text; 5.3:1 on white */
  --faint: #9c958a;         /* completed or disabled text only, never body copy */

  /* Action */
  --accent: #1a5ae0;        /* primary button, links, on states, focus, progress */
  --accent-top: #4a85f5;    /* top stop of primary gradient */
  --accent-edge: #1448bd;   /* primary border, link hover */
  --accent-tint: #f2f7ff;   /* info banner background */
  --accent-tint-edge: #cfe0fa;

  /* Status: background / text pairs */
  --ok-bg: #e6f4e8;   --ok: #22663a;
  --warn-bg: #fcf0d6; --warn: #7a5208;
  --bad-bg: #fde6e2;  --bad: #a12a1c;
  --neutral-bg: #f3efe8; --neutral: #4d473f;

  /* Category dots */
  --dot-coral: #f0896a; --dot-sky: #5f9ff0; --dot-sun: #e9b83a; --dot-lilac: #a983d8; --dot-gray: #cfc8bc;

  /* Depth: shadow alpha is multiplied by --lift (0 = flat, 1 = default, 2 = heavy) */
  --lift: 1;
  --shadow-rgb: 80, 55, 20;
  --raise: inset 0 1px 0 #fff, 0 1px 1px rgba(var(--shadow-rgb), calc(.08 * var(--lift)));
  --raise-accent: inset 0 1px 0 rgba(255,255,255,.22), 0 1px 1px rgba(var(--shadow-rgb), calc(.14 * var(--lift)));
  --sink: inset 0 1px 2px rgba(var(--shadow-rgb), calc(.07 * var(--lift)));
  --press: inset 0 1px 2px rgba(var(--shadow-rgb), .14);
  --press-accent: inset 0 1px 3px rgba(var(--shadow-rgb), .25);

  /* Type: system faces only */
  --font: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --mono: ui-monospace, "SF Mono", Menlo, monospace;
  --fs-label: 11px;   /* section labels, uppercase, 700, letter-spacing .1em */
  --fs-meta: 12px;    /* meta lines, pills */
  --fs-small: 13px;   /* buttons, secondary text, nav links */
  --fs-body: 14px;    /* default */
  --fs-lead: 15px;
  --fs-title: 20px;   /* page title in apps */
  --fs-display: 28px; /* hero numbers and marketing headlines only */
  --lh: 1.45;

  /* Sizing */
  --control-h: 30px;  /* buttons, fields */
  --icon-btn: 28px;
  --seg-h: 24px;
  --nav-item-h: 28px;
  --row-h: 36px;      /* minimum list row */
  --bar-h: 40px;      /* navbar */

  /* Spacing: 2, 4, 6, 8, 10, 12, 16, 20, 28, 32 only */
  --s1: 2px; --s2: 4px; --s3: 6px; --s4: 8px; --s5: 10px;
  --s6: 12px; --s7: 16px; --s8: 20px; --s9: 28px; --s10: 32px;

  /* Radius */
  --r: 7px;           /* buttons, fields, panels, sidebar items */
  --r-sm: 5px;        /* checkboxes, status pills */
  --r-seg: 9px;       /* segmented outer; inner segments use 6px */
  --r-pill: 999px;    /* switch track, tags */

  /* Motion */
  --t-press: 80ms;    /* translate and shadow on :active */
  --t-state: 150ms;   /* background and colour changes */
  --ease-settle: cubic-bezier(.3, 1.5, .6, 1); /* switch knob, checkbox pop, progress */
}
```

The page container is 960px wide at most, with 16px side padding. Apps use a 16px top gap and 32px bottom gap; content pages use 20px vertical padding per section.

## Components

Each component has one class name, listed below, and states are written as modifier classes or native pseudo-classes. Ship only these components; anything new must be composed from them or added to this spec first.

| Component | Class | Depth | Size | Resting look | States |
| --- | --- | --- | --- | --- | --- |
| Navbar | `.bar` | Raised | 40px tall, full width | Gradient `--bar-top` to `--bar-bottom`, 1px `--rule-bar` bottom border; app name 13px, 700, uppercase, letter-spacing .14em; links 13px `--muted` | Link hover: `--text` |
| Button | `.btn` | Raised | 30px tall, 0 12px padding, 13px/600 | Gradient `#fff` to `#f7f4ee`, 1px `--edge` border with `--edge-strong` bottom, `--raise`, radius `--r` | Hover: gradient to `#efeae1`. Active: `translateY(1px)`, background `#ede8df`, `--press`. Disabled: opacity .5, no shadow, no pointer |
| Primary button | `.btn.btn-primary` | Raised | As button | White text, gradient `--accent-top` to `--accent`, `--accent-edge` border, `--raise-accent` | Active: flat `--accent`, `--press-accent`. One per view |
| Icon button | `.btn.btn-icon` | Raised | 28x28px, 13px stroke icon | Icon `--muted` | Hover: icon `--text`. Inside a `.row`, opacity .55 until the row is hovered or the button is focused |
| Text field | `.field` | Sunken | 30px tall, 5px 8px padding, 14px | White, 1px `--edge` border with `--edge-strong` top, `--sink`, radius `--r` | Focus: 2px `--accent` outline at 1px offset |
| Segmented control | `.seg` + `.seg-btn` | Track sunken, selected raised | Track 2px padding; segments 24px, 0 10px, 12px/600 | Track `--well-2`, `--rule-bar` border, radius 9px; segments transparent, `--muted` text, radius 6px | `.on`: gradient `#fff` to `#fbf9f5`, `#ddd6ca` border, `--text`, `--raise`; set `aria-pressed` |
| Switch | `.track` + `.knob`, inside a `.row-btn` | Track sunken, knob raised | Track 34x20px; knob 16px | Track `#efeae1`, `--edge` border, pill radius; knob gradient `#fff` to `#f5f1ea` | `.on`: track `--accent`; knob moves 14px over 200ms with `--ease-settle`. The whole row is the button |
| Checkbox | `.check-hit` + `.check` | Sunken until ticked | Box 16px inside a 26px hit area; 11px check icon | White, `#cbc3b5` border, radius `--r-sm` | `.on`: primary gradient, white check, plays the pop animation once. `:active`: scale .88 |
| Sidebar item | `.side-btn` | Flat until selected | 28px tall, 0 8px, 14px | Transparent, `--text-2`; 7px category dot, count right-aligned 12px `--muted` | Hover: `--well`. `.on`: raised like a button, 600 weight; set `aria-current` |
| List row | `.row` | Flat | Min 36px tall, 1px `--rule-soft` bottom | Title 14px; meta 12px `--muted` on the same line, wrapping below on narrow screens | Done: `line-through`, `--faint` |
| Table | `table.list` | Flat | Rows 6px vertical padding | Header 11px/700 uppercase `--muted` with a `--rule` bottom; numbers use `tabular-nums` | No zebra stripes, no row hover |
| Status pill | `.pill` + `.ok` `.warn` `.bad` `.neutral` | Flat | 11px/600, 2px vertical padding, fixed width in a table column | Status pair from the tokens, radius `--r-sm` | None |
| Category dot | `.dot` | Flat | 6–7px circle | One `--dot-*` colour per category | None |
| Info banner | `.banner` | Flat | 3px 6px 3px 10px padding, 13px | `--accent-tint` background, `--accent-tint-edge` border, radius `--r` | Its only action is a `.link-btn` (blue text, underline on hover) |
| Progress | `.progress` | Track sunken | 72x6px | Track `--well-2` with `--sink`; fill gradient `--accent-top` to `--accent` | Width animates over 350ms with `--ease-settle` |
| Section label | `.label` | Flat | 11px/700, uppercase, .1em letter-spacing | `--muted` | None |

The checkbox pop is the only keyframe animation in the library:

```css
@keyframes bevel-pop { 0% { transform: scale(.8) } 60% { transform: scale(1.15) } 100% { transform: scale(1) } }
.check.on { animation: bevel-pop .28s var(--ease-settle); }
```

## Responsive, touch and accessibility

Layouts are fluid and reflow without breakpoints wherever possible. Touch devices get larger controls automatically, and everything is reachable by keyboard.

**Layout**

- Use flex with `flex-wrap: wrap` and basis widths so content stacks on its own. For an app shell, give the sidebar `flex: 1 1 170px` and the main area `flex: 999 1 480px; min-width: 0`. Below about 700px the sidebar stacks above the content.
- Toolbars and button groups wrap. Wide tables sit in an `overflow-x: auto` wrapper.
- Never use `100vh` heights or a sticky sidebar.

**Touch**

One media query enlarges controls on coarse pointers. Do not add a phone-width breakpoint for sizing.

```css
@media (pointer: coarse) {
  .btn, .field, .side-btn, .row-btn { min-height: 40px; }
  .seg-btn { min-height: 34px; }
  .btn-icon, .check-hit { width: 40px; height: 40px; min-height: 40px; }
  .row .btn-icon { opacity: 1; }
}
```

**Accessibility**

- Use real `<button>`, `<a href>`, `<input>` and `<label>` elements. Never put click handlers on a div or span.
- Every focusable control shows `outline: 2px solid var(--accent); outline-offset: 1px` on `:focus-visible`.
- Icon-only buttons carry an `aria-label`. Toggles set `aria-pressed`, and the selected nav item sets `aria-current`.
- Text contrast is at least 4.5:1. Never use `--faint` for text a user needs to read.
- Under `prefers-reduced-motion: reduce`, drop the checkbox pop, the knob overshoot and the progress easing. Keep the instant state changes.

## Implementation constraints

bevel.css is one plain CSS file with no build step, written to last years without changes.

- **One file.** Ship `bevel.css` with a version comment on line 1, for example `/* bevel.css v0.4.0 */`. Each app vendors a copy of a specific version; never load it from a URL or a shared package.
- **No build step.** No Sass, PostCSS, Tailwind or JavaScript. The file must work by linking it in a plain HTML page served by a Go app.
- **Well-established CSS only.** Allowed: custom properties, `calc()`, `color-mix()`, flexbox, grid, `:focus-visible`, `@media (pointer: coarse)`, `prefers-reduced-motion`. Avoid features under about 3 years of cross-browser support, such as container queries, `:has()` for layout, nesting and `@layer`.
- **No assets.** No web fonts, images or icon fonts. Icons are inline SVG with `stroke="currentColor"` written in each app.
- **Size budget.** Under 12 KB unminified. If a new component would exceed it, drop or merge something first.
- **Ordering.** Organise the file in this order: tokens, base (body, links, headings), layout helpers, components in the order of the Components table, touch query, reduced-motion query.
- **Naming.** Short, flat class names (`.btn`, `.field`, `.row`). No BEM, no utility classes beyond a handful of layout helpers (`.stack`, `.cluster`, `.wrap`).

## Do and don't

These apply to every app an agent builds with bevel, not only to bevel.css itself.

| Do | Don't |
| --- | --- |
| Keep the page white and let hairlines separate content | Add cream, beige or tinted page backgrounds |
| Use the system font for everything, with weight and size for hierarchy | Load web fonts or use serif display headings |
| Use one primary button per view, for the action most people take | Make several buttons blue, or colour headings and icons |
| Use status pills and category dots for meaning | Use gradients, glows or coloured panels as decoration |
| Keep controls at 30px and rows at 36px | Pad controls to 44px on desktop or space rows generously |
| Give depth only to things that respond to input | Put shadows on cards, list rows or panels that are only read |
| Animate only in response to a click, tap or toggle | Add auto-playing animation, hover lifts or loading shimmers |
| Write labels in plain sentence case | Use emoji, ALL CAPS body text or marketing copy inside apps |
| Reuse an existing component | Invent a one-off style for a single screen |

## Acceptance checklist

The work is done when every item below is true. The [bevel design demo canvas](https://claude.ai/artifact/6UMMV46Mn7GycJTPzznWm4) is the visual reference: the Desktop and Tasks app frames show the target look, and any difference between the build and the demo counts as a defect.

- [ ] Every value in Design tokens is defined on `:root`, and no component uses a raw hex value except `#fff` in gradient stops and highlights.
- [ ] Setting `--lift: 0` removes all shadows, and `--lift: 2` doubles them, without breaking any layout.
- [ ] Overriding `--accent`, `--accent-top` and `--accent-edge` rethemes the primary button, links, switches, checkboxes, focus rings and progress.
- [ ] Buttons, fields and the sidebar item measure 30px, 30px and 28px tall on desktop, and 40px on a touch device.
- [ ] No flat element (row, table, panel, banner, pill) has a gradient or a shadow.
- [ ] Pressing any button moves it down 1px and swaps to the pressed shadow; releasing restores it.
- [ ] The switch knob overshoots and settles; a ticked checkbox pops once; the progress fill eases. All three are off under reduced motion.
- [ ] Every interactive element shows the blue focus ring when reached by keyboard.
- [ ] Body text and `--muted` text pass 4.5:1 contrast on white.
- [ ] The file has a version comment, no imports or assets, and stays under 12 KB unminified.
- [ ] Rebuilding the Tasks demo app with only bevel.css classes and inline SVG icons matches the demo frame at 1280px and at 390px.

## Implementation notes (0.7.0)

Where building the spec needed something it doesn't name, 0.7.0 does the following. Each should be confirmed in the spec Doc or taken out.

- **Extra tokens.** The Components table gives some raw values (`#f7f4ee`, `#efeae1`, `#ede8df`, `#fbf9f5`, `#ddd6ca`, `#f5f1ea`, `#cbc3b5`, white text). To meet "no raw hex except `#fff`", they are tokens too: `--btn-bottom`, `--btn-hover`, `--btn-press`, `--seg-on`, `--edge-soft`, `--track`, `--knob-bottom`, `--check-edge` and `--on-accent`.
- **Layout helpers beyond the three named:** `.toolbar` (a wrapping row spread to both ends over a hairline), `.section` (content-page section), `.shell`, `.side` and `.main` (the app shell's flex bases), `.scroll` (the `overflow-x: auto` wrapper) and `.empty` (an empty list's message). `.wrap` is the 960px container.
- **Component parts** the Tasks frame needs without inline styles: `.bar-name`, `.count`, `.row-text`, `.row-title`, `.meta`, `.done` on a row, and `.dot.coral`, `.sky`, `.sun`, `.lilac`. `.ok`, `.warn`, `.bad` and `.neutral` also colour plain text, for an overdue date. Base type adds `.lead` and `.display`.
- **`[hidden]`** is `display: none !important`, so the `hidden` attribute works on components that set `display`.
- **Box sizes.** `.wrap` is 960px of content plus its 16px padding, and a `.row` is 36px plus its 1px rule, as the demo frames render.
- **Known issue: the pop on page load.** `.check.on { animation: … }` as written also plays when a page loads with ticked boxes, so in a server-rendered app every ticked box pops on every page view. The demo avoids it in its script. A fix in the CSS would hang the animation on a separate class, such as `.check.pop`, that an app adds only when the user ticks the box.
