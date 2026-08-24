import { expect, test } from "@playwright/test";
import { publicContentRoutes } from "../app/content-data";
import { templateOrder } from "../app/division-data";

const subpageRoutes = [
  ...publicContentRoutes,
  ...templateOrder.map((division) => `/${division}`),
];

const viewports = [
  { width: 320, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const;

test("every sub-page keeps visible text inside its layout", async ({ page }) => {
  test.setTimeout(240_000);

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);

    for (const route of subpageRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });

      const audit = await page.evaluate(() => {
        const tolerance = 1;
        const textSelector = "main h1, main h2, main h3, main h4, main p, main li, main dt, main dd, main label, main button, main a";
        const issues: string[] = [];

        for (const element of document.querySelectorAll<HTMLElement>(textSelector)) {
          const text = (element.innerText || element.textContent || "").trim();
          if (!text) continue;
          if (element.closest('[aria-hidden="true"]')) continue;

          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          if (style.display === "none" || style.visibility === "hidden" || rect.width <= 0 || rect.height <= 0) continue;

          const label = `${element.tagName.toLowerCase()} “${text.replace(/\s+/g, " ").slice(0, 72)}”`;
          if (rect.left < -tolerance || rect.right > window.innerWidth + tolerance) {
            issues.push(`${label} leaves the viewport (${rect.left.toFixed(1)}–${rect.right.toFixed(1)})`);
          }

          if (style.display !== "inline" && element.scrollWidth > element.clientWidth + tolerance) {
            issues.push(`${label} overflows horizontally (${element.clientWidth}/${element.scrollWidth})`);
          }

          if (element.scrollHeight > element.clientHeight + tolerance && ["hidden", "clip"].includes(style.overflowY)) {
            issues.push(`${label} clips vertically (${element.clientHeight}/${element.scrollHeight})`);
          }

          if (/^H[1-4]$/.test(element.tagName) && text.length > 12 && rect.width < 80) {
            issues.push(`${label} is squeezed into ${rect.width.toFixed(1)}px`);
          }
        }

        return {
          documentOverflow: document.documentElement.scrollWidth - window.innerWidth,
          issues,
        };
      });

      expect(audit.documentOverflow, `${route} document overflow at ${viewport.width}px`).toBeLessThanOrEqual(1);
      expect(audit.issues, `${route} text layout at ${viewport.width}px`).toEqual([]);
    }
  }
});
