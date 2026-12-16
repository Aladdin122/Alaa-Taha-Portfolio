export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "alaa-portfolio-theme";
export const DEFAULT_THEME: Theme = "dark";

/**
 * Validates and normalizes an untrusted theme string to a supported Theme.
 */
export function parseTheme(value: unknown): Theme {
  return value === "light" ? "light" : DEFAULT_THEME;
}

/**
 * Returns the opposite theme for toggling.
 */
export function toggleThemeValue(current: Theme): Theme {
  return current === "dark" ? "light" : "dark";
}

/**
 * Minimal synchronous inline script executed in <head> before paint to prevent
 * initial theme flash without introducing hydration mismatches.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(
  THEME_STORAGE_KEY,
)};var t=localStorage.getItem(k)==="light"?"light":"dark";var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;}catch(e){}})();`;
