import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { primaryNavigation, utilityNavigation } from "../app/navigation-data";

test("every shared internal navigation destination resolves", async ({ request }) => {
  const hrefs = new Set<string>();
  for (const item of primaryNavigation) {
    hrefs.add(item.href);
    for (const group of item.groups ?? []) {
      for (const link of group.links) hrefs.add(link.href);
    }
    if (item.feature) hrefs.add(item.feature.href);
  }
  for (const link of utilityNavigation) hrefs.add(link.href);

  for (const href of hrefs) {
    if (!href.startsWith("/")) continue;
    const path = href.split("#")[0] || "/";
    const response = await request.get(path);
    expect(response.ok(), `${href} should resolve through ${path}`).toBe(true);
  }
});

test("desktop navigation exposes shared mega menus including projects", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop hover navigation only");
  await page.goto("/");

  const logoBox = await page.locator(".site-header .brand-mark").boundingBox();
  expect(logoBox).not.toBeNull();
  expect(logoBox!.x).toBeCloseTo(58.5, 0);
  expect(logoBox!.width).toBeCloseTo(100, 0);
  expect(logoBox!.height).toBeCloseTo(59, 0);
  const headerGeometry = await page.locator(".site-header").evaluate((header) => {
    const nav = header.querySelector<HTMLElement>(".desktop-nav")!;
    const links = [...header.querySelectorAll<HTMLElement>(".primary-nav-link")];
    const trigger = header.querySelector<HTMLElement>(".header-menu-trigger")!;
    const triggerIcon = trigger.querySelector<SVGElement>("svg")!;
    const navBounds = nav.getBoundingClientRect();
    const firstBounds = links[0].getBoundingClientRect();
    const lastBounds = links.at(-1)!.getBoundingClientRect();
    const triggerBounds = trigger.getBoundingClientRect();
    const iconBounds = triggerIcon.getBoundingClientRect();
    return {
      height: header.getBoundingClientRect().height,
      navLeft: navBounds.left,
      navRight: navBounds.right,
      rowLeft: firstBounds.left,
      rowRight: lastBounds.right,
      triggerLeft: triggerBounds.left,
      triggerWidth: triggerBounds.width,
      iconWidth: iconBounds.width,
      fontSize: getComputedStyle(links[0]).fontSize,
      paddingLeft: getComputedStyle(links[0]).paddingLeft,
    };
  });
  expect(headerGeometry.height).toBeCloseTo(102, 0);
  expect(headerGeometry.navLeft).toBeCloseTo(360, 0);
  expect(headerGeometry.navRight).toBeCloseTo(1080, 0);
  expect(headerGeometry.rowLeft).toBeGreaterThanOrEqual(headerGeometry.navLeft);
  expect(headerGeometry.rowRight).toBeCloseTo(headerGeometry.triggerLeft, 0);
  expect(headerGeometry.triggerWidth).toBeCloseTo(79, 0);
  expect(headerGeometry.iconWidth).toBeCloseTo(60, 0);
  expect(headerGeometry.fontSize).toBe("14px");
  expect(headerGeometry.paddingLeft).toBe("15px");
  const heroMediaBox = await page.locator(".compact-hero-media").boundingBox();
  expect(heroMediaBox).not.toBeNull();
  expect(heroMediaBox!.width).toBeCloseTo(1440, 0);
  await expect(page.locator(".site-header")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  const company = page.locator(".primary-nav-item").filter({ has: page.getByRole("link", { name: "Our Company", exact: true }) });
  await company.hover();
  await expect(company.locator(".mega-nav-panel")).toBeVisible();
  await expect(page.locator(".site-header")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(company.locator(".mega-nav-panel")).toContainText("JZ Demolition");
  await expect(company.getByRole("link", { name: "Our Company", exact: true })).toHaveAttribute("aria-expanded", "true");

  const projects = page.locator(".primary-nav-item").filter({ has: page.getByRole("link", { name: "Our Projects", exact: true }) });
  await projects.hover();
  await expect(projects.locator(".mega-nav-panel")).toBeVisible();
  await expect(projects.locator(".mega-nav-panel")).toContainText("Baptist Medical Arts Building");
  await expect(projects.locator(".mega-nav-panel")).toContainText("By Company");
  await expect(projects.locator(".mega-nav-panel")).toContainText("Selected Work");
  await expect(projects.getByRole("link", { name: "Our Projects", exact: true })).toHaveAttribute("aria-expanded", "true");

  await page.locator(".primary-nav-link").filter({ hasText: /^Safety$/ }).focus();
  await expect(page.locator(".primary-nav-item[data-open='true'] .mega-nav-panel")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".primary-nav-item[data-open='true']")).toHaveCount(0);
});

test("global menu traps focus, searches shared links, and restores its trigger", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open global menu" });
  await trigger.click();

  const menu = page.getByRole("dialog", { name: "Global navigation" });
  await expect(menu).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe("hidden");
  await expect(menu.getByRole("button", { name: "Close global menu" })).toBeFocused();

  const search = menu.getByLabel("Type to search");
  await search.fill("demolition");
  await expect(menu.getByRole("heading", { name: "Search results" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "JZ Demolition" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe("hidden");
});

test("pointer-close eases the global menu out while Escape remains immediate", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open global menu" });
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "Global navigation" });
  await menu.getByRole("button", { name: "Close global menu" }).click();

  await expect(menu).toHaveAttribute("data-closing", "true");
  await page.waitForTimeout(32);
  const exit = await menu.evaluate((element) => ({
    duration: getComputedStyle(element).transitionDuration,
    opacity: getComputedStyle(element).opacity,
  }));
  expect(exit.duration).toContain("0.18s");
  expect(Number(exit.opacity)).toBeLessThan(1);
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(page.getByRole("dialog", { name: "Global navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Global navigation" })).toHaveCount(0);
});

test("header direction hysteresis ignores tiny scroll noise", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop header behavior");
  await page.goto("/");
  const header = page.locator(".site-header");
  const heroBottom = await page.locator(".compact-hero").evaluate((element) => {
    const hero = element as HTMLElement;
    return hero.offsetTop + hero.offsetHeight;
  });

  await page.evaluate((y) => window.scrollTo(0, y), Math.floor(heroBottom / 2));
  await expect(header).toHaveAttribute("data-stuck", "false");
  await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  await page.evaluate((y) => window.scrollTo(0, y), heroBottom + 200);
  await expect(header).toHaveAttribute("data-hidden", "true");
  await page.evaluate((y) => window.scrollTo(0, y), heroBottom + 195);
  await page.waitForTimeout(50);
  await expect(header).toHaveAttribute("data-hidden", "true");
  await page.evaluate((y) => window.scrollTo(0, y), heroBottom + 184);
  await expect(header).toHaveAttribute("data-hidden", "false");

  await header.locator(".brand-mark").evaluate((mark) =>
    Promise.all(mark.getAnimations({ subtree: true }).map((animation) => animation.finished)),
  );
  const logoState = await header.evaluate((element) => ({
    light: getComputedStyle(element.querySelector(".brand-logo-light")!).opacity,
    dark: getComputedStyle(element.querySelector(".brand-logo-dark")!).opacity,
  }));
  expect(logoState).toEqual({ light: "0", dark: "1" });
});

test("contact is a true modal action and never changes the current route", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Contact control is in the desktop header");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Contact Us" });
  await trigger.click();

  await expect(page).toHaveURL(/\/$/);
  const contact = page.locator(".route-overlay");
  await expect(contact).toBeVisible();
  await expect(contact.locator(".bid-form")).toHaveCount(1);
  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(contact).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(page).toHaveURL(/\/$/);
});

test("compact navigation uses independent accordion controls without overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Compact navigation only");
  await page.goto("/");
  const compactHeader = await page.locator(".site-header").evaluate((header) => {
    const logo = header.querySelector<HTMLElement>(".brand-mark")!.getBoundingClientRect();
    const trigger = header.querySelector<HTMLElement>(".header-menu-trigger")!.getBoundingClientRect();
    const icon = header.querySelector<SVGElement>(".header-menu-trigger svg")!.getBoundingClientRect();
    return {
      height: header.getBoundingClientRect().height,
      logoWidth: logo.width,
      logoHeight: logo.height,
      triggerWidth: trigger.width,
      iconWidth: icon.width,
    };
  });
  expect(compactHeader.height).toBeCloseTo(82, 0);
  expect(compactHeader.logoWidth).toBeCloseTo(82, 0);
  expect(compactHeader.logoHeight).toBeCloseTo(48, 0);
  expect(compactHeader.triggerWidth).toBeCloseTo(175, 0);
  expect(compactHeader.iconWidth).toBeCloseTo(60, 0);
  await page.getByRole("button", { name: "Open global menu" }).click();
  const menu = page.getByRole("dialog", { name: "Global navigation" });

  const companyToggle = menu.getByRole("button", { name: "Collapse Our Company" });
  await expect(companyToggle).toHaveAttribute("aria-expanded", "true");
  await companyToggle.click();
  await expect(menu.getByRole("button", { name: "Expand Our Company" })).toHaveAttribute("aria-expanded", "false");

  const servicesToggle = menu.getByRole("button", { name: "Expand Our Services" });
  await servicesToggle.click();
  await expect(menu.getByRole("link", { name: "Waste and site logistics" })).toBeVisible();

  const geometry = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.clientWidth + 1);

  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations).toEqual([]);
});

test("reduced motion preserves navigation behavior", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open global menu" }).click();
  await expect(page.getByRole("dialog", { name: "Global navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Global navigation" })).toHaveCount(0);
});
