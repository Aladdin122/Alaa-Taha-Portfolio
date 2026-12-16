import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR = path.resolve(
  "C:/Users/Lenovo/.gemini/antigravity/brain/9e69c394-5f00-43b4-996d-f024f0920236/scratch/screenshots",
);

const PROJECT_SLUGS = [
  "parkexchange",
  "adflow",
  "callflow",
  "wheelmate",
  "opsflow",
  "trackify",
] as const;

test.describe("Production release & public portfolio verification", () => {
  test("renders complete approved portfolio in production mode without LOCAL_REVIEW_DRAFTS, passes axe, and captures desktop/mobile views", async ({
    page,
    request,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error" || /hydration/i.test(msg.text())) {
        consoleErrors.push(`[${msg.type()}] ${msg.text()}`);
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Default theme is dark
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Approved public portfolio is visible WITHOUT local draft preview banner
    await expect(page.getByText(/LOCAL DRAFT PREVIEW/i)).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Alaa Eldeen Ahmed Taha", level: 1 }),
    ).toBeVisible();
    await expect(page.locator("#projects article h3")).toHaveText([
      "ParkExchange",
      "AdFlow",
      "CallFlow",
    ]);
    await expect(page.locator("#experience")).toContainText("WebGen Studio");
    await expect(page.locator("#industries ul li")).toHaveCount(6);
    await expect(page.locator("#toolkit h3")).toHaveText([
      "Software Engineering",
      "AI & Machine Learning",
      "Cloud & Data Infrastructure",
      "Automation & Integrations",
      "DevOps & Engineering Tools",
    ]);
    await expect(
      page.locator("#credentials ul").first().locator("> li img"),
    ).toHaveCount(7);
    await expect(page.locator("#contact a")).toHaveCount(4);

    // Ask AI & Credentials nav must remain excluded
    await expect(page.getByText(/Ask AI/i)).toHaveCount(0);
    await expect(
      page.locator("header nav a, footer nav a", { hasText: "Credentials" }),
    ).toHaveCount(0);

    // Verify all 6 approved project pages return 200 in production build
    for (const slug of PROJECT_SLUGS) {
      const res = await request.get(`/projects/${slug}`);
      expect(res.status()).toBe(200);
    }

    // Verify OpsFlow & Trackify Loom URLs on production pages
    await page.goto("/projects/opsflow");
    await expect(
      page.locator("section#walkthrough a", { hasText: "Watch Demo" }),
    ).toHaveAttribute(
      "href",
      "https://www.loom.com/share/1e7ceb40204b40b6b2086c95da203930",
    );
    await page.goto("/projects/trackify");
    await expect(
      page.locator("section#walkthrough a", { hasText: "Watch Demo" }),
    ).toHaveAttribute(
      "href",
      "https://www.loom.com/share/9b658f77956c41ba998f4bd40f53f393",
    );

    // Return home for desktop & mobile screenshots + keyboard + theme persistence + axe
    await page.goto("/");
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(desktopOverflow).toBe(false);

    // Keyboard navigation: Tab to skip link
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();

    // Dark desktop full screenshot
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "prod-desktop-dark.png"),
      fullPage: true,
      animations: "disabled",
    });

    // Toggle theme to light and verify persistence + contrast + screenshot
    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.waitForTimeout(250);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "prod-desktop-light.png"),
      fullPage: false,
      animations: "disabled",
    });

    // Mobile 390px light screenshot
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "prod-mobile-light-390.png"),
      fullPage: false,
      animations: "disabled",
    });

    // Toggle back to dark & Mobile 390px dark screenshot + axe
    await page.getByRole("button", { name: /Switch to dark theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "prod-mobile-dark-390.png"),
      fullPage: false,
      animations: "disabled",
    });
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("mobile responsiveness (390px & 320px), zero horizontal overflow, and MobileNav Escape focus restoration", async ({
    page,
  }) => {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 320, height: 640 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const openBtn = page.getByRole("button", { name: "Open navigation menu" });
    await openBtn.click();

    await expect(
      page.getByRole("region", { name: "Mobile navigation" }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("region", { name: "Mobile navigation" }),
    ).toHaveCount(0);
    await expect(openBtn).toBeFocused();
  });

  test("health endpoint returns non-cached JSON liveness payload", async ({
    request,
  }) => {
    const res = await request.get("/api/health");
    expect(res.status()).toBe(200);
    expect(res.headers()["cache-control"]).toBe("no-store");
    expect(await res.json()).toEqual({ status: "ok" });
  });

  test("security headers, disabled AI routes, public sitemap, robots.txt, and governance hygiene in production", async ({
    request,
  }) => {
    const homeRes = await request.get("/");
    expect(homeRes.status()).toBe(200);
    const headers = homeRes.headers();
    expect(headers["x-powered-by"]).toBeUndefined();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toBe(
      "camera=(), microphone=(), geolocation=()",
    );
    expect(headers["content-security-policy-report-only"]).toContain(
      "frame-ancestors 'none'",
    );

    const homeHtml = await homeRes.text();
    expect(homeHtml).not.toContain("sourceIds");
    expect(homeHtml).not.toContain("reviewedAt");
    expect(homeHtml).not.toContain("Progress Report(3)");

    // Unfinished AI routes remain 404
    expect((await request.get("/ask")).status()).toBe(404);
    expect((await request.get("/api/chat")).status()).toBe(404);
    expect((await request.get("/projects/nonexistent-project")).status()).toBe(
      404,
    );

    // Experience and Privacy return 200 with approved content & disabled-AI disclosure
    expect((await request.get("/experience")).status()).toBe(200);
    const privacyRes = await request.get("/privacy");
    expect(privacyRes.status()).toBe(200);
    const privacyHtml = await privacyRes.text();
    expect(privacyHtml).toContain("alaataha275@gmail.com");
    expect(privacyHtml).toContain("Currently Unavailable");

    // SEO manifests include approved public routes and exclude /ask & /api/*
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("Disallow: /ask");
    expect(robotsTxt).toContain("Disallow: /api/");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/projects");
    expect(sitemapXml).toContain("/experience");
    for (const slug of PROJECT_SLUGS) {
      expect(sitemapXml).toContain(`/projects/${slug}`);
    }
    expect(sitemapXml).not.toContain("/ask");
    expect(sitemapXml).not.toContain("/api/");
  });
});
