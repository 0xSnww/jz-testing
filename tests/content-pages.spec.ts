import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { publicContentRoutes } from "../app/content-data";
import { templateOrder } from "../app/division-data";

test("every public content page is reachable", async ({ request }) => {
  expect(publicContentRoutes).toHaveLength(3);

  for (const route of publicContentRoutes) {
    const response = await request.get(route);
    expect(response.status(), `${route} should return 200`).toBe(200);
    const html = await response.text();
    expect(html, `${route} should contain its content page`).toContain("content-page");
  }
});

test("retired routes redirect to their consolidated destinations", async ({ request }) => {
  const redirects: Array<[string, string]> = [
    ["/values", "/about"],
    ["/templates", "/"],
    ["/templates/demolition", "/demolition"],
    ["/walkthrough", "/"],
    ["/demolition/about", "/demolition#about"],
    ["/demolition/team", "/demolition#about"],
    ["/demolition/services/interior-demolition", "/demolition#capabilities"],
    ["/waste-management/services/dumpster-rentals", "/waste-management#capabilities"],
    ["/construction/services/general-contracting", "/construction#capabilities"],
    ["/demolition/contact", "/contact?division=demolition"],
    ["/projects", "/#projects"],
    ["/waste-management/projects", "/waste-management"],
    ["/demolition/projects", "/demolition#record"],
    ["/construction/projects", "/construction#record"],
    ["/development/projects", "/development#record"],
    ["/demolition/projects/healthcare", "/demolition#healthcare"],
    ["/construction/projects/commercial", "/construction#commercial"],
    ["/development/projects/portfolio", "/development#portfolio"],
  ];

  for (const [source, destination] of redirects) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), `${source} should redirect`).toBe(308);
    expect(response.headers().location, `${source} destination`).toBe(destination);
  }
});

const representativePages = [
  "/about",
  "/safety",
  "/demolition",
  "/construction",
  "/development",
];

for (const route of representativePages) {
  test(`${route} is readable and accessible`, async ({ page }) => {
    await page.goto(route);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".metric-content-hero-media, .metric-division-hero-media").first()).toBeVisible();
    await expect(page.locator(".metric-subpage-footer")).toBeVisible();
    await expect(page.getByText(/ASSETS? PENDING/i)).toHaveCount(0);
    await expect(page.locator(".section-index")).toHaveCount(0);

    const headingCopy = await page.locator("main h1, main h2, main h3, main h4").allTextContents();
    expect(headingCopy.every((heading) => !heading.includes("."))).toBe(true);

    const expectedAlignment = "start";
    const contentHeroIntroduction = page.locator(".metric-content-hero-bottom > p");
    const hasContentHero = Boolean(await contentHeroIntroduction.count());
    const heroIntroduction = hasContentHero
      ? contentHeroIntroduction
      : page.locator(".metric-division-hero-copy p").first();
    await expect(heroIntroduction).toHaveCSS("text-align", expectedAlignment);

    const editorialAlignment = await page.locator(
      ".metric-content-section .metric-content-body > p",
    ).evaluateAll((elements) => elements.map((element) => getComputedStyle(element).textAlign));
    expect(editorialAlignment.length).toBeGreaterThan(0);
    expect(editorialAlignment.every((alignment) => alignment === expectedAlignment)).toBe(true);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("division pages carry capabilities, about, and contact in one place", async ({ page }) => {
  for (const division of templateOrder) {
    await page.goto(`/${division}`);
    await expect(page.locator("#capabilities"), `${division} capabilities`).toHaveCount(1);
    await expect(page.locator("#about"), `${division} about section`).toHaveCount(1);
    expect(await page.locator(`a[href="/contact?division=${division}"]`).count(), `${division} contact CTA`).toBeGreaterThan(0);
  }

  await page.goto("/waste-management");
  await expect(page.locator(".metric-spec-grid article")).toHaveCount(4);

  await page.goto("/demolition");
  await expect(page.locator(".metric-faq details").first()).toBeVisible();
  expect(await page.locator('a[href="/demolition#record"]').count()).toBeGreaterThan(0);
  await expect(page.locator("#record")).toHaveCount(1);
  await expect(page.locator("#healthcare, #education, #business-community, #retail-entertainment")).toHaveCount(4);
  await expect(page.locator(".metric-division-record .metric-content-card")).toHaveCount(19);

  await page.goto("/construction");
  await expect(page.locator("#record, #healthcare, #commercial")).toHaveCount(3);

  await page.goto("/development");
  await expect(page.locator("#record, #portfolio")).toHaveCount(2);
  await expect(page.locator("#portfolio .metric-content-card")).toHaveCount(7);

  await page.goto("/waste-management");
  await expect(page.locator("#record")).toHaveCount(0);
});

test("mobile division pages keep the left-aligned hierarchy through their records", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile layout only");

  await page.goto("/demolition");
  await expect(page.locator(".metric-division-hero-copy")).toHaveCSS("text-align", "start");
  await expect(page.locator(".metric-division-intro")).toHaveCSS("text-align", "start");

  await expect(page.locator("#record > header")).toHaveCSS("text-align", "start");
  await expect(page.locator("#healthcare > header")).toHaveCSS("text-align", "start");

  // Every block hangs off the same 20px compact gutter.
  const leftEdges = await page
    .locator(".metric-division-hero-copy h1, .metric-division-intro h2, #record > header h2")
    .evaluateAll((elements) => elements.map((element) => Math.round(element.getBoundingClientRect().left)));
  expect(leftEdges.length).toBeGreaterThan(0);
  expect(leftEdges.every((left) => left === 20)).toBe(true);

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
test("contact intake marks required fields and keeps a direct fallback visible", async ({ page }) => {
  await page.goto("/contact");

  for (const label of ["Name", "Work email", "Service lane", "Project type", "Location", "Facility status", "Project details"]) {
    const fieldLabel = page.locator(".bid-form label").filter({ hasText: label }).first();
    await expect(fieldLabel).toContainText("required");
  }

  await expect(page.getByRole("link", { name: "(305) 793-2984" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "estimating@jzdemo.com" }).first()).toBeVisible();
  await expect(page.locator(".metric-page-cta")).toHaveCount(0);
  await expect(page.locator(".metric-content-sections > section")).toHaveCount(0);
});

test("contact intake preselects the division from the query string", async ({ page }) => {
  await page.goto("/contact?division=waste-management");
  await expect(page.locator('.bid-form select[name="division"]')).toHaveValue("waste-management");
});

test("all content routes obey the responsive editorial contract", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "One project exercises all three editorial breakpoints");
  test.setTimeout(240_000);

  const viewports = [
    { width: 1440, height: 900, maxLines: 3, alignment: "start", bottomClearance: 56 },
    { width: 768, height: 1024, maxLines: 3, alignment: "start", bottomClearance: 32 },
    { width: 390, height: 844, maxLines: 4, alignment: "start", bottomClearance: 32 },
  ] as const;
  const checkedMedia = new Set<string>();
  const responsiveRoutes = [
    ...publicContentRoutes,
    "/demolition",
    "/construction",
    "/development",
  ];
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    for (const route of responsiveRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });

      const contentHero = page.locator(".metric-content-hero");
      if (await contentHero.count()) {
        const heroMetrics = await contentHero.evaluate((hero) => {
        const title = hero.querySelector("h1");
        const lowerCopy = hero.querySelector<HTMLElement>(".metric-content-hero-bottom");
        if (!(title instanceof HTMLElement) || !lowerCopy) throw new Error("Content hero is incomplete");

        const heroRect = hero.getBoundingClientRect();
        const titleRect = title.getBoundingClientRect();
        const lowerRect = lowerCopy.getBoundingClientRect();
        const titleStyle = getComputedStyle(title);
        const lineHeight = Number.parseFloat(titleStyle.lineHeight);

        return {
          alignment: titleStyle.textAlign,
          lines: Math.round(titleRect.height / lineHeight),
          left: titleRect.left,
          right: titleRect.right,
          titleGap: lowerRect.top - titleRect.bottom,
          bottomClearance: heroRect.bottom - lowerRect.bottom,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
        };
        });

        expect(heroMetrics.alignment, `${route} alignment at ${viewport.width}px`).toBe(viewport.alignment);
        expect(heroMetrics.lines, `${route} title lines at ${viewport.width}px`).toBeLessThanOrEqual(viewport.maxLines);
        expect(heroMetrics.left, `${route} left title edge at ${viewport.width}px`).toBeGreaterThanOrEqual(0);
        expect(heroMetrics.right, `${route} right title edge at ${viewport.width}px`).toBeLessThanOrEqual(viewport.width + 1);
        expect(heroMetrics.titleGap, `${route} title gap at ${viewport.width}px`).toBeGreaterThanOrEqual(24);
        expect(heroMetrics.bottomClearance, `${route} hero bottom clearance at ${viewport.width}px`).toBeGreaterThanOrEqual(viewport.bottomClearance - 1);
        expect(heroMetrics.overflow, `${route} horizontal overflow at ${viewport.width}px`).toBe(false);
      }

      expect(
        await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
        `${route} horizontal overflow at ${viewport.width}px`,
      ).toBe(false);

      const mediaSources = await page.locator("[data-media-src]").evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("data-media-src") ?? ""),
      );
      expect(new Set(mediaSources).size, `${route} repeats a media source`).toBe(mediaSources.length);

      for (const source of mediaSources) {
        expect(source, `${route} has an invalid media path`).toMatch(/^\/media\//);
        if (!checkedMedia.has(source)) {
          const response = await request.get(source);
          expect(response.status(), `${source} should exist`).toBe(200);
          checkedMedia.add(source);
        }
      }

      const mediaFigures = await page.locator(".metric-content-media").evaluateAll((figures) =>
        figures.map((figure) => {
          const rect = figure.getBoundingClientRect();
          const orientation = figure.getAttribute("data-media-orientation");
          const image = figure.querySelector("img");
          return {
            width: rect.width,
            height: rect.height,
            ratio: rect.width / rect.height,
            orientation,
            alt: image?.getAttribute("alt") ?? "",
          };
        }),
      );

      for (const figure of mediaFigures) {
        const widthCap = viewport.width >= 1100 ? 560 : viewport.width > 560 ? 680 : viewport.width - 40;
        const heightCap = viewport.width >= 1100 ? 650 : viewport.width > 560 ? 650 : 520;
        // Editorial photography runs at the system's 880:568 crop unless a
        // section declares a portrait or wide asset.
        const expectedRatio = figure.orientation === "portrait" ? 4 / 5 : figure.orientation === "wide" ? 16 / 9 : 880 / 568;
        expect(figure.width, `${route} media width at ${viewport.width}px`).toBeLessThanOrEqual(widthCap + 1);
        expect(figure.height, `${route} media height at ${viewport.width}px`).toBeLessThanOrEqual(heightCap + 1);
        expect(Math.abs(figure.ratio - expectedRatio), `${route} media ratio at ${viewport.width}px`).toBeLessThan(0.04);
        expect(figure.alt, `${route} media needs truthful alt text`).not.toBe("");
      }

      const cardGrids = await page.locator(".metric-content-card-grid[data-card-count], .metric-related > div[data-card-count]").evaluateAll(
        (grids) => grids.map((grid) => ({
          count: Number(grid.getAttribute("data-card-count")),
          columns: getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length,
        })),
      );

      for (const grid of cardGrids) {
        const desktopColumns = grid.count <= 2 ? grid.count : grid.count <= 3 ? 3 : grid.count <= 4 ? 4 : grid.count <= 6 ? 3 : 4;
        const expectedColumns = viewport.width <= 560 ? 1 : viewport.width <= 768 ? Math.min(grid.count, 2) : desktopColumns;
        expect(grid.columns, `${route} card columns at ${viewport.width}px`).toBe(expectedColumns);
      }
    }
  }
});

test("reduced motion and keyboard focus remain explicit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");

  const card = page.locator(".metric-content-card.is-linked").first();
  await card.focus();
  const styles = await card.evaluate((element) => {
    const computed = getComputedStyle(element);
    return {
      duration: computed.transitionDuration,
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth,
    };
  });

  const longestDuration = Math.max(...styles.duration.split(",").map((duration) => Number.parseFloat(duration)));
  expect(longestDuration).toBeLessThanOrEqual(0.001);
  expect(styles.outlineStyle).not.toBe("none");
  expect(styles.outlineWidth).not.toBe("0px");
});
