"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { styled } from "styled-components";
import { controlRules, radiusValue, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts, VisualProps } from "../../lib/tokens.js";

export type TextInputPart = "root" | "input" | "leadingAdornment" | "trailingAdornment";
export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "color"> & Omit<VisualProps, "variant"> & Parts<TextInputPart> & {
  htmlSize?: number; leadingAdornment?: ReactNode; trailingAdornment?: ReactNode;
};
const Root = styled.div<RuleProps & { $visual: VisualProps }>`
  ${controlRules} display: inline-flex; align-items: center; gap: var(--space-2);
  width: ${({ $visual }) => $visual.fullWidth ? "100%" : undefined};
  border-radius: ${({ $visual }) => radiusValue($visual.radius)};
  border-color: ${({ $visual }) => $visual.color ? `var(--input-color)` : "var(--color-border)"};
  &:focus-within { border-color: var(--color-focus); }
  &:has([aria-invalid="true"]) { border-color: var(--color-error); }
  ${themeRules}
`;
const Input = styled.input<RuleProps & { $size: string }>`
  ${controlRules} width: 100%; border: 0; border-radius: inherit; background: transparent;
  padding: ${({ $size }) => $size === "xs" || $size === "sm" ? "var(--space-2)" : $size === "lg" || $size === "xl" ? "var(--space-4)" : "var(--space-3)"};
  ${themeRules}
`;
const Adornment = styled.span<RuleProps>`display: inline-flex; margin-inline: var(--space-2); ${themeRules}`;
export default forwardRef<HTMLInputElement, TextInputProps>(function TextInput(instance, ref) {
  const { size = "md", color, radius, fullWidth, htmlSize, leadingAdornment, trailingAdornment, classNames, styles, className, style, ...props } = useDefaults("TextInput", instance);
  const part = useParts("TextInput", { classNames, styles });
  return <Root {...part("root")} {...rootPart(part("root"), { className, style })} $visual={{ size, color, radius, fullWidth }}>
    {leadingAdornment && <Adornment {...part("leadingAdornment")}>{leadingAdornment}</Adornment>}
    <Input {...props} {...part("input")} size={htmlSize} ref={ref} $size={size} />
    {trailingAdornment && <Adornment {...part("trailingAdornment")}>{trailingAdornment}</Adornment>}
  </Root>;
});
