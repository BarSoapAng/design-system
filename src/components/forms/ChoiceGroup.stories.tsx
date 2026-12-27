import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ChoiceGroup from "./ChoiceGroup.js";

const meta = { title: "Forms/ChoiceGroup", component: ChoiceGroup, args: { label: "Choose priorities", options: [{ value: "a", label: "Adventure" }, { value: "b", label: "Connection" }, { value: "c", label: "Room for unexpected opportunities and longer labels" }, { value: "d", label: "Unavailable", disabled: true }], value: [], onChange: () => {}, maxSelections: 3 }, argTypes: { variant: { control: "select", options: ["standard", "card"] }, orientation: { control: "select", options: ["horizontal", "vertical"] } }, parameters: { docs: { description: { component: "Parts: root (fieldset), legend, option (label), indicator (native checkbox), label, feedback. data-selected on options. Limit-blocked choices stay focusable with aria-disabled and explanatory feedback; selected answers can always be deselected. Space toggles; Tab moves between native checkboxes. The app supplies its selection limit." } } } } satisfies Meta<typeof ChoiceGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactive: Story = { render: function Interactive(args) { const [value, onChange] = useState<string[]>([]); return <ChoiceGroup {...args} value={value} onChange={onChange} />; } };
export const Card: Story = { ...Interactive, args: { variant: "card" } };
export const AtLimit: Story = { ...Interactive, render: function AtLimit(args) { const [value, onChange] = useState(["a", "b", "c"]); return <ChoiceGroup {...args} value={value} onChange={onChange} variant="card" />; } };
export const Disabled: Story = { args: { disabled: true, value: ["a"] } };
export const Horizontal: Story = { ...Interactive, args: { orientation: "horizontal", variant: "card" } };
