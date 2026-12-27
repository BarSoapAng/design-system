"use client";

import { forwardRef, useEffect, useLayoutEffect, useRef, useState, type InputHTMLAttributes } from "react";
import { styled } from "styled-components";
import { colorValue, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Color, Parts } from "../../lib/tokens.js";

export type SliderPart = "root" | "track" | "thumb";
export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "color"> & Parts<SliderPart> & { color?: Color };
const Root = styled.div<RuleProps & { $color?: Color }>`
  position: relative; display: inline-flex; align-items: center; width: 100%; min-width: 0; height: var(--space-8);
  --slider-color: ${({ $color }) => colorValue($color)};
  &:has(input:focus-visible) { outline: var(--border-width) var(--border-style) var(--color-focus); outline-offset: var(--space-1); }
  &:has(input:disabled) { --slider-color: var(--color-disabled); }
  ${themeRules}
`;
const Track = styled.div<RuleProps>`position: relative; width: 100%; height: var(--space-2); background: var(--color-border); border-radius: var(--radius-pill); ${themeRules}`;
const Thumb = styled.div<RuleProps & { $percent: number }>`
  position: absolute; top: 50%; inset-inline-start: ${({ $percent }) => $percent}%; transform: translate(-50%, -50%);
  &:dir(rtl) { transform: translate(50%, -50%); }
  width: var(--space-6); height: var(--space-6); background: var(--slider-color); border-radius: var(--radius-circle); ${themeRules}
`;
const Input = styled.input`position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; &:disabled { cursor: not-allowed; }`;
export default forwardRef<HTMLInputElement, SliderProps>(function Slider(instance, ref) {
  const { color, classNames, styles, className, style, onChange, ...props } = useDefaults("Slider", instance);
  const local = useRef<HTMLInputElement | null>(null);
  const [internal, setInternal] = useState(props.defaultValue ?? (Number(props.min ?? 0) + Number(props.max ?? 100)) / 2);
  useLayoutEffect(() => { if (local.current) setInternal(local.current.value); }, [props.min, props.max, props.step, props.defaultValue]);
  useEffect(() => {
    const form = local.current?.form;
    const reset = () => queueMicrotask(() => { if (local.current) setInternal(local.current.value); });
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);
  const part = useParts("Slider", { classNames, styles });
  const min = Number(props.min ?? 0);
  const max = Number(props.max ?? 100);
  const percent = max > min ? Math.min(100, Math.max(0, (Number(props.value ?? internal) - min) / (max - min) * 100)) : 0;
  return <Root {...part("root")} {...rootPart(part("root"), { className, style })} $color={color}>
    <Track {...part("track")} aria-hidden="true"><Thumb {...part("thumb")} $percent={percent} /></Track>
    <Input {...props} type="range" ref={(node) => { local.current = node; if (typeof ref === "function") ref(node); else if (ref) ref.current = node; }} onChange={(event) => { setInternal(event.currentTarget.value); onChange?.(event); }} />
  </Root>;
});
