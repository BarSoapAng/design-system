import type { Meta, StoryObj } from "@storybook/react-vite";
import TagLabel from "./TagLabel.js";

const meta = { title: "Content/TagLabel", component: TagLabel, args: { label: "Design & development" }, argTypes: { size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"] }, variant: { control: "select", options: ["solid", "outline", "soft", "ghost", "link"] } }, parameters: { docs: { description: { component: "Part: root. Default transparent label preserves the portfolio implementation; optional filled and outlined variants are newly designed. This is a span, including the visually underlined link variant; use semantic links in the host for navigation." } } } } satisfies Meta<typeof TagLabel>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const SizeByVariant: Story = { render: () => <div className="grid gap-ui-md">{(["xs", "sm", "md", "lg", "xl"] as const).map((size) => <div key={size} className="flex flex-wrap gap-ui-md">{(["solid", "outline", "soft", "ghost", "link"] as const).map((variant) => <TagLabel key={variant} label={`${size} ${variant}`} size={size} variant={variant} />)}</div>)}</div> };
export const LongContent: Story = { args: { label: "A long label that remains readable on a narrow screen", variant: "soft" } };
