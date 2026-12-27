"use client";

import { forwardRef, useLayoutEffect, useRef, type TextareaHTMLAttributes, type CSSProperties } from "react";
import { styled } from "styled-components";
import { controlRules, radiusValue, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts, VisualProps } from "../../lib/tokens.js";

export type TextAreaPart = "root";
export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "color"> & Omit<VisualProps, "variant"> & Parts<TextAreaPart> & { autosize?: boolean; resize?: CSSProperties["resize"] };
const Root = styled.textarea<RuleProps & { $visual: VisualProps; $resize?: CSSProperties["resize"] }>`
  ${controlRules} padding: var(--space-3);
  width: ${({ $visual }) => $visual.fullWidth ? "100%" : undefined};
  border-radius: ${({ $visual }) => radiusValue($visual.radius)};
  resize: ${({ $resize }) => $resize ?? "vertical"};
  &[aria-invalid="true"] { border-color: var(--color-error); }
  ${themeRules}
`;
export default forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(instance, ref) {
  const { size, color, radius, fullWidth, autosize, resize, classNames, styles, onInput, ...props } = useDefaults("TextArea", instance);
  const local = useRef<HTMLTextAreaElement | null>(null);
  const fit = () => {
    if (autosize && local.current) { local.current.style.height = "auto"; local.current.style.height = `${local.current.scrollHeight}px`; }
  };
  useLayoutEffect(fit, [autosize, props.value, props.defaultValue]);
  const part = useParts("TextArea", { classNames, styles })("root");
  return <Root {...props} {...part} {...rootPart(part, props)} $visual={{ size, color, radius, fullWidth }} $resize={autosize ? "none" : resize}
    ref={(node) => { local.current = node; if (typeof ref === "function") ref(node); else if (ref) ref.current = node; }}
    onInput={(event) => { fit(); onInput?.(event); }} />;
});
