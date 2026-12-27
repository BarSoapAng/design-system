import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button.js";
import IconButton from "./IconButton.js";

const meta = { title: "Controls/Button", component: Button, args: { children: "Save changes" }, argTypes: {
  size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"] },
  variant: { control: "select", options: ["solid", "outline", "soft", "ghost", "link"] },
  color: { control: "text" }, radius: { control: "text" }, loading: { control: "boolean" }, disabled: { control: "boolean" },
}, parameters: { docs: { description: { component: "Parts: root, leadingIcon, trailingIcon. Native button semantics, type=button by default. Loading blocks activation and exposes data-loading and aria-busy. Tab to inspect focus; press Space to activate. Theme part rules precede instance styles; root style wins." } } } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const SizeByVariant: Story = { render: () => <div className="grid gap-ui-md">{(["xs", "sm", "md", "lg", "xl"] as const).map((size) => <div key={size} className="flex flex-wrap gap-ui-md">{(["solid", "outline", "soft", "ghost", "link"] as const).map((variant) => <Button key={variant} size={size} variant={variant}>{size} {variant}</Button>)}</div>)}</div> };
export const States: Story = { render: () => <div className="flex flex-wrap gap-ui-md"><Button>Hover or press me</Button><Button disabled>Disabled</Button><Button loading>Saving</Button><Button leadingIcon="+" trailingIcon="→">With icons</Button><Button fullWidth>Long content that wraps at narrow widths while retaining its accessible name</Button></div> };
export const IconShapes: Story = { render: () => <div className="flex gap-ui-md">{(["xs", "sm", "md", "lg", "xl"] as const).map((size) => <IconButton key={size} aria-label={`Add ${size}`} size={size}>+</IconButton>)}<IconButton aria-label="Square add" radius="sm" variant="outline">+</IconButton></div> };
