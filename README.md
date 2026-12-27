# Farmhouse UI (local)

A private React package extracted from Angela’s portfolio: Farmhouse Pink tokens, styled-components controls, and an optional Tailwind v4 adapter. The repository uses the Apache 2.0 license; bundled fonts retain their SIL OFL notices. The npm name and package ownership remain undecided. Publishing is disabled.

The package includes typography, TagLabel, Button, IconButton, ChoiceGroup, TextInput, TextArea, Field, Slider, ProgressBar, ThemeToggle and Dialog. Product content, illustrations, navigation and selection policies belong to the host.

Use Node 22+ and pnpm. Development checks do not launch an application:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm tokens:check
```

After explicit build/preview authorization, `pnpm build` emits ESM and declarations; `pnpm storybook` opens the examples. `pnpm pack` can then produce a local tarball for installation with `pnpm add /absolute/path/farmhouse-ui-local-0.1.0.tgz`. React, React DOM and styled-components are peer dependencies; the host should install one compatible copy of each. No publishing step runs during packing.

Import the reset-free token CSS once. Font loading is optional and independent of React or Next.js:

```tsx
import "farmhouse-ui-local/tokens.css";
import "farmhouse-ui-local/fonts.css"; // omit when the host already loads these fonts
import { ThemeProvider, Heading1, Body, Button, TextInput } from "farmhouse-ui-local";

export function App() {
  return <ThemeProvider mode="light">
    <Heading1>Welcome</Heading1>
    <Body>Let’s get started.</Body>
    <TextInput aria-label="Your name" />
    <Button type="submit">Continue</Button>
  </ThemeProvider>;
}
```

Farmhouse Pink variables apply without a provider when `tokens.css` is present. A provider adds a div containing scoped CSS variables and `data-theme`; layout, resets, page background and preference persistence remain host responsibilities. Import `createTheme`, `defaultTheme`, token values and types from `farmhouse-ui-local/tokens` in server code. The root entry is a client boundary; the tokens entry has no runtime React, Next.js or DOM dependency.

See [integration](docs/integration.md) for themes, SSR, Tailwind and fonts; [component customization](docs/components.md) for parts and accessibility; [reference inventory](docs/reference.md) for fidelity decisions; and [delivery status](docs/status.md) for verification and remaining release gates.
