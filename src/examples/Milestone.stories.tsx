import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-components";
import { Body, Heading1, Heading2, TagLabel, Button, ChoiceGroup, ThemeProvider, ThemeToggle, useTheme } from "../index.js";
import { editorialTheme } from "./themes.js";

function Examples({ utilities = true }: { utilities?: boolean }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [mode, setMode] = useState<"light" | "dark" | undefined>();
  const inherited = useTheme();
  return <ThemeProvider mode={mode ?? inherited.mode}>
    <ThemeToggle onModeChange={setMode} />
    <div className={utilities ? "grid gap-ui-md md:grid-cols-2" : undefined}>
      <section>
        <Heading1>Hi, I’m Angela</Heading1>
        <Body>I design thoughtful experiences and build things for the web.</Body>
        <TagLabel label="Design & development" />
      </section>
      <form onSubmit={(event) => event.preventDefault()} className={utilities ? "grid gap-ui-md rounded-ui-panel bg-ui-surface p-ui-md" : undefined}>
        <Heading2>What do you want more of in 2027?</Heading2>
        <Body>Pick up to three.</Body>
        <ChoiceGroup label="Choose your priorities" variant="card" value={answers} onChange={setAnswers} maxSelections={3}
          options={["Adventure", "Connection", "Time to create", "Rest and room for the unexpected, even when life gets busy"].map((label) => ({ label, value: label }))} />
        <div className={utilities ? "flex justify-end" : undefined}><Button type="submit">Next</Button></div>
      </form>
    </div>
  </ThemeProvider>;
}
const StyledOnly = styled.div`
  padding: var(--space-4); background: var(--color-background);
  form { padding-block: var(--space-6); }
`;
const meta = { title: "Examples/First milestone", component: Examples, parameters: { docs: { description: { component: "Portfolio typography and a newly designed quiz. The portfolio TagLabel intentionally remains transparent by default. Quiz data belongs to this example, not the package. Compare at 320px and both sides of 768px; Tailwind md is min-width while portfolio smallTablet is max-width." } } } } satisfies Meta<typeof Examples>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SideBySide: Story = {};
export const StyledComponentsOnly: Story = { render: () => <StyledOnly><Examples utilities={false} /></StyledOnly> };
export const ThemesAndModes: Story = { render: () => <div className="grid gap-ui-md md:grid-cols-2">
  {(["light", "dark"] as const).flatMap((mode) => [undefined, editorialTheme].map((theme, i) => <ThemeProvider key={`${mode}-${i}`} theme={theme} mode={mode}><Examples /></ThemeProvider>))}
</div> };
export const NestedOverrides: Story = { render: () => <ThemeProvider theme={editorialTheme}>
  <Button>Application defaults</Button>
  <ThemeProvider theme={{ spacing: { 4: "12px" }, components: { Button: { defaultProps: { variant: "soft" } } } }}>
    <Button>Nested defaults</Button><Button size="sm" color="#6d28d9" radius="pill" styles={{ root: { letterSpacing: "0.05em" } }}>Instance override</Button>
  </ThemeProvider>
  <Button>Sibling unchanged</Button>
</ThemeProvider> };
