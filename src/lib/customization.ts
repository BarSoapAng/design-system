"use client";

import type { CSSProperties } from "react";
import { css, type CSSObject } from "styled-components";
import { useTheme } from "./ThemeProvider.js";
import { colorForeground, type Color, type ComponentName, type ComponentParts, type Parts, type Radius } from "./tokens.js";

export function useDefaults<K extends ComponentName, P>(name: K, props: P): P {
  const { theme } = useTheme();
  return { ...theme.components[name]?.defaultProps, ...Object.fromEntries(Object.entries(props as object).filter(([, value]) => value !== undefined)) } as P;
}

export function useParts<K extends ComponentName>(name: K, props: Parts<ComponentParts[K]>) {
  const { theme } = useTheme();
  return (part: ComponentParts[K]) => ({
    className: props.classNames?.[part],
    style: props.styles?.[part],
    $rules: (theme.components[name]?.styles as Partial<Record<ComponentParts[K], CSSProperties>> | undefined)?.[part],
  });
}

export type RuleProps = { $rules?: CSSProperties };
export const themeRules = css<RuleProps>`${({ $rules }) => $rules as CSSObject}`;
export const focusRules = css`
  &:focus-visible { outline: var(--border-width) var(--border-style) var(--color-focus); outline-offset: var(--space-1); box-shadow: var(--shadow-focus); }
  &:disabled, &[aria-disabled="true"] { color: var(--color-disabled); cursor: not-allowed; }
  @media (prefers-reduced-motion: reduce) { transition: none; animation: none; }
`;
export const controlRules = css`
  box-sizing: border-box;
  min-width: 0;
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-normal);
  border: var(--border-width) var(--border-style) var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  transition: background-color var(--motion-duration) var(--motion-easing);
  ${focusRules}
`;
export function colorValue(color: Color = "primary") {
  return /^[a-zA-Z]+$/.test(color) && ["background", "surface", "surfaceMuted", "primary", "primaryHover", "primarySoft", "onPrimary", "text", "textMuted", "border", "accent", "accentHover", "accentSoft", "wood", "success", "warning", "error", "info", "focus", "disabled", "selected", "primaryActive", "onAccent"].includes(color)
    ? `var(--color-${color.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)})` : color;
}
export function radiusValue(radius: Radius = "md") {
  return ["none", "sm", "md", "lg", "pill", "circle"].includes(radius) ? `var(--radius-${radius})` : radius;
}
export function useColorForeground(color: Color = "primary") {
  const { theme, resolvedMode } = useTheme();
  if (color === "primary") return "var(--color-on-primary)";
  if (color === "accent") return "var(--color-on-accent)";
  return colorForeground(theme.colors[resolvedMode][color as keyof typeof theme.colors.light] ?? color) ?? "var(--color-text)";
}
export function rootPart<P extends { className?: string; style?: CSSProperties }>(part: { className?: string; style?: CSSProperties }, props: P): { className?: string; style: CSSProperties } {
  return { className: [part.className, props.className].filter(Boolean).join(" ") || undefined, style: { ...part.style, ...props.style } };
}
