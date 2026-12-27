"use client";

import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties, type HTMLAttributes } from "react";
import { defaultTheme, resolveTheme, themeVariables, type Theme, type ThemeInput, type Mode, type ResolvedMode } from "./tokens.js";

export type ThemeContextValue = { theme: Theme; mode: Mode; resolvedMode: ResolvedMode };
const Context = createContext<ThemeContextValue | null>(null);
export type ThemeProviderProps = HTMLAttributes<HTMLDivElement> & { theme?: ThemeInput; mode?: Mode; initialMode?: ResolvedMode };

export function useTheme(): ThemeContextValue {
  return useContext(Context) ?? { theme: defaultTheme, mode: "light", resolvedMode: "light" };
}

export function ThemeProvider({ theme, mode, initialMode, style, children, ...props }: ThemeProviderProps) {
  const parent = useContext(Context);
  const [hostMode, setHostMode] = useState<ResolvedMode>(initialMode ?? "light");
  const [systemMode, setSystemMode] = useState<ResolvedMode>(initialMode ?? "light");
  const requested = mode ?? parent?.mode ?? hostMode;
  useEffect(() => {
    if (parent || mode) return;
    const update = () => setHostMode(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [parent, mode]);
  useEffect(() => {
    if (requested !== "system") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemMode(query.matches ? "dark" : "light");
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [requested]);
  const resolvedMode = requested === "system" ? systemMode : requested;
  const resolved = useMemo(() => resolveTheme(parent?.theme ?? defaultTheme, theme ?? {}), [parent?.theme, theme]);
  const value = useMemo(() => ({ theme: resolved, mode: requested, resolvedMode }), [resolved, requested, resolvedMode]);
  return <Context.Provider value={value}>
    <div {...props} data-theme={resolvedMode} style={{ ...themeVariables(resolved, resolvedMode), colorScheme: resolvedMode, color: "var(--color-text)", ...style } as CSSProperties}>{children}</div>
  </Context.Provider>;
}
