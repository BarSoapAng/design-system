"use client";

import { forwardRef } from "react";
import { useButton, type ButtonProps } from "./Button.js";

export type IconButtonProps = ButtonProps & { "aria-label": string };
export type IconButtonPart = "root" | "leadingIcon" | "trailingIcon";
export default forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(instance, ref) {
  return useButton(instance, ref, "IconButton");
});
