// Behaviour gate: the spec's acceptance checklist, measured in a browser.
// Sizes, the press, --lift, --accent, flat content, focus rings, touch sizes
// and reduced motion.

import { test, expect } from "@playwright/test";

const reference = new URL("../site/reference.html", import.meta.url).href;
const demo = new URL("../demo/index.html", import.meta.url).href;

const height = (page, selector) =>
  page.locator(selector).first().evaluate((el) => el.getBoundingClientRect().height);

test("buttons, fields and sidebar items are 30, 30 and 28px tall", async ({ page }) => {
  await page.goto(reference);
  expect(await height(page, "#btn-default")).toBe(30);
  expect(await height(page, "#btn-primary")).toBe(30);
  expect(await height(page, "#f-name")).toBe(30);
  expect(await height(page, ".side-btn")).toBe(28);
  expect(await height(page, "#btn-icon")).toBe(28);
  expect(await height(page, ".seg-btn")).toBe(24);
  expect(await height(page, ".bar")).toBe(41); // 40px and its 1px rule
});

test("on a touch screen, controls are 40px", async ({ browser, browserName }) => {
  test.skip(browserName === "firefox", "Firefox can't emulate a touch screen");
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(reference);
  test.skip(!(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)), "no coarse pointer here");

  for (const selector of ["#btn-default", "#f-name", ".side-btn", "#btn-icon", ".check-hit"]) {
    expect(await height(page, selector), selector).toBe(40);
  }
  // A switch row holds two lines here, so it is taller than its minimum.
  expect(await height(page, ".row-btn")).toBeGreaterThanOrEqual(40);
  expect(await height(page, ".seg-btn")).toBe(34);
  await context.close();
});

test("pressing a button moves it down 1px into the pressed shadow", async ({ page }) => {
  await page.goto(reference);
  for (const [id, token] of [["#btn-default", "--press"], ["#btn-primary", "--press-accent"]]) {
    const button = page.locator(id);
    const rest = await button.evaluate((el) => getComputedStyle(el).boxShadow);
    await button.hover();
    await page.mouse.down();
    await page.waitForTimeout(150);
    const pressed = await button.evaluate((el, token) => {
      const probe = document.createElement("div");
      probe.style.boxShadow = `var(${token})`;
      document.body.append(probe);
      const expected = getComputedStyle(probe).boxShadow;
      probe.remove();
      const style = getComputedStyle(el);
      return { transform: style.transform, shadow: style.boxShadow, expected };
    }, token);
    expect(pressed.transform).toBe("matrix(1, 0, 0, 1, 0, 1)");
    expect(pressed.shadow).toBe(pressed.expected);
    await page.mouse.up();
    await page.waitForTimeout(150);
    expect(await button.evaluate((el) => getComputedStyle(el).boxShadow)).toBe(rest);
    expect(await button.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
  }
});

// Every drop shadow's alpha, by element, and every element's box.
// Transitions and the checkbox pop would catch values mid-flight.
const still = "*, ::before, ::after { transition: none !important; animation: none !important; }";

const snapshot = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("body *")].map((el) => {
      const shadow = getComputedStyle(el).boxShadow;
      const alphas = shadow === "none" ? [] : [...shadow.matchAll(/rgba\([^)]*,\s*([\d.]+)\)[^,]*?(inset)?(?:,|$)/g)]
        .filter((m) => !m[2])
        .map((m) => Number(m[1]));
      const r = el.getBoundingClientRect();
      return { alphas, box: [r.x, r.y, r.width, r.height].join() };
    }),
  );

test("--lift: 0 removes every shadow and 2 doubles them, without moving anything", async ({ page }) => {
  await page.goto(reference);
  await page.addStyleTag({ content: still });
  const normal = await snapshot(page);
  await page.addStyleTag({ content: ":root { --lift: 0 }" });
  const flat = await snapshot(page);
  await page.addStyleTag({ content: ":root { --lift: 2 }" });
  const heavy = await snapshot(page);

  expect(normal.some((el) => el.alphas.some((a) => a > 0))).toBe(true);
  for (const [i, el] of normal.entries()) {
    expect(flat[i].box).toBe(el.box);
    expect(heavy[i].box).toBe(el.box);
    expect(flat[i].alphas.every((a) => a === 0)).toBe(true);
    heavy[i].alphas.forEach((a, j) => expect(a).toBeCloseTo(Math.min(1, el.alphas[j] * 2), 2));
  }
});

test("overriding the accent rethemes every blue part", async ({ page }) => {
  await page.goto(reference);
  await page.addStyleTag({ content: still });
  await page.addStyleTag({
    content: ":root { --accent: rgb(46, 122, 82); --accent-top: rgb(79, 154, 112); --accent-edge: rgb(36, 96, 63) }",
  });
  const green = "rgb(46, 122, 82)";
  const style = (selector, property) =>
    page.locator(selector).first().evaluate((el, p) => getComputedStyle(el)[p], property);

  expect(await style("#btn-primary", "backgroundImage")).toContain(green);
  expect(await style("#type a", "color")).toBe(green);
  expect(await style(".track.on", "backgroundColor")).toBe(green);
  expect(await style(".check.on", "backgroundImage")).toContain(green);
  expect(await style(".progress > span", "backgroundImage")).toContain(green);
  await page.keyboard.press("Tab");
  await page.locator("#btn-default").focus();
  expect(await style("#btn-default", "outlineColor")).toBe(green);
});

test("content lies flat: no gradient or shadow on rows, tables, banners or pills", async ({ page }) => {
  await page.goto(reference);
  const raised = await page.evaluate(() =>
    [...document.querySelectorAll(".row, .list th, .list td, .banner, .pill, .section, .empty, .dot, .label")]
      .filter((el) => {
        const style = getComputedStyle(el);
        return style.backgroundImage !== "none" || style.boxShadow !== "none";
      })
      .map((el) => el.className),
  );
  expect(raised).toEqual([]);
});

test("every control shows the blue focus ring from the keyboard", async ({ page }) => {
  for (const url of [reference, demo]) {
    await page.goto(url);
    const missing = [];
    const seen = new Set();
    for (let presses = 0; presses < 200; presses++) {
      await page.keyboard.press("Tab");
      const focus = await page.evaluate(() => {
        const el = document.activeElement;
        if (el === document.body) return null;
        const style = getComputedStyle(el);
        return {
          name: el.id || el.getAttribute("aria-label") || el.textContent.trim().slice(0, 30),
          ok: style.outlineStyle === "solid" && style.outlineWidth === "2px" && style.outlineColor === "rgb(26, 90, 224)",
          key: el.outerHTML,
        };
      });
      if (!focus || seen.has(focus.key)) break;
      seen.add(focus.key);
      if (!focus.ok) missing.push(focus);
    }
    expect(missing.map((f) => f.name)).toEqual([]);
  }
});

test("the knob settles, the tick pops and progress eases, unless motion is reduced", async ({ page }) => {
  await page.goto(reference);
  const motion = () =>
    page.evaluate(() => ({
      pop: getComputedStyle(document.querySelector(".check.on")).animationName,
      knob: getComputedStyle(document.querySelector(".knob")).transitionTimingFunction,
      progress: getComputedStyle(document.querySelector(".progress > span")).transitionTimingFunction,
      knobDuration: getComputedStyle(document.querySelector(".knob")).transitionDuration,
      progressDuration: getComputedStyle(document.querySelector(".progress > span")).transitionDuration,
    }));

  const full = await motion();
  expect(full.pop).toBe("bevel-pop");
  expect(full.knob).toBe("cubic-bezier(0.3, 1.5, 0.6, 1)");
  expect(full.progress).toBe("cubic-bezier(0.3, 1.5, 0.6, 1)");
  expect(full.knobDuration).toBe("0.2s");
  expect(full.progressDuration).toBe("0.35s");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const reduced = await motion();
  expect(reduced.pop).toBe("none");
  expect(reduced.knobDuration).toBe("0s");
  expect(reduced.progressDuration).toBe("0s");
});

test("the demo app works: add, tick, filter, delete and undo", async ({ page }) => {
  await page.goto(demo);
  await expect(page.locator("#rows .row")).toHaveCount(6);

  await page.locator("#draft").fill("Water the plants");
  await page.keyboard.press("Enter");
  await expect(page.locator("#rows .row").first()).toContainText("Water the plants");
  await expect(page.locator("#total-open")).toHaveText("7 open");

  // Ticking it hides it from the Open view and shows it under Done.
  await page.locator("#rows .row").first().locator(".check-hit").click();
  await expect(page.locator("#total-open")).toHaveText("6 open");
  await expect(page.locator("#rows .row")).toHaveCount(6);
  await page.locator("[data-filter=Done]").click();
  await expect(page.locator("#rows .row.done").first()).toContainText("Water the plants");
  await page.locator("[data-filter=Open]").click();

  await page.locator("#rows .row").first().getByRole("button", { name: "Delete task" }).click();
  await expect(page.locator(".banner")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.locator(".banner")).toBeHidden();
  await expect(page.locator("#rows .row")).toHaveCount(6);
});
