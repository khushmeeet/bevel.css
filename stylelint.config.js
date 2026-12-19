// Lint gates for bevel.css: the Baseline gate and the house rules from the
// spec's Implementation constraints.

/** @type {import("stylelint").Config} */
export default {
  plugins: ["stylelint-plugin-use-baseline"],
  rules: {
    // Baseline: only Widely available features.
    "plugin/use-baseline": [true, { available: "widely" }],

    // Well-established CSS only: no layers, container queries, imports,
    // nesting or :has().
    "at-rule-disallowed-list": ["layer", "container", "import", "font-face", "supports"],
    "selector-pseudo-class-disallowed-list": ["has"],
    "max-nesting-depth": 0,

    // No assets: no images or web fonts.
    "function-disallowed-list": ["url", "image-set"],

    // House rules.
    "declaration-no-important": true,
    "selector-max-id": 0,
    "selector-max-specificity": "0,3,0",
    "custom-property-pattern": [
      "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",
      { message: (name) => `Expected custom property "${name}" to be short, lower case and hyphenated` },
    ],

    // Typos.
    "color-no-invalid-hex": true,
    "declaration-block-no-duplicate-properties": true,
    "function-no-unknown": true,
    "property-no-unknown": true,
    "selector-pseudo-class-no-unknown": true,
    "selector-pseudo-element-no-unknown": true,
    "unit-no-unknown": true,
  },
};
