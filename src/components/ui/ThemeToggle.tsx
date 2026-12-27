"use client";

import { forwardRef, type ReactNode } from "react";
import { styled } from "styled-components";
import IconButton from "./IconButton.js";
import { useTheme } from "../../lib/ThemeProvider.js";
import { rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts, ResolvedMode, Size } from "../../lib/tokens.js";

export type ThemeTogglePart = "root" | "icon";
export type ThemeToggleProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & Parts<ThemeTogglePart> & {
  onModeChange: (mode: ResolvedMode) => void; lightIcon?: ReactNode; darkIcon?: ReactNode; size?: Size;
};
const Root = styled(IconButton)<RuleProps>`${themeRules}`;
const Icon = styled.span<RuleProps>`${themeRules}`;
export default forwardRef<HTMLButtonElement, ThemeToggleProps>(function ThemeToggle(instance, ref) {
  const { onModeChange, lightIcon = "☀", darkIcon = "☾", size, classNames, styles, onClick, ...props } = useDefaults("ThemeToggle", instance);
  const { resolvedMode } = useTheme();
  const part = useParts("ThemeToggle", { classNames, styles });
  return <Root aria-label="Dark mode" aria-pressed={resolvedMode === "dark"} {...props} {...part("root")} {...rootPart(part("root"), props)} ref={ref} size={size}
    onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) onModeChange(resolvedMode === "light" ? "dark" : "light"); }}>
    <Icon {...part("icon")} aria-hidden="true">{resolvedMode === "light" ? lightIcon : darkIcon}</Icon>
  </Root>;
});
