"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { styled } from "styled-components";
import { SmallText } from "./Typography.js";
import { colorValue, radiusValue, rootPart, themeRules, useColorForeground, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts, VisualProps } from "../../lib/tokens.js";

export type TagLabelPart = "root";
export type TagLabelProps = Omit<HTMLAttributes<HTMLElement>, "color"> & VisualProps & Parts<TagLabelPart> & { label: string };
const Label = styled(SmallText)<RuleProps & { $visual: VisualProps; $foreground: string }>`
  display: inline-block;
  padding: var(--space-1) var(--space-3);
  color: ${({ $visual, $foreground }) => $visual.variant === "solid" ? $foreground : $visual.color ? colorValue($visual.color) : "var(--color-text-muted)"};
  width: ${({ $visual }) => $visual.fullWidth ? "100%" : undefined};
  box-sizing: border-box;
  border-radius: ${({ $visual }) => radiusValue($visual.radius ?? "pill")};
  background: ${({ $visual }) => $visual.variant === "solid" ? colorValue($visual.color ?? "accent") : $visual.variant === "soft" ? "var(--color-accent-soft)" : "transparent"};
  text-decoration: ${({ $visual }) => $visual.variant === "link" ? "underline" : undefined};
  border: var(--border-width) var(--border-style) ${({ $visual }) => $visual.variant === "outline" ? "var(--color-border)" : "transparent"};
  font-size: ${({ $visual }) => `var(--font-size-${({ xs: "xs", sm: "sm", md: "base", lg: "lg", xl: "xl" })[$visual.size ?? "sm"]})`};
  ${themeRules}
`;
export default forwardRef<HTMLElement, TagLabelProps>(function TagLabel(instance, ref) {
  const { label, size, variant, color, radius, fullWidth, classNames, styles, ...props } = useDefaults("TagLabel", instance);
  const part = useParts("TagLabel", { classNames, styles })("root");
  const foreground = useColorForeground(color ?? "accent");
  return <Label {...props} {...part} {...rootPart(part, props)} ref={ref} $visual={{ size, variant, color, radius, fullWidth }} $foreground={foreground}>{label}</Label>;
});
