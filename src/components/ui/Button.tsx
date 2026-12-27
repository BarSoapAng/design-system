"use client";

import { forwardRef, type ForwardedRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ButtonRoot, ButtonPart } from "./Button.styles.js";
import { rootPart, useColorForeground, useDefaults, useParts } from "../../lib/customization.js";
import type { Parts, VisualProps } from "../../lib/tokens.js";

export type ButtonPart = "root" | "leadingIcon" | "trailingIcon";
export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> & VisualProps & Parts<ButtonPart> & { loading?: boolean; leadingIcon?: ReactNode; trailingIcon?: ReactNode };
export function useButton(instance: ButtonProps, ref: ForwardedRef<HTMLButtonElement>, name: "Button" | "IconButton") {
  const { size, variant, color, radius, fullWidth, loading, leadingIcon, trailingIcon, classNames, styles, children, ...props } = useDefaults(name, instance);
  const part = useParts(name, { classNames, styles });
  const foreground = useColorForeground(color);
  return <ButtonRoot type="button" {...props} {...part("root")} {...rootPart(part("root"), props)} ref={ref}
    $visual={{ size, variant: variant ?? (name === "IconButton" ? "ghost" : "solid"), color, radius: radius ?? (name === "IconButton" ? "circle" : "md"), fullWidth }} $icon={name === "IconButton"} $foreground={foreground} disabled={props.disabled || loading} aria-busy={loading || undefined} data-loading={loading || undefined}>
    {leadingIcon && <ButtonPart {...part("leadingIcon")} aria-hidden="true">{leadingIcon}</ButtonPart>}
    {children}
    {loading && <span role="status">Loading…</span>}
    {trailingIcon && <ButtonPart {...part("trailingIcon")} aria-hidden="true">{trailingIcon}</ButtonPart>}
  </ButtonRoot>;
}
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(instance, ref) { return useButton(instance, ref, "Button"); });
export default Button;
