import type { CSSProperties } from "react";
import { colors, colorsDark } from "./colors.js";
import { font } from "./font.js";
import { spacing } from "./spacing.js";
import { radius } from "./radius.js";

export { colors, colorsDark } from "./colors.js";
export { font } from "./font.js";
export { spacing } from "./spacing.js";
export { radius } from "./radius.js";
export { mediaQuery } from "./media.js";

export type Mode = "light" | "dark" | "system";
export type ResolvedMode = Exclude<Mode, "system">;
export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type Variant = "solid" | "outline" | "soft" | "ghost" | "link";
export type Radius = "none" | "sm" | "md" | "lg" | "pill" | "circle" | (string & {});
export type Color = keyof Theme["colors"]["light"] | (string & {});
export type Parts<P extends string> = { classNames?: Partial<Record<P, string>>; styles?: Partial<Record<P, CSSProperties>> };
export type ComponentParts = {
  Button: "root" | "leadingIcon" | "trailingIcon";
  IconButton: "root" | "leadingIcon" | "trailingIcon";
  TagLabel: "root";
  Typography: "root";
  TextInput: "root" | "input" | "leadingAdornment" | "trailingAdornment";
  TextArea: "root";
  Field: "root" | "label" | "hint" | "error";
  ChoiceGroup: "root" | "legend" | "option" | "indicator" | "label" | "feedback";
  Slider: "root" | "track" | "thumb";
  ProgressBar: "root" | "track" | "fill";
  ThemeToggle: "root" | "icon";
  Dialog: "root" | "overlay" | "content";
};
export type ComponentName = keyof ComponentParts;
export type VisualProps = { size?: Size; variant?: Variant; color?: Color; radius?: Radius; fullWidth?: boolean };
type Defaults<K extends ComponentName> = K extends "Button" | "IconButton" ? VisualProps
  : K extends "TextInput" | "TextArea" ? Omit<VisualProps, "variant">
  : K extends "ChoiceGroup" ? { variant?: "standard" | "card"; orientation?: "horizontal" | "vertical"; gap?: string }
  : K extends "TagLabel" ? VisualProps
  : K extends "Typography" ? { size?: string; weight?: number; align?: CSSProperties["textAlign"] }
  : K extends "Dialog" ? { width?: string }
  : K extends "ThemeToggle" ? { size?: Size }
  : K extends "Slider" | "ProgressBar" ? { color?: Color }
  : Record<string, never>;
export type ComponentConfig = { [K in ComponentName]?: { defaultProps?: Defaults<K>; styles?: Partial<Record<ComponentParts[K], CSSProperties>> } };
export type Theme = {
  colors: Record<ResolvedMode, Record<keyof typeof colors | "success" | "warning" | "error" | "info" | "focus" | "disabled" | "selected" | "primaryActive" | "onAccent", string>>;
  fonts: { heading: string; body: string; mono: string };
  fontSizes: Record<keyof typeof font.size, string>;
  fontWeights: Record<keyof typeof font.weight, number>;
  lineHeights: Record<keyof typeof font.lineHeight, number>;
  letterSpacing: { normal: string; wide: string };
  spacing: Record<0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24, string>;
  radius: Record<"none" | "sm" | "md" | "lg" | "pill" | "circle", string>;
  shadows: { focus: string; dialog: string };
  borders: { width: string; style: string };
  motion: { duration: string; easing: string };
  components: ComponentConfig;
};
export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };
export type ThemeInput = DeepPartial<Theme>;

export const defaultTheme: Theme = {
  colors: {
    light: { ...colors, success: "#32633d", warning: "#805b14", error: "#a52b36", info: "#315d85", focus: colors.primary, disabled: colors.textMuted, selected: colors.primarySoft, primaryActive: colors.primaryHover, onAccent: "#ffffff" },
    dark: { ...colorsDark, success: "#9fcca5", warning: "#e9c477", error: "#f69da6", info: "#99c5ed", focus: colorsDark.primary, disabled: colorsDark.textMuted, selected: colorsDark.primarySoft, primaryActive: colorsDark.primaryHover, onAccent: colorsDark.background },
  },
  fonts: { heading: font.family.display, body: font.family.body, mono: font.family.mono },
  fontSizes: { ...font.size }, fontWeights: { ...font.weight }, lineHeights: { ...font.lineHeight },
  letterSpacing: { normal: "normal", wide: "0.1em" },
  spacing: { 0: spacing.none, 1: spacing.xxs, 2: spacing.xs, 3: spacing.sm, 4: spacing.md, 6: spacing.lg, 8: spacing.xl, 12: spacing["2xl"], 16: spacing["3xl"], 24: spacing["4xl"] },
  radius: { none: "0", sm: radius.small, md: radius.medium, lg: radius.large, pill: radius.pill, circle: radius.circle },
  shadows: { focus: "0 0 0 var(--space-1) var(--color-focus)", dialog: "0 1rem 3rem #00000040" },
  borders: { width: "1px", style: "solid" }, motion: { duration: "180ms", easing: "ease" }, components: {},
};

function merge<T>(base: T, input: DeepPartial<T>): T {
  const result = { ...base };
  for (const key of Object.keys(input) as (keyof T)[]) {
    const value = input[key];
    if (value === undefined) continue;
    result[key] = (value && typeof value === "object" && !Array.isArray(value)
      ? merge(base[key] ?? {} as T[keyof T], value as DeepPartial<T[keyof T]>) : value) as T[keyof T];
  }
  return result;
}

// Keep the original patch: a created theme must not reset omitted parent values.
const supplied = new WeakMap<Theme, ThemeInput>();
const automaticForegrounds = new WeakMap<Theme, Record<ResolvedMode, Set<"onPrimary" | "onAccent">>>();
export function getAutomaticForegrounds(theme: Theme, mode: ResolvedMode) {
  return automaticForegrounds.get(theme)?.[mode] ?? new Set<"onPrimary" | "onAccent">();
}
export function withResolvedForegrounds(theme: Theme, mode: ResolvedMode, colors: Partial<Theme["colors"]["light"]>): Theme {
  const result = { ...theme, colors: { ...theme.colors, [mode]: { ...theme.colors[mode], ...colors } } };
  automaticForegrounds.set(result, { light: new Set(getAutomaticForegrounds(theme, "light")), dark: new Set(getAutomaticForegrounds(theme, "dark")) });
  return result;
}
export function createTheme(input: ThemeInput = {}): Theme {
  const theme = resolveTheme(defaultTheme, input);
  supplied.set(theme, input);
  return theme;
}

export function colorForeground(color: string): string | undefined {
  const normalized = /^#[\da-f]{3}$/i.test(color) ? `#${[...color.slice(1)].map((c) => c + c).join("")}` : color;
  const match = /^#([\da-f]{6})$/i.exec(normalized);
  const rgbMatch = /^rgba?\(\s*(\d+(?:\.\d+)?)[,\s]+(\d+(?:\.\d+)?)[,\s]+(\d+(?:\.\d+)?)/i.exec(color);
  if (!match && !rgbMatch) return undefined;
  const rgb = (match ? [0, 2, 4].map((i) => parseInt(match[1].slice(i, i + 2), 16) / 255) : rgbMatch!.slice(1, 4).map((v) => Number(v) / 255))
    .map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.179 ? "#000000" : "#ffffff";
}

export function resolveTheme(parent: Theme, theme: ThemeInput): Theme {
  const input = supplied.get(theme as Theme) ?? theme;
  const result = merge(parent, input);
  const automatic = { light: new Set(getAutomaticForegrounds(parent, "light")), dark: new Set(getAutomaticForegrounds(parent, "dark")) };
  for (const mode of ["light", "dark"] as const) {
    const patch = input.colors?.[mode];
    if (patch?.onPrimary) automatic[mode].delete("onPrimary");
    if (patch?.onAccent) automatic[mode].delete("onAccent");
    for (const role of ["primary", "accent"] as const) {
      if (!patch?.[role] || patch[role] === parent.colors[mode][role]) continue;
      const color = patch[role];
      const roles = result.colors[mode];
      const on = role === "primary" ? "onPrimary" : "onAccent";
      if (!patch[on]) {
        roles[on] = colorForeground(color) ?? `var(--color-text)`;
        if (!colorForeground(color)) automatic[mode].add(on);
        else automatic[mode].delete(on);
      }
      if (!patch[`${role}Hover`]) roles[`${role}Hover`] = `color-mix(in srgb, ${color}, ${mode === "light" ? "black" : "white"} 20%)`;
      if (!patch[`${role}Soft`]) roles[`${role}Soft`] = `color-mix(in srgb, ${color} 16%, ${roles.background})`;
      if (role === "primary") {
        if (!patch.primaryActive) roles.primaryActive = `color-mix(in srgb, ${color}, ${mode === "light" ? "black" : "white"} 30%)`;
        if (!patch.focus) roles.focus = color;
        if (!patch.selected) roles.selected = roles.primarySoft;
      }
    }
  }
  automaticForegrounds.set(result, automatic);
  return result;
}

export function themeVariables(theme: Theme, mode: ResolvedMode): Record<string, string | number> {
  const vars: Record<string, string | number> = {};
  const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const group = (prefix: string, values: Record<string, string | number>) => {
    for (const [key, value] of Object.entries(values)) vars[`--${prefix}-${kebab(key)}`] = value;
  };
  group("color", theme.colors[mode]);
  group("font", { display: theme.fonts.heading, ...theme.fonts });
  group("font-size", theme.fontSizes); group("font-weight", theme.fontWeights);
  group("line-height", theme.lineHeights); group("letter-spacing", theme.letterSpacing);
  group("space", theme.spacing);
  group("radius", { ...theme.radius, small: theme.radius.sm, medium: theme.radius.md, large: theme.radius.lg });
  group("shadow", theme.shadows); group("border", theme.borders); group("motion", theme.motion);
  return vars;
}
