import type { Meta, StoryObj } from "@storybook/react-vite";
import TextInput from "./TextInput.js";
import Field from "./Field.js";
import TextArea from "./TextArea.js";

const meta = { title: "Forms/Text fields", component: TextInput, args: { "aria-label": "Your name", placeholder: "Angela" }, argTypes: { size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"] }, radius: { control: "text" }, disabled: { control: "boolean" } }, parameters: { docs: { description: { component: "TextInput parts: root wrapper, input, leadingAdornment, trailingAdornment. Native attributes and ref target the input; className/style target the root. htmlSize supplies native numeric size. TextArea part: root; autosize fits content, resize otherwise defaults to vertical. Field parts: root, label, hint, error. Its render function supplies id and ARIA relationships to either control." } } } } satisfies Meta<typeof TextInput>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Sizes: Story = { render: () => <div className="grid gap-ui-md">{(["xs", "sm", "md", "lg", "xl"] as const).map((size) => <TextInput key={size} aria-label={`${size} name`} size={size} placeholder={size} />)}</div> };
export const States: Story = { render: () => <div className="grid gap-ui-md"><Field label="Email" hint="We will use this to reply." error="Enter a valid email.">{(props) => <TextInput {...props} type="email" leadingAdornment="@" trailingAdornment="✉" defaultValue="invalid" />}</Field><TextInput aria-label="Disabled name" disabled defaultValue="Angela" /><TextInput aria-label="Read only name" readOnly value="Angela" /><Field label="Notes" hint="As much detail as you need.">{(props) => <TextArea {...props} autosize defaultValue="This textarea grows as you type." />}</Field></div> };
