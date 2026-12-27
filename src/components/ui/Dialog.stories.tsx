import { useState } from "react";
import Button from "./Button.js";
import Dialog from "./Dialog.js";
import { Heading2, Body } from "./Typography.js";
import TextInput from "../forms/TextInput.js";
import { ThemeProvider } from "../../lib/ThemeProvider.js";
import { editorialTheme } from "../../examples/themes.js";

export default { title: "Controls/Dialog", component: Dialog, parameters: { docs: { description: { component: "Parts: root (native modal dialog), overlay, content. Width applies to the content panel. Give every dialog aria-label or aria-labelledby. Native showModal supplies focus containment, Escape and background inertness; the component returns focus to its opener and copies the originating theme to its portal. Inspect keyboard behavior in a browser; DOM tests only simulate the native API." } } } };
export const Interactive = { render: function Example() {
  const [open, setOpen] = useState(false);
  return <ThemeProvider theme={editorialTheme} mode="dark"><Button onClick={() => setOpen(true)}>Open dialog</Button><Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="dialog-title" width="30rem"><Heading2 id="dialog-title">Keep your place</Heading2><Body>This dialog retains its nested theme outside the originating DOM scope.</Body><TextInput aria-label="Project name" /><Button onClick={() => setOpen(false)}>Close</Button></Dialog></ThemeProvider>;
} };
