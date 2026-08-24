import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage presents the JZ operating group with real field proof", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Built around");
  await expect(page.locator('video source[src="/media/jz-drone-walkthrough-scrub.mp4"]')).toHaveCount(1);
  await expect(page.locator(".compact-hero-chapter")).toHaveCount(4);
  await expect(page.locator(".compact-hero-resolution img")).toHaveCount(1);
  await expect(page.locator(".compact-hero-resolution p, .compact-hero-resolution i")).toHaveCount(0);
  await expect(page.locator("#division-stack-title")).toHaveText("One general contractor, four in-house companies");
  await expect(page.locator("#field-title")).toHaveText("The building keeps moving — so do we");
  await expect(page.locator("#projects-title")).toHaveText("Comparable work, clear project records");
  await expect(page.getByRole("link", { name: /View all projects/ })).toHaveAttribute("href", "/#projects");
  await expect(page.getByRole("heading", { name: "Safety is part of the deliverable" })).toBeAttached();
  await expect(page.getByText("50+", { exact: true })).toBeAttached();
  await expect(page.locator(".division-stack-card")).toHaveCount(4);
  await expect(page.locator(".metric-contact .bid-form")).toHaveCount(1);
  await expect(page.locator(".metric-logo")).toHaveCount(10);

  const gridStyles = await page.evaluate(() => ({
    rails: document.querySelectorAll(".grid-rails span").length,
    statementFrame: getComputedStyle(document.querySelector(".metric-statement")!, "::after").content,
    processRule: getComputedStyle(document.querySelector(".metric-process")!).borderTopWidth,
    proofRule: getComputedStyle(document.querySelector(".metric-proof-grid")!).borderTopWidth,
    shadow: getComputedStyle(document.querySelector(".metric-projects .project-tile")!).boxShadow,
  }));
  expect(gridStyles).toEqual({
    rails: 0,
    statementFrame: "none",
    processRule: "1px",
    proofRule: "1px",
    shadow: "none",
  });

  await expect(page.getByText(/ASSETS? PENDING/i)).toHaveCount(0);
  await expect(page.getByText(/PROJECT PHOTO/i)).toHaveCount(0);
  await expect(page.getByText(/content review/i)).toHaveCount(0);
  await expect(page.locator(".section-index, .compact-hero-intro > p")).toHaveCount(0);

  const headingCopy = await page.locator("main h1, main h2").allTextContents();
  expect(headingCopy.every((heading) => !heading.includes("."))).toBe(true);
  await expect(page.locator("main h1 br, main h2 br")).toHaveCount(0);

  const sectionOrder = await page.locator("main > section").evaluateAll((sections) =>
    sections.map((section) => section.id || section.className),
  );
  expect(sectionOrder.slice(0, 5)).toEqual(["top", "standard", "metric-trust", "metric-field-story", "companies"]);

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);

  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await expect(page.locator(".skip-link")).toHaveAttribute("href", "#top");

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("short phone viewports keep the hero headline and CTAs on screen", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile layout only");

  const viewports = [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 844, height: 390 },
  ] as const;

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.waitForTimeout(200);

    const audit = await page.evaluate(() => {
      const header = document.querySelector("header");
      const h1 = document.querySelector(".compact-hero-intro h1");
      const ctas = document.querySelector(".compact-hero-summary > div");
      const stack = document.querySelector(".division-stack");
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const h1Box = h1?.getBoundingClientRect();
      const ctaBox = ctas?.getBoundingClientRect();
      return {
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        h1Top: h1Box?.top ?? -1,
        h1Bottom: h1Box?.bottom ?? -1,
        ctaBottom: ctaBox?.bottom ?? -1,
        headerBottom,
        stackStatic: stack?.classList.contains("division-stack--static") ?? false,
        stageHeight: document.querySelector(".compact-hero-stage")?.getBoundingClientRect().height ?? 0,
      };
    });

    expect(audit.overflowX, `overflow at ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(1);
    expect(audit.stageHeight, `stage vs viewport at ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(viewport.height + 1);
    expect(audit.h1Top, `headline under header at ${viewport.width}x${viewport.height}`).toBeGreaterThanOrEqual(audit.headerBottom - 2);
    expect(audit.h1Bottom, `headline clipped at ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(viewport.height + 1);
    expect(audit.ctaBottom, `CTAs clipped at ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(viewport.height + 1);
    if (viewport.height <= 500) {
      expect(audit.stackStatic, "landscape phones should use the static company grid").toBe(true);
    }
  }
});

test("mobile presentation copy stays left-aligned on the compact gutter", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile layout only");
  await page.goto("/");

  for (const selector of [
    ".compact-hero-intro",
    ".compact-hero-chapter-content",
    ".metric-statement",
    ".metric-field-copy",
    ".division-stack-heading",
    ".metric-projects .metric-section-header",
    ".metric-contact-intro",
    ".bid-form label",
  ]) {
    const alignment = await page.locator(selector).first().evaluate((element) => getComputedStyle(element).textAlign);
    expect(alignment, `${selector} should stay left-aligned`).toBe("start");
  }

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);

  // Compact gutter is 20px, and every editorial block starts on it.
  for (const selector of [
    ".compact-hero-intro h1",
    ".compact-hero-summary",
    ".metric-statement-grid h2",
    ".metric-field-copy h2",
    ".metric-section-header h2",
    ".metric-contact-intro h2",
  ]) {
    const left = await page.locator(selector).first().evaluate(
      (element) => element.getBoundingClientRect().left,
    );
    expect(Math.round(left), `${selector} should start on the compact gutter`).toBe(20);
  }

  const companyHeadingLeft = await page.locator(".division-stack-heading h2").evaluate(
    (element) => Math.round(element.getBoundingClientRect().left),
  );
  expect(companyHeadingLeft).toBe(20);
});

test("mobile menus close after in-page navigation", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile navigation only");

  await page.goto("/");
  await page.getByRole("button", { name: "Open global menu" }).click();
  const groupMenu = page.getByRole("dialog", { name: "Global navigation" });
  await groupMenu.getByRole("link", { name: "Our Services", exact: true }).click();
  await expect(page).toHaveURL(/\/#companies$/);
  await expect(groupMenu).toHaveCount(0);

  await page.goto("/demolition");
  const divisionMenu = page.locator(".template-mobile-menu");
  await divisionMenu.locator("summary").click();
  await divisionMenu.locator('a[href="/demolition#capabilities"]').click();
  await expect(page).toHaveURL(/\/demolition#capabilities$/);
  await expect(divisionMenu).not.toHaveAttribute("open", "");
});

test("hero tells four phases at a deliberate scroll pace", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop scroll choreography");
  await page.goto("/");

  const viewportHeight = page.viewportSize()!.height;
  const hero = page.locator(".compact-hero");
  const heroHeight = await hero.evaluate((element) => element.getBoundingClientRect().height);
  expect(heroHeight).toBeGreaterThanOrEqual(viewportHeight * 1.79);
  expect(heroHeight).toBeLessThanOrEqual(viewportHeight * 1.8 + 2);
  await expect(hero).toHaveAttribute("data-scroll-pace", "soft-cap");

  const travel = heroHeight - viewportHeight;
  const checkpoints = [0.08, 0.32, 0.6, 0.8];
  await expect(page.locator(".compact-hero-chapter-structure")).toHaveCount(0);
  await expect(page.locator(".compact-hero-chapter-kicker")).toHaveCount(0);

  for (let index = 0; index < checkpoints.length; index += 1) {
    await page.evaluate((y) => window.scrollTo(0, y), travel * checkpoints[index]);
    await page.waitForTimeout(180);
    await expect(page.locator(".compact-hero-chapter").nth(index)).toHaveAttribute("data-active", "");
    await expect(page.locator(".compact-hero-chapter[data-active]")).toHaveCount(1);

    const activeCard = await page.locator(".compact-hero-chapter[data-active]").evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const frame = element.querySelector<HTMLElement>(".compact-hero-chapter-frame");
      const frameStyles = frame ? getComputedStyle(frame) : null;
      return {
        left: Math.round(bounds.left),
        centerY: bounds.top + bounds.height / 2,
        borderWidths: frameStyles
          ? [frameStyles.borderTopWidth, frameStyles.borderRightWidth, frameStyles.borderBottomWidth, frameStyles.borderLeftWidth]
          : ["missing"],
        scrim: getComputedStyle(element, "::before").backgroundImage,
      };
    });
    expect(activeCard.left).toBe(Math.round(page.viewportSize()!.width * 0.1344));
    expect(activeCard.centerY).toBeLessThan(viewportHeight * 0.5);
    expect(activeCard.borderWidths).toEqual(["0px", "0px", "0px", "0px"]);
    expect(activeCard.scrim, "chapters read off the hero gradient, not a decorative scrim").toBe("none");
  }

  await page.evaluate((y) => window.scrollTo(0, y), travel * 0.96);
  await page.waitForTimeout(260);
  await expect(page.locator(".compact-hero-resolution")).toHaveCSS("opacity", "1");
});

test("hero pacing stops when wheel input stops and reverses without drift", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop wheel pacing only");
  await page.goto("/");
  await page.mouse.move(240, 240);

  for (let index = 0; index < 8; index += 1) {
    await page.mouse.wheel(0, 800);
  }
  await page.waitForTimeout(260);
  const settledDown = await page.evaluate(() => window.scrollY);
  expect(settledDown).toBeGreaterThan(0);

  await page.waitForTimeout(420);
  expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(settledDown, 0);

  for (let index = 0; index < 4; index += 1) {
    await page.mouse.wheel(0, -800);
  }
  await page.waitForTimeout(260);
  const settledUp = await page.evaluate(() => window.scrollY);
  expect(settledUp).toBeLessThan(settledDown);

  await page.waitForTimeout(420);
  expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(settledUp, 0);
});

test("hero caps continuous wheel speed and releases the page at its lower edge", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop wheel pacing only");
  await page.goto("/");

  const paced = await page.evaluate(async () => {
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      window.dispatchEvent(new WheelEvent("wheel", {
        deltaY: 900,
        deltaMode: WheelEvent.DOM_DELTA_PIXEL,
        cancelable: true,
      }));
    }, 16);

    await new Promise((resolve) => window.setTimeout(resolve, 520));
    window.clearInterval(timer);
    return {
      elapsed: performance.now() - startedAt,
      y: window.scrollY,
    };
  });

  expect(paced.y).toBeGreaterThan(100);
  expect(paced.y).toBeLessThanOrEqual(640 * (paced.elapsed / 1000) + 45);

  await page.waitForTimeout(300);
  const settled = await page.evaluate(() => window.scrollY);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(settled, 0);

  const heroEnd = await page.locator(".compact-hero").evaluate(
    (element) => {
      const hero = element as HTMLElement;
      return hero.offsetTop + hero.offsetHeight - window.innerHeight;
    },
  );
  await page.evaluate((y) => window.scrollTo(0, y), heroEnd);
  await page.waitForTimeout(50);
  await page.mouse.move(240, 240);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(80);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(heroEnd + 100);
});

test("reduced motion keeps the homepage hero static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator(".compact-hero")).not.toHaveAttribute("data-enhanced", "true");
  await expect(page.locator(".compact-hero-stage")).toHaveCSS("position", "relative");
});

test("jump scrolling and anchor navigation never produce an empty viewport", async ({ page }) => {
  await page.goto("/");

  const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const progress of [0.28, 0.56, 0.84]) {
    await page.evaluate((y) => window.scrollTo(0, y), maxScroll * progress);
    await page.waitForTimeout(120);

    const visibleContent = await page.locator("main h1, main h2, main h3, main p, main a, main img").evaluateAll((elements) =>
      elements.filter((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= innerHeight || bounds.width <= 0 || bounds.height <= 0) return false;

        let current: Element | null = element;
        while (current) {
          const style = getComputedStyle(current);
          if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
          current = current.parentElement;
        }
        return true;
      }).length,
    );

    expect(visibleContent).toBeGreaterThan(0);
  }

  for (const target of ["standard", "companies", "projects", "contact"]) {
    await page.goto(`/#${target}`);
    await page.waitForTimeout(120);
    await expect(page.locator(`#${target}`)).toBeInViewport();
  }
});

test("refreshing the homepage lets the browser restore the current section", async ({ page }) => {
  await page.goto("/#companies");
  await expect(page.locator("#companies")).toBeInViewport();

  await page.reload({ waitUntil: "networkidle" });

  await expect(page).toHaveURL(/\/#companies$/);
  await expect(page.locator("#companies")).toBeInViewport();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(1);
});

test("a plain homepage load starts at the main hero", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.6));
  await page.evaluate(() => history.replaceState(history.state, "", "/"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(100);

  expect(await page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(1);
  await expect(page.locator("#top")).toBeInViewport();
});

test("homepage content remains visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".compact-hero-chapter")).toHaveCount(4);
  await expect(page.locator(".compact-hero-chapter").first()).toBeVisible();
  await expect(page.locator(".division-stack-card")).toHaveCount(4);
  await expect(page.locator(".division-stack-card").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /One standard.*across every handoff/ })).toBeVisible();
  await expect(page.locator(".metric-logo")).toHaveCount(10);

  const unavailableSections = await page.locator("main > section").evaluateAll((sections) =>
    sections.filter((section) => {
      const style = getComputedStyle(section);
      const bounds = section.getBoundingClientRect();
      return style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0 || bounds.height === 0;
    }).map((section) => section.id || section.className),
  );
  expect(unavailableSections).toEqual([]);

  await context.close();
});

test("homepage inquiry visibly routes to the selected JZ company", async ({ page }) => {
  await page.goto("/#contact");

  const form = page.locator(".metric-contact .bid-form");
  await expect(form.locator('input[name="name"]')).toBeVisible();
  await expect(form.locator('input[name="email"]')).toBeVisible();
  await expect(form.locator('input[name="projectType"]')).toBeVisible();
  await expect(form.locator('input[name="projectLocation"]')).toBeVisible();

  await form.locator('select[name="division"]').selectOption("construction");
  await expect(form.locator(".form-routing")).toContainText("JZ Construction");
  await expect(form.locator(".form-routing")).toContainText("estimating@jzconstruction.com");
  await expect(form.locator('input[name="planRoomUrl"]')).toHaveAttribute("type", "url");
});

test("project proof and safety details expand in place", async ({ page }) => {
  await page.goto("/#projects");

  const project = page.getByRole("button", { name: /Baptist Medical Arts Building/ });
  await project.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByText("16,300 SF", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /View project details/ })).toBeVisible();
  await page.getByRole("button", { name: "Close project preview" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();

  const safetyRecord = page.locator(".metric-qualification-list details").nth(1);
  const safetyAnswer = safetyRecord.locator(".metric-qualification-answer");
  await safetyRecord.locator("summary").click();
  await expect(safetyRecord).toHaveAttribute("open", "");
  await expect(safetyAnswer).toBeVisible();
  const indicator = safetyRecord.locator("summary i");
  expect(await indicator.evaluate((element) => getComputedStyle(element).transitionDuration)).toContain("0.3s");
  expect(await indicator.evaluate((element) => getComputedStyle(element).transform)).not.toBe("none");
  await expect(safetyRecord.getByText(/Access, work zones, material movement/)).toBeVisible();
});

test("company cards stack on scroll and fan into the operating group", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Desktop scroll choreography");
  await page.goto("/#companies");

  const viewportHeight = page.viewportSize()!.height;
  const section = page.locator(".division-stack");
  const heading = page.locator(".division-stack-heading");
  const cards = page.locator(".division-stack-card");
  const overlays = page.locator(".division-card-overlay");
  const sectionHeight = await section.evaluate((element) => element.getBoundingClientRect().height);
  expect(sectionHeight).toBeGreaterThanOrEqual(viewportHeight * 2.12);
  expect(sectionHeight).toBeLessThanOrEqual(viewportHeight * 2.13);
  await expect(heading).toContainText("One general contractor, four in-house companies");
  await expect(heading.locator(".section-label")).toHaveCount(0);
  await expect(cards).toHaveCount(4);
  await expect(page.locator(".division-card-media > p")).toHaveCount(0);
  await expect(section).toHaveCSS("background-color", "rgb(11, 93, 208)");
  const cardImages = page.locator(".division-card-media img");
  await expect(cardImages).toHaveCount(4);
  const cardImagePaths = await cardImages.evaluateAll((images) =>
    images.map((image) => {
      const source = image.getAttribute("src") ?? "";
      return new URL(source, window.location.origin).searchParams.get("url") ?? source;
    }),
  );
  expect(cardImagePaths).toEqual([
    "/media/jzg/division-construction.webp",
    "/media/jzg/mob-pompano-demolition.webp",
    "/media/jzg/division-waste.webp",
    "/media/development/workforce-housing-kitchen.webp",
  ]);

  const sectionTop = await section.evaluate((element) => (element as HTMLElement).offsetTop);
  const travel = sectionHeight - viewportHeight;

  await page.evaluate((y) => window.scrollTo(0, y), sectionTop + travel * 0.78);
  await page.waitForTimeout(800);
  expect(Number(await overlays.first().evaluate((element) => getComputedStyle(element).opacity))).toBeGreaterThan(0.19);
  expect(await cards.first().evaluate((element) => getComputedStyle(element).transform)).toContain("matrix3d");

  await page.evaluate((y) => window.scrollTo(0, y), sectionTop + travel * (4.5 / 5.25) + 2);
  await page.waitForTimeout(900);
  const overlayOpacities = await overlays.evaluateAll((elements) =>
    elements.map((element) => Number(getComputedStyle(element).opacity)),
  );
  expect(overlayOpacities.every((opacity) => opacity <= 0.01)).toBe(true);
  const fanPositions = await cards.evaluateAll((elements) =>
    elements.map((element) => Math.round(element.getBoundingClientRect().left)),
  );
  expect(new Set(fanPositions).size).toBe(4);
  await expect(page.locator(".division-card-link")).toHaveCount(4);
});

test("bid endpoint fails honestly until delivery credentials are configured", async ({ request }) => {
  const response = await request.post("/api/contact", {
    multipart: {
      name: "Estimator Test",
      email: "estimator@example.com",
      division: "demolition",
      projectType: "Selective demolition",
      projectLocation: "Miami, Florida",
      facilityStatus: "Occupied commercial facility",
      message: "Test request for the website delivery path.",
      consent: "yes",
    },
  });

  expect(response.status()).toBe(503);
  await expect(response.json()).resolves.toMatchObject({ ok: false });
});
