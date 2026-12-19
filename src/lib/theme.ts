export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "aethera-theme";

export function isThemePreference(v: unknown): v is ThemePreference {
  return v === "light" || v === "dark" || v === "system";
}

let memoryPreference: ThemePreference | null = null;

export function readThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "dark";
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemePreference(v)) return v;
  } catch {}
  return memoryPreference ?? "dark";
}

export function writeThemePreference(pref: ThemePreference): void {
  memoryPreference = pref;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, pref);
    } catch {}
  }
}

export function systemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  try {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export function resolveTheme(pref: ThemePreference): ResolvedTheme {
  return pref === "system" ? systemTheme() : pref;
}

export function applyTheme(theme: ResolvedTheme): void {
  if (typeof document === "undefined") return;
  const el = document.documentElement;
  el.setAttribute("data-theme", theme);
  el.style.colorScheme = theme;
}

export const THEME_INIT_SCRIPT = `(function(){var t="dark";try{var p=localStorage.getItem("${THEME_STORAGE_KEY}");if(p==="light"||p==="dark"){t=p}else if(p==="system"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}}catch(e){}var d=document.documentElement;d.setAttribute("data-theme",t);d.style.colorScheme=t})();`;
