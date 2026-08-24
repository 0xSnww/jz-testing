import { expect, test } from "@playwright/test";

test("below-fold editorial groups reveal once as they enter the viewport", async ({ page }) => {
  await page.goto("/");

  const statement = page.locator(".metric-statement-grid");
  await expect(statement).toHaveAttribute("data-reveal-state", "pending");
  await expect(statement.locator("[data-reveal-item]").first()).toHaveCSS("opacity", "0");

  await statement.scrollIntoViewIfNeeded();
  await expect(statement).toHaveAttribute("data-reveal-state", "visible");
  await expect(statement.locator("[data-reveal-item]").first()).toHaveCSS("opacity", "1");

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(statement).toHaveAttribute("data-reveal-state", "visible");
});

test("shared content routes prepare headings and copy without hiding the hero", async ({ page }) => {
  await page.goto("/about");

  await expect(page.locator(".metric-content-hero-copy")).toHaveCSS("opacity", "1");

  const pendingHeading = page
    .locator('.metric-content-section header[data-reveal][data-reveal-state="pending"]')
    .first();
  await expect(pendingHeading).toHaveCount(1);
  const sectionId = await pendingHeading.evaluate((element) => element.parentElement?.id);
  expect(sectionId).toBeTruthy();
  const heading = page.locator(`#${sectionId} > header[data-reveal]`);
  await expect(heading).toHaveAttribute("data-reveal-state", "pending");

  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-reveal-state", "visible");
  await expect(heading).toHaveCSS("opacity", "1");
});

test("reduced motion resolves every reveal to its readable end state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator('[data-reveal-state="pending"]')).toHaveCount(0);
  const reveals = page.locator("[data-reveal]");
  expect(await reveals.count()).toBeGreaterThan(0);
  await expect(reveals.first()).toHaveCSS("opacity", "1");
});
