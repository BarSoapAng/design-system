import { useState } from "react";
import { createPortal } from "react-dom";
import { StyleSheetManager } from "styled-components";
import preflight from "tailwindcss/preflight.css?inline";
import tokens from "../styles/tokens.css?inline";
import fontsUrl from "../styles/fonts.css?url";
import { ThemeProvider, Heading1, Body, Button, TextInput, ChoiceGroup } from "../index.js";

export default { title: "Examples/Preflight host", parameters: { docs: { description: { component: "An isolated document with Tailwind Preflight enabled. Compare controls with the default Storybook host, which omits Preflight. The isolated host uses styled-components with tokens and no utility classes." } } } };
export const IsolatedHost = { render: function Example() {
  const [doc, setDoc] = useState<Document | null>(null);
  const [value, onChange] = useState<string[]>([]);
  return <iframe title="Host with Preflight" style={{ width: "100%", height: "600px", border: 0 }} srcDoc="<!doctype html><html><head></head><body></body></html>" onLoad={(event) => setDoc(event.currentTarget.contentDocument)}>
    {doc && createPortal(<StyleSheetManager target={doc.head}><><style>{preflight + tokens}</style><link rel="stylesheet" href={fontsUrl} /><ThemeProvider style={{ padding: "var(--space-4)", background: "var(--color-background)" }}><Heading1>Same foundations</Heading1><Body>With a host reset.</Body><TextInput aria-label="Name" /><ChoiceGroup label="Priorities" options={[{ value: "rest", label: "Rest" }]} value={value} onChange={onChange} /><Button>Continue</Button></ThemeProvider></></StyleSheetManager>, doc.body)}
  </iframe>;
} };
