import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const REVIEW_BASE = "http://localhost:3001";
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

const REQUIRED_SECTION_ANCHORS = [
  "overview",
  "problem",
  "solution",
  "architecture",
  "implementation",
  "results",
  "limitations",
  "evidence",
] as const;

test.describe("Phase 2.2 local draft-review UI & content verification", () => {
  test("homepage enforces corrected IA (centered metrics without icons, Technical Skills, static education card, 5 org logos + 3 pending, Let's Connect, no ownership labels) and passes axe", async ({
    page,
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
    await page.goto(`${REVIEW_BASE}/`);

    await expect(page.getByText(/LOCAL DRAFT PREVIEW/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Alaa Eldeen Ahmed Taha", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Building intelligent systems that solve real business problems.",
      ),
    ).toBeVisible();

    // No unnatural ownership labels anywhere on homepage
    const homeBodyText = await page.locator("main").innerText();
    expect(homeBodyText).not.toMatch(
      /owner-reported|owner-listed|owner reported|owner listed/i,
    );
    expect(homeBodyText).not.toMatch(/ongoing professional training/i);

    // Impact metrics: 4 centered metrics, NO icons
    const metrics = page.getByLabel("Impact metrics");
    await expect(metrics.locator("svg")).toHaveCount(0);
    await expect(metrics.getByText("93%+")).toBeVisible();
    await expect(metrics.getByText("$3K+")).toBeVisible();
    await expect(metrics.getByText("250+")).toBeVisible();
    await expect(metrics.getByText("4/4")).toBeVisible();
    await expect(
      metrics.getByText("Repeated businesses in my first client facing tech role"),
    ).toBeVisible();

    // Navigation: Credentials and Ask AI removed from desktop nav and footer
    await expect(
      page.locator("header nav a", { hasText: "Credentials" }),
    ).toHaveCount(0);
    await expect(
      page.locator("footer nav a", { hasText: "Credentials" }),
    ).toHaveCount(0);

    // Featured Projects: ONLY 3
    await expect(page.locator("#projects article h3")).toHaveText([
      "ParkExchange",
      "AdFlow",
      "CallFlow",
    ]);
    await expect(
      page.getByRole("link", { name: /View All Projects \(6\)/i }),
    ).toBeVisible();

    // Current Professional Role: ONLY WebGen Studio
    await expect(page.locator("#experience")).toContainText("WebGen Studio");
    await expect(page.locator("#experience")).not.toContainText("GoWithFund");

    // Industries Served: 6
    await expect(page.locator("#industries ul li")).toHaveCount(6);

    // Technical Skills: centered heading + 5 compact categories, text pills only, SQL + RAG included
    await expect(
      page.locator("#toolkit").getByRole("heading", { name: "Technical Skills" }),
    ).toBeVisible();
    await expect(
      page
        .locator("#toolkit")
        .getByText("Technologies, frameworks, and engineering capabilities"),
    ).toBeVisible();
    await expect(page.locator("#toolkit h3")).toHaveText([
      "Software Engineering",
      "AI & Machine Learning",
      "Cloud & Data Infrastructure",
      "Automation & Integrations",
      "DevOps & Engineering Tools",
    ]);
    await expect(page.locator("#toolkit ul img")).toHaveCount(0);
    await expect(page.locator("#toolkit ul [role='img']")).toHaveCount(0);
    await expect(page.locator("#toolkit")).toContainText("SQL");
    await expect(page.locator("#toolkit")).toContainText("RAG");
    await expect(page.locator("#toolkit")).toContainText("node-cron");

    // No Ask AI entry points anywhere on visitor-facing UI
    await expect(page.getByText(/Ask AI/i)).toHaveCount(0);
    await expect(page.locator("a[href='/ask']")).toHaveCount(0);

    // Education & Credentials: static non-clickable card, completed copy, verified circular org logos (zero text labels beneath), Last 2 Certifications
    await expect(
      page.locator("#credentials a", {
        hasText: "B.Sc. Computer Engineering",
      }),
    ).toHaveCount(0);
    await expect(page.locator("#credentials")).toContainText(
      "B.Sc. Computer Engineering",
    );
    await expect(page.locator("#credentials")).toContainText(
      "Completed professional training in Artificial Intelligence",
    );
    await expect(
      page.locator("#credentials ul").first().locator("> li"),
    ).toHaveCount(7);
    await expect(
      page.locator("#credentials ul").first().locator("> li img"),
    ).toHaveCount(7);
    const orgListText = await page
      .locator("#credentials ul")
      .first()
      .innerText();
    expect(orgListText.trim()).toBe("");
    await expect(
      page.locator("#credentials ul").nth(1).locator("> li"),
    ).toHaveCount(2);
    await expect(
      page.locator(
        "#credentials a[href='https://learn.365datascience.com/certificates/CC-6F534D5339/']",
      ),
    ).toBeVisible();
    await expect(
      page.locator(
        "#credentials a[href='https://learn.365datascience.com/certificates/CC-9485616DAE/']",
      ),
    ).toBeVisible();

    // Contact: Let's Connect. + 4 clickable cards
    await expect(
      page.locator("#contact").getByRole("heading", { name: "Let's Connect." }),
    ).toBeVisible();
    await expect(page.locator("#contact a")).toHaveCount(4);
    await expect(page.locator("#contact")).toContainText("alaataha275@gmail.com");
    await expect(page.locator("#contact")).toContainText("+20 109 619 3388");

    // Dark desktop full screenshot
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-desktop-dark.png"),
      fullPage: true,
      animations: "disabled",
    });

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      ),
    ).toBe(false);

    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    // Switch to light mode & inspect contrast + screenshot
    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.waitForTimeout(250);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-desktop-light.png"),
      fullPage: false,
      animations: "disabled",
    });

    // Capture focused 100% zoom desktop screenshots of Technical Skills & Education sections
    await page.getByRole("button", { name: /Switch to dark theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(250);
    await page.locator("#toolkit").scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "toolkit-desktop-dark.png"),
      animations: "disabled",
    });
    await page.locator("#credentials").scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "credentials-desktop-dark.png"),
      animations: "disabled",
    });

    // Mobile 390px dark + check mobile nav has no Ask AI or Credentials
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole("button", { name: /Open navigation menu/i }).click();
    await expect(page.getByText(/Ask AI/i)).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "Mobile navigation" }).getByText("Credentials"),
    ).toHaveCount(0);
    await page.getByRole("button", { name: /Close navigation menu/i }).click();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-mobile-390.png"),
      fullPage: false,
      animations: "disabled",
    });

    // Switch back to light mode for Mobile 390px light
    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.waitForTimeout(250);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      ),
    ).toBe(false);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-mobile-light-390.png"),
      fullPage: false,
      animations: "disabled",
    });

    // Mobile 320px + reduced motion
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 320, height: 640 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      ),
    ).toBe(false);

    const revealTransitionDuration = await page
      .locator(".reveal-block")
      .first()
      .evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(revealTransitionDuration).toMatch(/^0(\.01)?s|0\.00001s/);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("projects explorer, all 6 case studies without ownership labels, Loom walkthroughs, experience without education, privacy, ask, and 404", async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto(`${REVIEW_BASE}/projects`);
    await expect(page.locator("article h3")).toHaveText([
      "ParkExchange",
      "AdFlow",
      "CallFlow",
      "Wheelmate",
      "OpsFlow",
      "Trackify",
    ]);

    await page.getByRole("button", { name: "Applied AI", exact: true }).click();
    await expect(page.locator("article h3")).toHaveText([
      "ParkExchange",
      "AdFlow",
      "CallFlow",
      "OpsFlow",
    ]);

    for (const slug of PROJECT_SLUGS) {
      await page.goto(`${REVIEW_BASE}/projects/${slug}`);
      for (const anchor of REQUIRED_SECTION_ANCHORS) {
        await expect(page.locator(`section#${anchor}`)).toHaveCount(1);
      }
      await expect(page.locator("figure figcaption")).toBeVisible();
      const bodyText = await page.locator("main").innerText();
      expect(bodyText).not.toMatch(
        /owner-reported|owner-listed|owner reported|owner listed/i,
      );
    }

    // Exact Loom walkthroughs on OpsFlow and Trackify
    await page.goto(`${REVIEW_BASE}/projects/opsflow`);
    await expect(page.locator("section#walkthrough")).toBeVisible();
    await expect(
      page.locator("section#walkthrough a", { hasText: "Watch Demo" }),
    ).toHaveAttribute(
      "href",
      "https://www.loom.com/share/1e7ceb40204b40b6b2086c95da203930",
    );

    await page.goto(`${REVIEW_BASE}/projects/trackify`);
    await expect(page.locator("section#walkthrough")).toBeVisible();
    await expect(
      page.locator("section#walkthrough a", { hasText: "Watch Demo" }),
    ).toHaveAttribute(
      "href",
      "https://www.loom.com/share/9b658f77956c41ba998f4bd40f53f393",
    );

    // Experience page focuses strictly on professional experience (no education section)
    await page.goto(`${REVIEW_BASE}/experience`);
    for (const id of [
      "webgen-studio",
      "genscout",
      "gowithfund",
      "studio-365",
      "technology-trade",
      "edu-zone",
    ]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await expect(page.locator("#education-training")).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText(
      "B.Sc. Computer Engineering",
    );
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    // Privacy works; /ask is disabled/unavailable (404)
    await page.goto(`${REVIEW_BASE}/privacy`);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    const askRes = await request.get(`${REVIEW_BASE}/ask`);
    expect(askRes.status()).toBe(404);

    // Unknown slug returns 404
    const notFoundRes = await request.get(
      `${REVIEW_BASE}/projects/nonexistent-project`,
    );
    expect(notFoundRes.status()).toBe(404);
  });
});
