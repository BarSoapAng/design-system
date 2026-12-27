"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ButtonRoot, ButtonPart } from "./Button.styles.js";
import { rootPart, useDefaults, useParts } from "../../lib/customization.js";
import type { Parts, VisualProps } from "../../lib/tokens.js";

export type ButtonPart = "root" | "leadingIcon" | "trailingIcon";
export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> & VisualProps & Parts<ButtonPart> & { loading?: boolean; leadingIcon?: ReactNode; trailingIcon?: ReactNode };
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(instance, ref) {
  const { size, variant, color, radius, fullWidth, loading, leadingIcon, trailingIcon, classNames, styles, children, ...props } = useDefaults("Button", instance);
  const part = useParts("Button", { classNames, styles });
  return <ButtonRoot type="button" {...props} {...part("root")} {...rootPart(part("root"), props)} ref={ref}
    $visual={{ size, variant, color, radius, fullWidth }} disabled={props.disabled || loading} aria-busy={loading || undefined} data-loading={loading || undefined}>
    {leadingIcon && <ButtonPart {...part("leadingIcon")} aria-hidden="true">{leadingIcon}</ButtonPart>}
    {children}
    {loading && <span role="status">Loading…</span>}
    {trailingIcon && <ButtonPart {...part("trailingIcon")} aria-hidden="true">{trailingIcon}</ButtonPart>}
  </ButtonRoot>;
});
export default Button;
