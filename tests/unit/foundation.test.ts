import { describe, expect, it } from "vitest";
import { GET as getHealth } from "@/app/api/health/route";
import { parseFoundationEnv } from "@/lib/env";
import {
  DEFAULT_THEME,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
  parseTheme,
  toggleThemeValue,
} from "@/lib/theme";

describe("Phase 1 foundation", () => {
  describe("theme helpers", () => {
    it("defaults to dark for missing or invalid values", () => {
      expect(DEFAULT_THEME).toBe("dark");
      expect(parseTheme(undefined)).toBe("dark");
      expect(parseTheme(null)).toBe("dark");
      expect(parseTheme("neon")).toBe("dark");
      expect(parseTheme("light")).toBe("light");
    });

    it("toggles cleanly between dark and light", () => {
      expect(toggleThemeValue("dark")).toBe("light");
      expect(toggleThemeValue("light")).toBe("dark");
    });

    it("embeds the matching storage key in the anti-flash script", () => {
      expect(THEME_INIT_SCRIPT).toContain(THEME_STORAGE_KEY);
      expect(THEME_INIT_SCRIPT).toContain("dataset.theme");
    });
  });

  describe("foundation environment config", () => {
    it("fails closed with safe defaults when variables are omitted", () => {
      const env = parseFoundationEnv({});
      expect(env).toEqual({
        SITE_URL: "http://localhost:3000",
        AI_MODE: "disabled",
        AI_PUBLIC_ENABLED: false,
      });
    });

    it("strips trailing slashes from SITE_URL and parses boolean flags", () => {
      const env = parseFoundationEnv({
        SITE_URL: "https://example.com/",
        AI_MODE: "mock",
        AI_PUBLIC_ENABLED: "true",
      });
      expect(env).toEqual({
        SITE_URL: "https://example.com",
        AI_MODE: "mock",
        AI_PUBLIC_ENABLED: true,
      });
    });

    it("rejects invalid AI_MODE values", () => {
      expect(() =>
        parseFoundationEnv({
          AI_MODE: "production-magic",
        }),
      ).toThrow();
    });
  });

  describe("GET /api/health", () => {
    it("returns non-sensitive liveness payload with no-store caching", async () => {
      const response = await getHealth();
      expect(response.status).toBe(200);
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      await expect(response.json()).resolves.toEqual({ status: "ok" });
    });
  });
});
