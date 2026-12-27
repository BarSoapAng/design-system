"use client";

import { forwardRef, useEffect, useRef, type DialogHTMLAttributes } from "react";
import { createPortal } from "react-dom";
import { styled } from "styled-components";
import { useTheme } from "../../lib/ThemeProvider.js";
import { themeVariables, type Parts } from "../../lib/tokens.js";
import { controlRules, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";

export type DialogPart = "root" | "overlay" | "content";
export type DialogProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, "open"> & Parts<DialogPart> & { open: boolean; onClose: () => void; width?: string };
const Root = styled.dialog<RuleProps & { $width: string }>`
  ${controlRules} padding: 0; width: ${({ $width }) => $width}; max-width: calc(100vw - var(--space-8)); max-height: calc(100dvh - var(--space-8));
  border-radius: var(--radius-large); box-shadow: var(--shadow-dialog);
  ${themeRules}
`;
const Overlay = styled.div<RuleProps>`position: fixed; inset: 0; background: color-mix(in srgb, var(--color-background) 70%, transparent); ${themeRules}`;
const Content = styled.div<RuleProps>`position: relative; padding: var(--space-6); ${themeRules}`;
export default forwardRef<HTMLDialogElement, DialogProps>(function Dialog(instance, ref) {
  const { open, onClose, width = "36rem", children, classNames, styles, ...props } = useDefaults("Dialog", instance);
  const { theme, resolvedMode } = useTheme();
  const local = useRef<HTMLDialogElement | null>(null);
  const part = useParts("Dialog", { classNames, styles });
  useEffect(() => {
    const dialog = local.current;
    if (!dialog || !open) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => { dialog.close(); previous?.focus(); };
  }, [open]);
  if (typeof document === "undefined") return null;
  return createPortal(<Root {...props} {...part("root")} {...rootPart(part("root"), props)} $width={width}
    data-theme={resolvedMode} style={{ ...themeVariables(theme, resolvedMode), colorScheme: resolvedMode, ...part("root").style, ...props.style } as React.CSSProperties}
    ref={(node) => { local.current = node; if (typeof ref === "function") ref(node); else if (ref) ref.current = node; }}
    onCancel={(event) => { props.onCancel?.(event); if (!event.defaultPrevented) { event.preventDefault(); onClose(); } }}
    onClose={() => { if (open) onClose(); }}>
    <Overlay {...part("overlay")} aria-hidden="true" onClick={onClose} />
    <Content {...part("content")}>{children}</Content>
  </Root>, document.body);
});
