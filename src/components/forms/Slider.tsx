"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { styled } from "styled-components";
import { colorValue, focusRules, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Color, Parts } from "../../lib/tokens.js";

export type SliderPart = "root" | "track" | "thumb";
export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "color"> & Parts<SliderPart> & { color?: Color };
const Root = styled.input<RuleProps & { $color?: Color; $track?: React.CSSProperties; $thumb?: React.CSSProperties }>`
  appearance: none; background: transparent; height: var(--space-8); max-width: 100%;
  --slider-color: ${({ $color }) => colorValue($color)};
  &::-webkit-slider-runnable-track { height: var(--space-2); background: var(--color-border); border-radius: var(--radius-pill); ${({ $track }) => $track as never} }
  &::-moz-range-track { height: var(--space-2); background: var(--color-border); border-radius: var(--radius-pill); ${({ $track }) => $track as never} }
  &::-webkit-slider-thumb { appearance: none; width: var(--space-6); height: var(--space-6); margin-top: calc(-1 * var(--space-2)); background: var(--slider-color); border-radius: var(--radius-circle); border: 0; ${({ $thumb }) => $thumb as never} }
  &::-moz-range-thumb { width: var(--space-6); height: var(--space-6); background: var(--slider-color); border-radius: var(--radius-circle); border: 0; ${({ $thumb }) => $thumb as never} }
  ${focusRules} ${themeRules}
`;
export default forwardRef<HTMLInputElement, SliderProps>(function Slider(instance, ref) {
  const { color, classNames, styles, ...props } = useDefaults("Slider", instance);
  const part = useParts("Slider", { classNames, styles });
  return <Root {...props} {...part("root")} {...rootPart(part("root"), props)} type="range" ref={ref} $color={color}
    $track={{ ...part("track").$rules, ...styles?.track }} $thumb={{ ...part("thumb").$rules, ...styles?.thumb }} />;
});
