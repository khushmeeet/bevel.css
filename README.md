# bevel.css

A quiet, warm look for every app on hearth, on Bootstrap 2.0's class names: warm greys, one blue, and depth only on what you can press, in light and dark, in one plain stylesheet built only on CSS that has worked in every major browser for at least 30 months. No build step, no web fonts, no images, no JavaScript.

The site lives in `site/`. Open `site/index.html` in a browser for what it is and why, and `site/reference.html` for every class, variant and state; `changelog.html` and `source.html` sit beside them. Their page-only styles are in `site/docs.css`, which isn't part of the library. Open `demo/index.html` to see the classes in a small made-up app, with no CSS of its own.

## Using it

Copy a release file into your app's static folder and link it before your own stylesheet:

```html
<link rel="stylesheet" href="/static/bevel-0.7.0.css">
<link rel="stylesheet" href="/static/app.css">
```

The version is in the filename, so the file can be cached forever. To upgrade, copy the new file in, update the link, delete the old file and check the app.

Everything in bevel.css sits in `@layer bevel.*`. Write your app's CSS outside any layer and it wins without `!important`. Override tokens in your own `:root`:

```css
:root {
  --bv-color-link: #0066A0;
}
```

The eight shadow tokens (every `--bv-shadow-*` but `--bv-shadow-rgb`) are the exception: they're worked out on each element, so replace one on the control's class or on `*`. `--bv-lift` and `--bv-shadow-rgb` work on `:root` or on any element.

## Developing

Needs Node and Go.

```sh
make test              # every gate: lint, size, tokens, coverage, visual, accessibility
make update-snapshots  # after reviewing a visual diff; commit baselines with the CSS change
make update-snapshots-linux  # the same for the Linux baselines CI checks (needs Docker)
make release           # runs the gates, then writes dist/bevel-<version>.css
```

| Gate | Where |
| --- | --- |
| Baseline (Widely available only) and house rules | `stylelint.config.js`, `stylelint/` |
| Size, tokens, coverage, releases | `bevel_test.go` |
| Visual, accessibility | `tests/`, `playwright.config.js` |

Visual baselines live in `tests/__screenshots__/<platform>/`, so each OS keeps its own. CI (`.github/workflows/ci.yml`) runs every gate on each push and pull request, with the browser tests in the Playwright image on arm64 Linux, so a visual change needs both the macOS and the Linux baselines updated. A push to `main` that passes is deployed to bevel.khush.sh.

A component is styled inside an app first and promoted here when a second app needs it: add it to the spec and to `site/reference.html` with every state, build it in `bevel.components` using `--bv-` variables only, pass every gate, then add a changelog entry to `CHANGELOG.md` and `site/changelog.html` and bump the minor version.
