// Visual gate: the full reference page, plus hover, focus, pressed and
// disabled states, compared against approved baselines. After reviewing a
// diff, update baselines with `make update-snapshots` and commit them with
// the CSS change.

import { test, expect } from "@playwright/test";

const reference = new URL("../site/reference.html", import.meta.url).href;

// Firefox on macOS can lay out the first page a fresh browser opens with a
// stand-in for Helvetica Neue, so text is a little wider and some lines a
// pixel taller. Every later page gets the real font. Open the page once per
// worker first, so every screenshot sees what a person would.
test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  await page.goto(reference);
  await page.close();
});

test.beforeEach(async ({ page }) => {
  await page.goto(reference);
});

test("full page", async ({ page }) => {
  await expect(page).toHaveScreenshot("reference.png", { fullPage: true });
});

// The page scrolled so the bar sits over a heading: at 1280 the bar stays on
// top with its sticky shadow; at 375 it has scrolled away with the page.
test("navbar-sticky-scrolled", async ({ page }) => {
  await page.locator("#buttons .page-header").evaluate((header) => {
    window.scrollTo(0, header.getBoundingClientRect().top + window.scrollY - 20);
  });
  const { width } = page.viewportSize();
  await expect(page).toHaveScreenshot("navbar-sticky-scrolled.png", {
    clip: { x: 0, y: 0, width, height: 96 },
  });
});

// Buttons have no gloss in 0.7.0: the face is a gradient from the top
// color down to the fill. Hover darkens the bottom of the face, and pressing
// flattens it, sinks it and moves it down 1px. The screenshots below catch
// how that looks; this checks the behaviour itself, on any platform. The
// motion tokens are set to 0 so a press is read at its end, not mid-way.
test("button hover darkens the face and a press sinks it", async ({ page }) => {
  await page.addStyleTag({ content: ":root { --bv-duration-fast: 0s; --bv-duration: 0s; }" });
  const button = page.locator("#btn-default");
  const read = () =>
    button.evaluate((el) => {
      const style = getComputedStyle(el);
      return { image: style.backgroundImage, transform: style.transform, shadow: style.boxShadow };
    });

  const rest = await read();
  await button.hover();
  const hover = await read();
  await page.mouse.down();
  const pressed = await read();
  await page.mouse.up();

  expect(rest.image).toContain("linear-gradient");
  expect(hover.image).toContain("linear-gradient");
  expect(hover.image).not.toBe(rest.image);
  expect(pressed.image).toBe("none");
  expect(pressed.transform).not.toBe(rest.transform);
  expect(pressed.shadow).not.toBe(rest.shadow);
});

// Each state puts `target` into a state, then captures the `capture` region.
const states = [
  { name: "button-hover-default", action: "hover", target: "#btn-default", capture: "#buttons-variants" },
  { name: "button-hover-primary", action: "hover", target: "#btn-primary", capture: "#buttons-variants" },
  { name: "button-hover-danger", action: "hover", target: "#btn-danger", capture: "#buttons-variants" },
  { name: "button-pressed-default", action: "press", target: "#btn-default", capture: "#buttons-variants" },
  { name: "button-pressed-primary", action: "press", target: "#btn-primary", capture: "#buttons-variants" },
  { name: "button-focus", action: "focus", target: "#btn-primary", capture: "#buttons-variants" },
  { name: "button-disabled-hover", action: "hover", target: "#btn-disabled", capture: "#buttons-disabled" },
  { name: "button-disabled-press", action: "press", target: "#btn-disabled", capture: "#buttons-disabled" },
  { name: "button-group-hover", action: "hover", target: "#group-demo .btn-group .btn >> nth=1", capture: "#group-demo" },
  { name: "button-group-focus", action: "focus", target: "#group-demo .btn-group .btn >> nth=1", capture: "#group-demo" },
  { name: "nav-hover", action: "hover", target: "#navbar-demo .nav a >> nth=1", capture: "#navbar-demo" },
  { name: "nav-focus", action: "focus", target: "#navbar-demo .nav a >> nth=1", capture: "#navbar-demo" },
  { name: "link-hover", action: "hover", target: "#link-demo a", capture: "#link-demo" },
  { name: "field-focus", action: "focus", target: "#f-name", capture: "#group-name" },
  { name: "field-error-focus", action: "focus", target: "#f-port", capture: "#group-port" },
  { name: "checkbox-focus", action: "focus", target: "#f-boot", capture: "#group-checkboxes" },
  { name: "table-row-hover", action: "hover", target: "#table-striped tbody tr:first-child td:first-child", capture: "#table-striped-scroll" },
  { name: "addon-focus", action: "focus", target: "#f-budget", capture: "#group-addon-prefix" },
  { name: "addon-error-focus", action: "focus", target: "#f-quota", capture: "#group-addon-error" },
  { name: "pagination-hover", action: "hover", target: "#pagination-last li:nth-child(3) a", capture: "#pagination-last" },
  { name: "pagination-focus", action: "focus", target: "#pagination-last li:nth-child(3) a", capture: "#pagination-last" },
];

for (const { name, action, target, capture } of states) {
  test(name, async ({ page }) => {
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
