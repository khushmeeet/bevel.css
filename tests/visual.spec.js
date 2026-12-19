// Visual gate: the reference and the demo, plus hover, focus, pressed and
// disabled states, compared against approved baselines. After reviewing a
// diff, update baselines with `make update-snapshots` and commit them with
// the CSS change.

import { test, expect } from "@playwright/test";

const reference = new URL("../site/reference.html", import.meta.url).href;
const demo = new URL("../demo/index.html", import.meta.url).href;

test("reference", async ({ page }) => {
  await page.goto(reference);
  await expect(page).toHaveScreenshot("reference.png", { fullPage: true });
});

test("demo", async ({ page }) => {
  await page.goto(demo);
  await expect(page).toHaveScreenshot("demo.png", { fullPage: true });
});

// Each state puts `target` into a state, then captures the `capture` region.
const states = [
  { name: "button-hover-default", action: "hover", target: "#btn-default", capture: "#buttons-variants" },
  { name: "button-hover-primary", action: "hover", target: "#btn-primary", capture: "#buttons-variants" },
  { name: "button-pressed-default", action: "press", target: "#btn-default", capture: "#buttons-variants" },
  { name: "button-pressed-primary", action: "press", target: "#btn-primary", capture: "#buttons-variants" },
  { name: "button-focus", action: "focus", target: "#btn-primary", capture: "#buttons-variants" },
  { name: "button-icon-hover", action: "hover", target: "#btn-icon", capture: "#buttons-variants" },
  { name: "button-disabled-hover", action: "hover", target: "#btn-disabled", capture: "#buttons-disabled" },
  { name: "button-disabled-press", action: "press", target: "#btn-disabled", capture: "#buttons-disabled" },
  { name: "nav-hover", action: "hover", target: "#navbar-demo a >> nth=1", capture: "#navbar-demo" },
  { name: "nav-focus", action: "focus", target: "#navbar-demo a >> nth=1", capture: "#navbar-demo" },
  { name: "link-hover", action: "hover", target: "#type a", capture: "#type" },
  { name: "field-focus", action: "focus", target: "#f-name", capture: "#group-name" },
  { name: "seg-focus", action: "focus", target: "#seg-demo .seg-btn >> nth=0", capture: "#segmented" },
  { name: "switch-focus", action: "focus", target: "#switch-demo .row-btn >> nth=0", capture: "#switch-demo" },
  { name: "checkbox-focus", action: "focus", target: "#check-off", capture: "#group-checkboxes" },
  { name: "checkbox-press", action: "press", target: "#check-off", capture: "#group-checkboxes" },
  { name: "sidebar-hover", action: "hover", target: "#sidebar-demo .side-btn >> nth=1", capture: "#sidebar-demo" },
  { name: "sidebar-focus", action: "focus", target: "#sidebar-demo .side-btn >> nth=1", capture: "#sidebar-demo" },
  { name: "row-hover", action: "hover", target: "#rows-demo .row >> nth=0", capture: "#rows-demo" },
  { name: "link-btn-hover", action: "hover", target: "#banner-demo .link-btn", capture: "#banner-demo" },
];

for (const { name, action, target, capture } of states) {
  test(name, async ({ page }) => {
    await page.goto(reference);
    const element = page.locator(target);

    if (action === "hover") {
      await element.hover();
    } else if (action === "press") {
      await element.hover();
      await page.mouse.down();
    } else if (action === "focus") {
      // A key press first, so the browser treats the focus as keyboard focus
      // and :focus-visible matches.
      await page.keyboard.press("Tab");
      await element.focus();
    }

    await expect(page.locator(capture)).toHaveScreenshot(`${name}.png`);

    if (action === "press") await page.mouse.up();
  });
}
