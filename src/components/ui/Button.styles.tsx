"use client";

import { styled } from "styled-components";
import { colorValue, controlRules, radiusValue, themeRules, type RuleProps } from "../../lib/customization.js";
import type { VisualProps } from "../../lib/tokens.js";

export const ButtonRoot = styled.button<RuleProps & { $visual: VisualProps; $foreground: string; $icon: boolean }>`
  ${controlRules}
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  text-decoration: none;
  width: ${({ $visual }) => $visual.fullWidth ? "100%" : undefined};
  padding: ${({ $visual }) => ({ xs: "var(--space-1) var(--space-2)", sm: "var(--space-2) var(--space-3)", md: "var(--space-3) var(--space-6)", lg: "var(--space-4) var(--space-8)", xl: "var(--space-6) var(--space-12)" })[$visual.size ?? "md"]};
  ${({ $icon, $visual }) => $icon && `aspect-ratio: 1; padding: var(--space-${({ xs: 1, sm: 2, md: 3, lg: 4, xl: 6 })[$visual.size ?? "md"]});`}
  border-radius: ${({ $visual }) => radiusValue($visual.radius)};
  --control-color: ${({ $visual }) => colorValue($visual.color)};
  background: ${({ $visual }) => $visual.variant === "outline" || $visual.variant === "ghost" || $visual.variant === "link" ? "transparent" : $visual.variant === "soft" ? "color-mix(in srgb, var(--control-color) 16%, var(--color-surface))" : "var(--control-color)"};
  border-color: ${({ $visual }) => $visual.variant === "ghost" || $visual.variant === "link" ? "transparent" : "var(--control-color)"};
  color: ${({ $visual, $foreground }) => !$visual.variant || $visual.variant === "solid" ? $foreground : "var(--control-color)"};
  ${({ $visual }) => $visual.variant === "link" && "text-decoration: underline;"}
  &:hover:not(:disabled):not([aria-disabled="true"]) {
    background: ${({ $visual }) => !$visual.variant || $visual.variant === "solid" ? (!$visual.color || $visual.color === "primary" ? "var(--color-primary-hover)" : $visual.color === "accent" ? "var(--color-accent-hover)" : "var(--control-color)") : "color-mix(in srgb, var(--control-color) 16%, var(--color-surface))"};
  }
  &:active:not(:disabled) { background: ${({ $visual }) => !$visual.color || $visual.color === "primary" ? "var(--color-primary-active)" : $visual.color === "accent" ? "var(--color-accent-hover)" : "var(--control-color)"}; color: ${({ $foreground }) => $foreground}; }
  ${themeRules}
`;
export const ButtonPart = styled.span<RuleProps>`${themeRules}`;
