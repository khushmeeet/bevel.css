# bevel.css

One plain stylesheet for small server-rendered apps: lean, warm-neutral, and only the things you can touch have depth. Content lies flat on a white page; controls are bevelled; one blue marks the main action. No build step, no web fonts, no images, no JavaScript, under 12 KB.

The spec is [`bevel.css — Product Spec.md`](bevel.css%20—%20Product%20Spec.md). The site lives in `site/`: open `site/index.html` for what it is, and `site/reference.html` for every class in every state. `changelog.html` and `source.html` sit beside them; their page-only styles are in `site/docs.css`, which isn't part of the library. Open `demo/index.html` for Tasks, a small app built with bevel.css classes and inline SVG only.

## Using it

Copy a release file into your app's static folder and link it before your own stylesheet:

```html
<link rel="stylesheet" href="/static/bevel-0.7.0.css">
<link rel="stylesheet" href="/static/app.css">
```

The version is in the filename and on the file's first line, so the file can be cached forever. To upgrade, copy the new file in, update the link, delete the old file and check the app.

Retheme by overriding tokens in your own `:root`:

```css
:root {
  --accent: #2e7a52;
  --accent-top: #4f9a70;
  --accent-edge: #24603f;
  --lift: 0; /* 0 is flat, 1 the default, 2 heavy */
}
```

bevel.css has no cascade layers. Its selectors are at most three classes deep, so CSS loaded after it wins on ordinary specificity.

## Developing

Needs Node and Go.

```sh
make test              # every gate: lint, size, version, tokens, coverage, behaviour, visual, accessibility
make update-snapshots  # after reviewing a visual diff; commit baselines with the CSS change
make release           # runs the gates, then copies bevel.css to dist/bevel-<version>.css
```

| Gate | Where |
| --- | --- |
| Baseline and house rules | `stylelint.config.js` |
| Size, version, tokens, colours, order, coverage, releases | `bevel_test.go` |
| Behaviour, visual, accessibility | `tests/`, `playwright.config.js` |

Visual baselines live in `tests/__screenshots__/<platform>/`, so each OS keeps its own.

A component joins bevel only through the spec: add it there with exact values and every state, add it to `site/reference.html`, build it from tokens in its place in the file, pass every gate, then add a changelog entry to `CHANGELOG.md` and `site/changelog.html` and bump the version there and on line 1 of `bevel.css`.
