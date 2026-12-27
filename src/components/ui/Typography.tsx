"use client";

import { createElement, forwardRef, type CSSProperties, type HTMLAttributes, type ElementType } from "react";
import { styled } from "styled-components";
import { mediaQuery } from "../../lib/media.js";
import { rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts } from "../../lib/tokens.js";

export type TypographyPart = "root";
export type TypographyProps = HTMLAttributes<HTMLElement> & Parts<TypographyPart> & {
  as?: ElementType; size?: string; weight?: number; align?: CSSProperties["textAlign"];
};
const TextRoot = styled.span<RuleProps & { $heading: boolean; $paragraph: boolean; $size: string; $responsiveSize?: string; $weight?: number; $align?: CSSProperties["textAlign"] }>`
  font-family: ${({ $heading }) => $heading ? "var(--font-display)" : "var(--font-body)"};
  font-size: ${({ $size }) => $size};
  font-weight: ${({ $heading, $weight }) => $weight ?? ($heading ? "var(--font-weight-bold)" : "var(--font-weight-regular)")};
  line-height: ${({ $heading }) => $heading ? "var(--line-height-tight)" : "var(--line-height-normal)"};
  letter-spacing: var(--letter-spacing-normal);
  text-align: ${({ $align }) => $align};
  ${({ $heading }) => $heading && "color: var(--color-primary-hover); text-wrap: balance;"}
  margin-block: 0 ${({ $heading, $paragraph }) => $heading ? "var(--space-3)" : $paragraph ? "var(--space-4)" : "0"};
  @media ${mediaQuery.smallTablet} {
    font-size: ${({ $responsiveSize }) => $responsiveSize};
  }
  ${themeRules}
`;
function primitive(element: string, size: string, heading = false) {
  return forwardRef<HTMLElement, TypographyProps>(function Typography(instance, ref) {
    const { as, size: customSize, weight, align, classNames, styles, ...props } = useDefaults("Typography", instance);
    const part = useParts("Typography", { classNames, styles })("root");
    return createElement(TextRoot, { ...props, ...part, ...rootPart(part, props), as: as ?? element, ref,
      $heading: heading, $paragraph: element === "p", $responsiveSize: heading && !customSize ? `var(--font-size-${size === "3xl" ? "2xl" : size === "2xl" ? "xl" : "lg"})` : undefined,
      $size: customSize ? (customSize in { xs: 1, sm: 1, base: 1, lg: 1, xl: 1, "2xl": 1, "3xl": 1 } ? `var(--font-size-${customSize})` : customSize) : `var(--font-size-${size})`, $weight: weight, $align: align });
  });
}
export const Heading1 = primitive("h1", "3xl", true);
export const Heading2 = primitive("h2", "2xl", true);
export const Heading3 = primitive("h3", "xl", true);
export const Body = primitive("p", "base");
export const SmallText = primitive("span", "sm");
export const Caption = primitive("span", "xs");
