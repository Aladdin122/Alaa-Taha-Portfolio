import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Phase 1 foundation browser verification", () => {
  test("desktop layout, zero console/hydration errors, theme persistence, and accessibility", async ({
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
    await page.goto("/");

    // Default theme is dark
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(
      page.getByRole("heading", { name: "Alaa Eldeen Ahmed Taha", level: 1 }),
    ).toBeVisible();

    // No horizontal overflow on desktop
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(desktopOverflow).toBe(false);

    // Keyboard navigation: Tab to skip link, verify focus and visibility
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();

    // Toggle theme to light and verify persistence across reload
    const toggle = page.getByRole("button", { name: /Switch to light theme/i });
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // Toggle back to dark
    await page.getByRole("button", { name: /Switch to dark theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Accessibility check in dark mode
    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);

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

    // MobileNav open, Escape close, and focus restoration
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
});
