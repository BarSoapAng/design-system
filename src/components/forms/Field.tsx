"use client";

import { forwardRef, useId, type HTMLAttributes, type ReactNode } from "react";
import { styled } from "styled-components";
import { rootPart, themeRules, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts } from "../../lib/tokens.js";

export type FieldPart = "root" | "label" | "hint" | "error";
export type FieldControlProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: true };
export type FieldProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & Parts<FieldPart> & {
  label: string; hint?: ReactNode; error?: ReactNode; id?: string; children: (props: FieldControlProps) => ReactNode;
};
const Root = styled.div<RuleProps>`display: grid; gap: var(--space-2); font-family: var(--font-body); ${themeRules}`;
const Label = styled.label<RuleProps>`font-weight: var(--font-weight-bold); ${themeRules}`;
const Hint = styled.span<RuleProps>`font-size: var(--font-size-sm); color: var(--color-text-muted); ${themeRules}`;
const ErrorText = styled(Hint)`color: var(--color-error);`;
export default forwardRef<HTMLDivElement, FieldProps>(function Field({ label, hint, error, id, children, classNames, styles, ...props }, ref) {
  const generated = useId();
  const controlId = id ?? generated;
  const part = useParts("Field", { classNames, styles });
  const described = [hint && `${controlId}-hint`, error && `${controlId}-error`].filter(Boolean).join(" ") || undefined;
  return <Root {...props} {...part("root")} {...rootPart(part("root"), props)} ref={ref}>
    <Label {...part("label")} htmlFor={controlId}>{label}</Label>
    {children({ id: controlId, "aria-describedby": described, "aria-invalid": error ? true : undefined })}
    {hint && <Hint {...part("hint")} id={`${controlId}-hint`}>{hint}</Hint>}
    {error && <ErrorText {...part("error")} id={`${controlId}-error`} role="alert">{error}</ErrorText>}
  </Root>;
});
