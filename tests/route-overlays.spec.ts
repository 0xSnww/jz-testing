import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { publicContentRoutes } from "../app/content-data";
import { templateOrder } from "../app/division-data";

/* Sub-page routes render an overlay on client-side navigation (the @overlay
   intercepting-route slot) and the full page on a direct visit. */

/* Desktop cards become interactive after the final fan-out; compact screens
   use the static horizontal rail. */
async function revealDivisionCards(page: Page) {
  const section = page.locator(".division-stack");
  await expect(section).toBeAttached();
  const viewport = page.viewportSize()!;
  if (viewport.width <= 719 || viewport.height <= 500) {
    await section.scrollIntoViewIfNeeded();
    return;
  }

  const placement = await section.evaluate((element) => ({
    top: (element as HTMLElement).offsetTop,
    travel: element.getBoundingClientRect().height - window.innerHeight,
  }));
  await page.evaluate((y) => window.scrollTo(0, y), placement.top + placement.travel * 0.96);
  await page.waitForTimeout(650);
}

test("the demolition card opens a centered overlay over the homepage", async ({ page }) => {
  await page.goto("/");
  await revealDivisionCards(page);
  await page.locator(".division-card-link").nth(1).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".route-overlay")).toBeVisible();
  await expect(page).toHaveTitle("JZ Demolition | JZ Group");

  // The homepage stays mounted underneath; the full division page never renders.
  await expect(page.locator("#division-stack-title")).toBeAttached();
  await expect(page.locator(".metric-division-hero")).toHaveCount(0);

  await expect(page.locator(".route-overlay h2")).toHaveText(
    "Specialty demolition where the building cannot stop",
  );
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe("hidden");

  await page.locator(".route-overlay-panel").evaluate((el) =>
    Promise.all(el.getAnimations().map((animation) => animation.finished)),
  );

  const placement = await page.locator(".route-overlay-panel").evaluate((panel) => {
    const bounds = panel.getBoundingClientRect();
    const dialog = panel.closest("dialog")!;
    return {
      centerX: bounds.left + bounds.width / 2,
      centerY: bounds.top + bounds.height / 2,
      backdropFilter: getComputedStyle(dialog, "::backdrop").backdropFilter,
    };
  });
  expect(Math.abs(placement.centerX - page.viewportSize()!.width / 2)).toBeLessThanOrEqual(2);
  expect(Math.abs(placement.centerY - page.viewportSize()!.height / 2)).toBeLessThanOrEqual(2);
  expect(placement.backdropFilter).toContain("blur");

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("demolition still opens after closing the construction card overlay", async ({ page }) => {
  await page.goto("/");
  await revealDivisionCards(page);

  await page.locator(".division-card-link").nth(0).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".route-overlay h2")).toHaveText(
    "General contracting and disciplined trade execution",
  );
  await page.getByRole("button", { name: "Close and return" }).click();
  await expect(page.locator(".route-overlay")).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);

  await page.locator(".division-card-link").nth(1).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".route-overlay h2")).toHaveText(
    "Specialty demolition where the building cannot stop",
  );
});

test("a touch tap opens demolition after swiping the compact card rail", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Compact touch rail only");
  await page.goto("/");
  await revealDivisionCards(page);

  const demolitionLink = page.locator(".division-card-link").nth(1);
  await demolitionLink.scrollIntoViewIfNeeded();
  await demolitionLink.tap();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".route-overlay h2")).toHaveText(
    "Specialty demolition where the building cannot stop",
  );
});

test("opening an overlay does not scroll the page behind it", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop placement only");
  await page.goto("/");
  await revealDivisionCards(page);
  const before = await page.evaluate(() => Math.round(window.scrollY));

  await page.locator(".division-card-link").first().click();
  await expect(page.locator(".route-overlay")).toBeVisible();

  expect(await page.evaluate(() => Math.round(window.scrollY))).toBe(before);
});

test("Escape closes the overlay, restores the URL, and returns focus", async ({ page }) => {
  await page.goto("/");
  await revealDivisionCards(page);
  const opener = page.locator(".division-card-link").first();
  await opener.click();
  await expect(page.locator(".route-overlay")).toBeVisible();

  await page.keyboard.press("Escape");

  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".route-overlay")).toHaveCount(0);
  await expect(opener).toBeFocused();
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe("hidden");
});

test("the backdrop and the close button both dismiss a division overlay", async ({ page }) => {
  await page.goto("/");
  await revealDivisionCards(page);

  await page.locator(".division-card-link").first().click();
  const overlay = page.locator(".route-overlay");
  await expect(overlay).toBeVisible();
  await page.getByRole("button", { name: "Close and return" }).click();
  await expect(overlay).toHaveAttribute("data-closing", "true");
  const exitMotion = await overlay.evaluate((dialog) => ({
    panel: getComputedStyle(dialog.querySelector(".route-overlay-panel")!).transitionDuration,
    backdrop: getComputedStyle(dialog, "::backdrop").transitionDuration,
  }));
  expect(exitMotion).toEqual({
    panel: "0.18s",
    backdrop: "0.18s",
  });
  await expect(overlay).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);

  await revealDivisionCards(page);
  await page.locator(".division-card-link").first().click();
  await expect(page.locator(".route-overlay")).toBeVisible();
  await page.mouse.click(4, 4);
  await expect(page.locator(".route-overlay")).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
});

test("the overlay links out to the canonical full page", async ({ page }) => {
  await page.goto("/");
  await revealDivisionCards(page);
  await page.locator(".division-card-link").nth(1).click();
  await expect(page.locator(".route-overlay")).toBeVisible();

  await page.getByRole("link", { name: /View the full Demolition page/ }).click();

  await expect(page.locator(".metric-division-hero")).toBeVisible();
  await expect(page.locator(".route-overlay")).toHaveCount(0);
  await expect(page).toHaveURL(/\/demolition$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Specialty demolition where the building cannot stop",
  );
});

test("the contact overlay carries the bid form and resists a stray backdrop click", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop header CTA");
  await page.goto("/");
  await page.locator(".header-contact").click();

  await expect(page).toHaveURL(/\/$/);
  const overlay = page.locator(".route-overlay");
  await expect(overlay).toBeVisible();
  await expect(overlay.locator(".bid-form")).toHaveCount(1);
  await expect(overlay.locator(".metric-contact-lanes a")).toHaveCount(4);

  // A half-filled form must survive a mis-aimed click outside the panel.
  await overlay.locator("input[name=name]").fill("Test Person");
  await page.mouse.click(4, 4);
  await expect(overlay).toBeVisible();
  await expect(overlay.locator("input[name=name]")).toHaveValue("Test Person");

  // Escape still closes it.
  await page.keyboard.press("Escape");
  await expect(page.locator(".route-overlay")).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
});

test("about and safety open as overlays from the group header", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop navigation only");
  await page.goto("/");

  for (const [label, path, heading] of [
    ["Our Company", "/about", "A family legacy built into one operating group"],
    ["Safety", "/safety", "Safety is part of the deliverable"],
  ] as const) {
    await page.locator(".primary-nav-link").filter({ hasText: new RegExp(`^${label}$`) }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator(".route-overlay h2").first()).toHaveText(heading);
    await page.keyboard.press("Escape");
    await expect(page.locator(".route-overlay")).toHaveCount(0);
  }
});

test("a direct visit renders the full page, never the overlay", async ({ page }) => {
  for (const route of [...templateOrder.map((slug) => `/${slug}`), ...publicContentRoutes]) {
    await page.goto(route);
    await expect(page.locator(".route-overlay"), `${route} should not overlay`).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 }), `${route} needs an h1`).toBeVisible();
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("a group link navigates to the full page", async ({ page }) => {
    await page.goto("/");
    await page.locator(".metric-footer nav").getByRole("link", { name: "About" }).click({ force: true });

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator(".route-overlay")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
