"use client";

import { forwardRef } from "react";
import { styled } from "styled-components";
import Button, { type ButtonProps } from "./Button.js";
import { rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";

export type IconButtonProps = ButtonProps & { "aria-label": string };
export type IconButtonPart = "root" | "leadingIcon" | "trailingIcon";
const Square = styled(Button)<RuleProps>`aspect-ratio: 1; padding: var(--space-2); ${themeRules}`;
export default forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(instance, ref) {
  const props = useDefaults("IconButton", instance);
  const part = useParts("IconButton", props)("root");
  return <Square variant="ghost" radius="circle" {...props} {...part} {...rootPart(part, props)} ref={ref} />;
});
