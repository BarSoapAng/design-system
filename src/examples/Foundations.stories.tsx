import { Body, Heading1, Heading2, Heading3, SmallText, Caption, defaultTheme, useTheme } from "../index.js";

export default { title: "Foundations/Tokens" };
export const Colors = { render: function Colors() {
  const { theme, resolvedMode } = useTheme();
  return <div className="grid gap-ui-md md:grid-cols-3">{Object.keys(theme.colors[resolvedMode]).map((key) => <div key={key}>
    <div style={{ background: theme.colors[resolvedMode][key as keyof typeof defaultTheme.colors.light], height: "4rem", border: "var(--border-width) solid var(--color-border)" }} />
    <Body>{key}</Body>
  </div>)}</div>;
} };
export const Type = { render: () => <><Heading1>Farmhouse Pink</Heading1><Heading2>Thoughtful foundations</Heading2><Heading3>Shared with care</Heading3><Body>Nunito for reading and controls.</Body><SmallText>Supporting text</SmallText><br /><Caption>Caption text</Caption></> };
export const Spacing = { render: () => <>{Object.keys(defaultTheme.spacing).map((key) => <div key={key} className="flex items-center gap-ui-md"><Body>{key}</Body><div style={{ width: `var(--space-${key})`, height: "var(--space-4)", background: "var(--color-primary)" }} /></div>)}</> };
export const Corners = { render: () => <div className="flex gap-ui-md">{Object.keys(defaultTheme.radius).map((key) => <div key={key} style={{ borderRadius: `var(--radius-${key})`, background: "var(--color-primary-soft)", padding: "var(--space-4)" }}>{key}</div>)}</div> };
