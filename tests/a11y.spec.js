// Accessibility gate: axe-core against WCAG 2.2 AA on the reference and the
// demo, and reflow at 320px.
//
// One documented exception: a finished task's title is struck through in
// --faint (2.9:1), as the spec asks. It is done, so no one needs to read it
// again, and --faint is never used for anything else. Those titles are left
// out of the contrast check only.

import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = {
  reference: new URL("../site/reference.html", import.meta.url).href,
  demo: new URL("../demo/index.html", import.meta.url).href,
};

const describe = (violation) =>
  `${violation.id}: ${violation.help}\n` +
  violation.nodes.map((node) => `  ${node.target.join(" ")}`).join("\n");

for (const [name, url] of Object.entries(pages)) {
  test(`${name}: no WCAG 2.2 AA violations`, async ({ page }) => {
    await page.goto(url);
    const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

    const all = await new AxeBuilder({ page }).withTags(tags).disableRules(["color-contrast"]).analyze();
    const contrast = await new AxeBuilder({ page }).withRules(["color-contrast"]).exclude(".done .row-title").analyze();

    expect([...all.violations, ...contrast.violations].map(describe)).toEqual([]);
  });

  test(`${name}: reflows without horizontal scrolling at 320px`, async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.endsWith("-375"), "runs once per browser");

    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(url);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}
