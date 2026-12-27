"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes } from "react";
import { colorForeground, defaultTheme, getAutomaticForegrounds, resolveTheme, themeVariables, withResolvedForegrounds, type Theme, type ThemeInput, type Mode, type ResolvedMode } from "./tokens.js";

export type ThemeContextValue = { theme: Theme; mode: Mode; resolvedMode: ResolvedMode };
const Context = createContext<ThemeContextValue | null>(null);
export type ThemeProviderProps = HTMLAttributes<HTMLDivElement> & { theme?: ThemeInput; mode?: Mode; initialMode?: ResolvedMode };

export function useTheme(): ThemeContextValue {
  return useContext(Context) ?? { theme: defaultTheme, mode: "light", resolvedMode: "light" };
}

export function ThemeProvider({ theme, mode, initialMode, style, children, ...props }: ThemeProviderProps) {
  const parent = useContext(Context);
  const scope = useRef<HTMLDivElement | null>(null);
  const [foregrounds, setForegrounds] = useState<{ theme: Theme; mode: ResolvedMode; colors: Partial<Theme["colors"]["light"]> }>();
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
  const resolvedMode = requested === "system" ? (!mode && parent ? parent.resolvedMode : systemMode) : requested;
  const resolved = useMemo(() => resolveTheme(parent?.theme ?? defaultTheme, theme ?? {}), [parent?.theme, theme]);
  useEffect(() => {
    if (!scope.current || !getAutomaticForegrounds(resolved, resolvedMode).size) return;
    const probe = document.createElement("span");
    probe.hidden = true;
    scope.current.append(probe);
    const colors: Partial<Theme["colors"]["light"]> = {};
    for (const on of getAutomaticForegrounds(resolved, resolvedMode)) {
      probe.style.color = resolved.colors[resolvedMode][on === "onPrimary" ? "primary" : "accent"];
      const computed = getComputedStyle(probe).color;
      let foreground = colorForeground(computed);
      if (!foreground && !computed.includes("var(")) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d");
        if (context) {
          context.fillStyle = computed; context.fillRect(0, 0, 1, 1);
          const pixel = context.getImageData(0, 0, 1, 1).data;
          foreground = colorForeground(`rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`);
        }
      }
      if (foreground) colors[on] = foreground;
    }
    probe.remove();
    setForegrounds({ theme: resolved, mode: resolvedMode, colors });
  }, [resolved, resolvedMode, style]);
  const effective = useMemo(() => foregrounds?.theme === resolved && foregrounds.mode === resolvedMode
    ? withResolvedForegrounds(resolved, resolvedMode, foregrounds.colors) : resolved, [resolved, resolvedMode, foregrounds]);
  const value = useMemo(() => ({ theme: effective, mode: requested, resolvedMode }), [effective, requested, resolvedMode]);
  return <Context.Provider value={value}>
    <div {...props} ref={scope} data-theme={resolvedMode} style={{ ...themeVariables(effective, resolvedMode), colorScheme: resolvedMode, color: "var(--color-text)", ...style } as CSSProperties}>{children}</div>
  </Context.Provider>;
}
