"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { styled } from "styled-components";
import { colorValue, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Color, Parts } from "../../lib/tokens.js";

export type ProgressBarPart = "root" | "track" | "fill";
export type ProgressBarProps = HTMLAttributes<HTMLDivElement> & Parts<ProgressBarPart> & { value: number; max?: number; color?: Color };
const Root = styled.div<RuleProps>`${themeRules}`;
const Track = styled.div<RuleProps>`height: var(--space-2); background: var(--color-surface-muted); border-radius: var(--radius-pill); overflow: hidden; ${themeRules}`;
const Fill = styled.div<RuleProps & { $value: number; $color?: Color }>`height: 100%; width: ${({ $value }) => $value}%; background: ${({ $color }) => colorValue($color)}; border-radius: inherit; ${themeRules}`;
export default forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(instance, ref) {
  const { value, max = 100, color, classNames, styles, ...props } = useDefaults("ProgressBar", instance);
  const part = useParts("ProgressBar", { classNames, styles });
  const maximum = Number.isFinite(max) && max > 0 ? max : 100;
  const current = Math.min(maximum, Math.max(0, Number.isFinite(value) ? value : 0));
  return <Root {...props} {...part("root")} {...rootPart(part("root"), props)} role="progressbar" aria-valuemin={0} aria-valuemax={maximum} aria-valuenow={current} ref={ref}>
    <Track {...part("track")}><Fill {...part("fill")} $value={current / maximum * 100} $color={color} /></Track>
  </Root>;
});
