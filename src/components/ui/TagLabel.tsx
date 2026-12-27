"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { styled } from "styled-components";
import { SmallText } from "./Typography.js";
import { colorValue, radiusValue, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts, VisualProps } from "../../lib/tokens.js";

export type TagLabelPart = "root";
export type TagLabelProps = Omit<HTMLAttributes<HTMLElement>, "color"> & VisualProps & Parts<TagLabelPart> & { label: string };
const Label = styled(SmallText)<RuleProps & { $visual: VisualProps }>`
  display: inline-block;
  padding: var(--space-1) var(--space-3);
  color: ${({ $visual }) => $visual.color ? colorValue($visual.color) : "var(--color-text-muted)"};
  border-radius: ${({ $visual }) => radiusValue($visual.radius ?? "pill")};
  background: ${({ $visual }) => $visual.variant === "soft" ? "var(--color-accent-soft)" : "transparent"};
  border: var(--border-width) var(--border-style) ${({ $visual }) => $visual.variant === "outline" ? "var(--color-border)" : "transparent"};
  font-size: ${({ $visual }) => $visual.size === "lg" || $visual.size === "xl" ? "var(--font-size-base)" : $visual.size === "xs" ? "var(--font-size-xs)" : "var(--font-size-sm)"};
  ${themeRules}
`;
export default forwardRef<HTMLElement, TagLabelProps>(function TagLabel(instance, ref) {
  const { label, size, variant, color, radius, fullWidth, classNames, styles, ...props } = useDefaults("TagLabel", instance);
  const part = useParts("TagLabel", { classNames, styles })("root");
  return <Label {...props} {...part} {...rootPart(part, props)} ref={ref} $visual={{ size, variant, color, radius, fullWidth }}>{label}</Label>;
});
