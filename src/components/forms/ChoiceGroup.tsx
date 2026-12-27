"use client";

import { forwardRef, useId, type FieldsetHTMLAttributes } from "react";
import { styled } from "styled-components";
import { controlRules, focusRules, rootPart, themeRules, useDefaults, useParts, type RuleProps } from "../../lib/customization.js";
import type { Parts } from "../../lib/tokens.js";

export type ChoiceGroupPart = "root" | "legend" | "option" | "indicator" | "label" | "feedback";
export type ChoiceOption = { value: string; label: string; disabled?: boolean };
export type ChoiceGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange"> & Parts<ChoiceGroupPart> & {
  label: string; options: readonly ChoiceOption[]; value: readonly string[]; onChange: (value: string[]) => void;
  maxSelections?: number; variant?: "standard" | "card"; orientation?: "horizontal" | "vertical"; gap?: string;
};
const Root = styled.fieldset<RuleProps>`
  ${controlRules} border: 0; padding: 0; margin: 0; background: transparent; ${themeRules}
`;
const Legend = styled.legend<RuleProps>`font-weight: var(--font-weight-bold); padding: 0; margin-bottom: var(--space-3); ${themeRules}`;
const Options = styled.div<{ $orientation: string; $gap: string }>`display: flex; flex-wrap: wrap; flex-direction: ${({ $orientation }) => $orientation === "horizontal" ? "row" : "column"}; gap: ${({ $gap }) => $gap};`;
const Option = styled.label<RuleProps & { $card: boolean }>`
  display: flex; align-items: center; gap: var(--space-3); overflow-wrap: anywhere; cursor: pointer;
  padding: ${({ $card }) => $card ? "var(--space-4)" : "var(--space-1)"};
  border: var(--border-width) var(--border-style) ${({ $card }) => $card ? "var(--color-border)" : "transparent"};
  border-radius: var(--radius-medium);
  &[data-selected="true"] { background: var(--color-selected); border-color: var(--color-primary); }
  &:has(input:disabled), &:has(input[aria-disabled="true"]) { color: var(--color-disabled); cursor: not-allowed; }
  &:has(input:focus-visible) { outline: var(--border-width) var(--border-style) var(--color-focus); outline-offset: var(--space-1); }
  ${themeRules}
`;
const Indicator = styled.input<RuleProps>`accent-color: var(--color-primary); flex-shrink: 0; ${focusRules} ${themeRules}`;
const Label = styled.span<RuleProps>`${themeRules}`;
const Feedback = styled.p<RuleProps>`font-size: var(--font-size-sm); color: var(--color-text-muted); ${themeRules}`;
export default forwardRef<HTMLFieldSetElement, ChoiceGroupProps>(function ChoiceGroup(instance, ref) {
  const { label, options, value, onChange, maxSelections, variant = "standard", orientation = "vertical", gap = "var(--space-3)", classNames, styles, ...props } = useDefaults("ChoiceGroup", instance);
  const id = useId();
  const part = useParts("ChoiceGroup", { classNames, styles });
  const limit = maxSelections === undefined ? Infinity : Math.max(0, maxSelections);
  return <Root {...props} {...part("root")} {...rootPart(part("root"), props)} ref={ref} aria-describedby={[props["aria-describedby"], `${id}-feedback`].filter(Boolean).join(" ")}>
    <Legend {...part("legend")}>{label}</Legend>
    <Options $orientation={orientation} $gap={gap}>
      {options.map((option) => {
        const selected = value.includes(option.value);
        const blocked = !selected && value.length >= limit;
        return <Option key={option.value} {...part("option")} $card={variant === "card"} data-selected={selected}>
          <Indicator {...part("indicator")} type="checkbox" name={props.name} value={option.value} checked={selected}
            disabled={option.disabled || props.disabled} aria-disabled={blocked || undefined}
            aria-describedby={blocked ? `${id}-feedback` : undefined}
            onChange={() => { if (!blocked) onChange(selected ? value.filter((v) => v !== option.value) : [...value, option.value]); }} />
          <Label {...part("label")}>{option.label}</Label>
        </Option>;
      })}
    </Options>
    <Feedback {...part("feedback")} id={`${id}-feedback`} role="status" aria-live="polite">
      {value.length} selected{Number.isFinite(limit) ? ` of ${limit}. ${value.length >= limit ? "Limit reached. Deselect an answer to choose another." : `Choose up to ${limit}.`}` : "."}
    </Feedback>
  </Root>;
});
