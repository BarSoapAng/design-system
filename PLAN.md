# Design system implementation plan

Build a single React package from Angela's portfolio. Preserve its Farmhouse Pink appearance and component conventions. Use styled-components for component design and Tailwind for composing screens. Prove the package in For the Plot before migrating the portfolio.

The package name is `@barsoapang/design-system`. The user authorized the first public release, version 0.1.0, under npm account `barsoapang` with the repository's Apache 2.0 license.

Implementation status and verification limits are tracked in [docs/status.md](docs/status.md). Package code and examples, production build, initial Storybook preview and packed-consumer verification are complete. Full browser/application validation and app adoption remain pending.

## First milestone

Reproduce a portfolio heading, paragraph and tag beside a For the Plot quiz question using the same typography and theme. Switch between cream and forest green. Select three answers, tab through the controls and narrow the preview to 320px. Check the two examples side by side before expanding the component list.

The portfolio example tests visual fidelity. The quiz tests whether the same foundations work for a new interaction. Keep the illustrations, quiz data, bingo grid, navigation and content in their respective apps.

## Reference map

Read these paths relative to ../portfolio when implementing. Use the running code as the reference for discrepancies in older documentation. Record deliberate departures in the component stories.

| Source | What to preserve |
| --- | --- |
| docs/style-guide.md and docs/instructions/workspaces/src.md | Pink-led identity, restrained decoration, semantic type and symmetric radii |
| src/lib/colors.ts and src/app/GlobalStyle.tsx | Light and dark roles, data-theme attribute, selection, focus and reduced motion |
| src/lib/font.ts and src/assets/fonts/ | Local Amatic SC 400/700 for display, Nunito 200–700 for body and controls, system monospace for code |
| src/lib/spacing.ts, radius.ts and src/app/layout.tsx | Typed values and actual CSS variable names, including the numeric spacing suffixes |
| src/lib/media.ts | Named maximum-width queries at 1024, 768, 640, 540 and 480px |
| src/components/ui/Typography.tsx | Named semantic primitives, shared css fragments and extension through styled(Body) or styled(SmallText) |
| src/components/ui/TagLabel.tsx | Small, typed, default-exported function component with local styles |
| src/components/ui/ContentImage.tsx and ContentImage.styles.tsx | Paired component and styles files, transient styling props such as $variant |
| src/lib/StyledComponentsRegistry.tsx and src/app/layout.tsx | Example Next.js integration for server rendering and font registration |

## Application themes

Define a theme once at the application root. Every library component, including typography, form controls and dialogs, inherits it without extra props. Farmhouse Pink is the default when no provider is present.

Export `ThemeProvider`, `createTheme`, `useTheme`, `defaultTheme` and their public TypeScript types. Keep theme creation and token exports server-safe. Expose the resolved theme, requested mode and resolved light or dark mode through `useTheme()`.

```tsx
const myTheme = createTheme({
  colors: {
    light: { primary: "#6d28d9", background: "#ffffff", text: "#18181b" },
    dark: { primary: "#c4b5fd", background: "#18181b", text: "#fafafa" },
  },
  fonts: { heading: "Playfair Display, serif", body: "Inter, sans-serif" },
  spacing: { 4: "20px" },
  radius: { lg: "12px" },
  components: {
    Button: {
      defaultProps: { size: "lg", variant: "outline", radius: "pill" },
      styles: { root: { fontWeight: 700 } },
    },
    TextInput: { defaultProps: { size: "md", radius: "lg" } },
  },
});

<ThemeProvider theme={myTheme} mode="system">
  <App />
</ThemeProvider>
```

Inside `App`, the same markup works with any theme. The host loads its chosen fonts.

```tsx
<form>
  <Heading1>Welcome</Heading1>
  <Body>Let's get started.</Body>
  <TextInput aria-label="Your name" />
  <Button type="submit">Continue</Button>
</form>
```

- Accept deeply partial overrides. Preserve which keys were supplied so nested providers merge onto the parent without resetting omitted values. Resolve the root against `defaultTheme`. Keep sibling scopes isolated.
- Treat theme identity and color mode independently. Support `light`, `dark` and `system`. Inherit omitted mode from the parent or host, defaulting to light. Follow system changes only in system mode. Let the host set the initial server appearance and persist preferences.
- Resolve tokens into scoped CSS variables for both styling tools. Preserve the originating scope for portals, including dialogs. Update variables and component defaults in place when theme or mode changes.
- Make colors, semantic status roles (success, warning, error, info), interaction states (hover, active, selected, disabled, focus), font families, sizes, weights, line heights, letter spacing, spacing, radii, shadows, border widths and styles, durations and easing configurable. Use tokens for these decisions throughout the library.
- When a brand color changes, derive its dependent foreground and interaction colors for each mode unless explicitly overridden in that scope. Preserve the original palette for unchanged roles. Document state overrides and contrast checks for custom colors, especially CSS variables that resolve only in the browser.

## Visual foundations for the default theme

| Role | Light | Dark |
| --- | --- | --- |
| Page | #fff8f3 | #0e150f |
| Surface | #fffdf9 | #151d16 |
| Primary action | #a94065 | #8fa07a |
| Primary hover | #87334f | #b3c4a0 |
| Selected fill | #f9dce5 | #2a3025 |
| Text | #3e302d | #e8ddd6 |
| Muted text | #6f5953 | #a69389 |
| Border | #d8c5ba | #3e332d |
| Accent | #69745a | #d4698e |
| Wood | #8a5942 | #c4926e |

- Export all roles from the portfolio, including on-primary and muted surfaces. Keep color literals in the token definitions. Test text, selected controls and focus rings on both backgrounds.
- Preserve the 4px rhythm with --space-0, 1, 2, 3, 4, 6, 8, 12, 16 and 24. Keep --radius-small, medium, large, pill and circle at 4px, 8px, 16px, 999px and 50%. Apply the same radius to every corner.
- Keep body text at 1rem with 1.45 line height, tight display headings at 1.15 and the fluid display scale from font.ts. Use Nunito for dense content. Use Amatic SC for short headings and labels.
- Let the host choose the initial theme and persist preferences. Theme changes must work through CSS variables without remounting controls or losing focus. Respect reduced motion.
- Keep font loading framework-independent. Provide opt-in font CSS with licensed assets and notices after checking redistribution terms. Document overrides for apps that already use next/font. Avoid loading fonts twice.

## Styling contract

| Concern | Owner | Example |
| --- | --- | --- |
| Palette, type scale, spacing, radii and media values | Typed definitions in src/lib | colors.primary, spacing.md |
| Theme values at runtime | Shared tokens.css | var(--color-primary), var(--space-4) |
| Internal layout, type, variants, responsive component rules and interaction states | styled-components | Button padding, checked border, focus ring, disabled state |
| Layout between components | Tailwind in stories and consumer screens | grid, flex, items-center, gap-4 |
| Page reset, font loading, theme persistence and SSR | Host app | Root layout and styled-components registry |

### Component customization

Use a consistent vocabulary with component-specific types. Export public prop and part types. Keep native attributes, events, accessible names and refs. Consume styling props before forwarding to the DOM. Where visual `size` conflicts with native input sizing, expose the numeric attribute as `htmlSize`.

| Prop | Contract |
| --- | --- |
| `size` | `xs`, `sm`, `md`, `lg`, `xl` for scalable controls, default `md` |
| `variant` | `solid`, `outline`, `soft`, `ghost`, `link` for buttons, default `solid`. Narrow or specialize for other components. |
| `color` | Theme color keys with autocomplete or any CSS color, including `var(...)` |
| `radius` | `none`, `sm`, `md`, `lg`, `pill`, `circle` or a CSS length or percentage. Map short keys to existing radius tokens. |
| `fullWidth`, `loading`, `disabled` | Boolean flags where supported |
| `className`, `style` | Root classes and inline CSS |
| `classNames`, `styles` | Typed maps of classes and inline CSS by documented component part |

- Give buttons optional leading and trailing icons. Support icon button shapes, tag sizes and variants, and typography size, weight, alignment and semantic element overrides independent of heading level.
- Support input adornments, textarea resizing and autosizing, and standard or card choices with configurable orientation and gap. Expose slider track and thumb, progress track and fill, dialog overlay and content, and theme toggle icons. Allow dialog width overrides.
- Resolve visual defaults from the built-in theme, then the application theme, then nested themes. Apply the resulting component defaults and part styles before explicit instance props. Implement theme styles as overridable CSS rules. Apply instance `styles` last, with `style` winning on the root. Classes and `styled(Component)` follow the CSS cascade.
- Publish stable part names and applicable state attributes such as `data-selected` and `data-loading`. Keep native semantics and keyboard behavior intact.

```tsx
<Button size="sm" variant="soft" color="#6d28d9" radius="pill">Save</Button>
<ChoiceGroup
  label="Choose your priorities"
  options={options}
  value={answers}
  onChange={setAnswers}
  variant="card"
  styles={{ option: { borderRadius: "20px" }, label: { fontWeight: 700 } }}
  classNames={{ indicator: "custom-indicator" }}
/>
```

### Make both styling tools agree

1. Generate default variables for `:root`, `[data-theme="light"]` and `[data-theme="dark"]` from the typed definitions. Apply resolved provider values on the same scope with precedence over generated defaults. Keep tokens.css free of resets and unrelated selectors. Check generated output against the source in CI.
2. Ship a separate Tailwind v4 theme adapter for consumers and Storybook. Map utilities to the same runtime variables. Use a short prefix for custom aliases to avoid collisions with the portfolio's existing variable names. For example, use --color-ui-surface for bg-ui-surface.
3. Keep utility classes in consuming code. The library should render with tokens.css and styled-components even if the host has no Tailwind compiler. Demonstrate both integration paths.
4. Use one reset per host. In the portfolio-style demo load Tailwind theme and utilities without Preflight and keep document defaults in the host GlobalStyle. Test a second example with Preflight enabled to catch implicit browser defaults.
5. Avoid setting the same property on the same element from both tools. Put layout utilities on wrappers, expose className for composition and use typed variants for component appearance. Avoid specificity workarounds.
6. Keep portfolio maximum-width helpers inside components. Document the direction of responsive utility variants and test either side of each breakpoint. Never assume identically named breakpoints have identical behavior.

Illustrative Tailwind adapter excerpt, generated from the token map:

```css
@theme inline {
  --color-ui-surface: var(--color-surface);
  --color-ui-accent: var(--color-accent);
  --spacing-ui-md: var(--space-4);
  --radius-ui-panel: var(--radius-large);
}
```

Example host composition:

```tsx
<section className="grid gap-ui-md rounded-ui-panel bg-ui-surface p-ui-md">
  <Heading2>What do you want more of in 2027?</Heading2>
  <Body>Pick up to three.</Body>
  <ChoiceGroup label="Choose your priorities" options={options} maxSelections={3}
    value={answers} onChange={setAnswers} />
  <div className="flex justify-end">
    <Button type="submit">Next</Button>
  </div>
</section>
```

## Repository conventions

Use one pnpm package, strict TypeScript, ESM, ESLint, Husky and Storybook. Follow the portfolio's two-space indentation, double quotes, semicolons, PascalCase component files and @components, @assets and @lib aliases. Resolve internal aliases in published code and declarations.

```text
src/
  assets/fonts/
  lib/
    colors.ts  font.ts  spacing.ts  radius.ts  media.ts
  components/
    ui/
      Typography.tsx
      TagLabel.tsx
      Button.tsx
      Button.styles.tsx
      Button.stories.tsx
      Button.test.tsx
    forms/
      ChoiceGroup.tsx
      ChoiceGroup.stories.tsx
      ChoiceGroup.test.tsx
  styles/
    tokens.css
    tailwind.css
  index.ts
.storybook/
docs/
scripts/
```

- Keep small styles in the component file. Split longer styles into a sibling Name.styles.tsx. Use named local prop types, default exports for standalone components and named exports for typography families. Re-export public names through src/index.ts.
- Extend semantic type primitives before adding new font rules. Forward native attributes, accessible names, refs and className. Use $-prefixed props for visual state that should stay off the DOM.
- Keep React, React DOM and styled-components as peers. Keep Next.js imports out of the shared runtime. Preserve client directives where required and expose a separate server-safe tokens entry.
- Include only reusable behavior. The app owns the three-answer rule and passes it as a prop. The control handles selection, focus and limit feedback.

## Delivery sequence

### 1. Capture the reference

- [x] Inventory existing tokens, components, interactions and discrepancies between docs and implementation. Establish matching examples for headings, body, tag, theme toggle and a form.
- [ ] Record light and dark references at mobile and desktop sizes when visual verification is authorized. Document which pieces are newly designed.
- [x] Set up tooling, package entry points and local repository guidance. Keep publishing disabled during development.

### 2. Build the foundations

- [x] Extract typed token definitions, font roles and media helpers. Generate shared CSS variables and the Tailwind adapter from them.
- [x] Implement theme creation, merging, scoped providers, mode resolution and hooks before building components. Define shared prop conventions and typed component defaults.
- [x] Document custom theme creation with a complete second theme using different fonts, colors, spacing and radii. Add independent Storybook theme and mode selectors.
- [x] Configure Storybook with the same fonts, global defaults and theme attribute as the portfolio. Include foundation pages for swatches, type, spacing and corners.
- [ ] Verify both styling tools respond to the same theme switch. Check token parity and CSS alias resolution.

### 3. Prove the first screen

- [x] Port Heading1–3, Body, SmallText, Caption and TagLabel. Add Button and ChoiceGroup. Compose the first milestone with Tailwind wrappers.
- [ ] Render identical example markup under both themes in both modes. Show nested scopes, global component defaults and instance overrides. Add Storybook controls, part documentation and size-by-variant grids for each applicable component as it ships.
- [x] Use a fieldset, legend and native checkboxes for multi-select. Show selected count and explain limits. Allow deselection at the limit. Keep keyboard focus visible and communicate state beyond color.
- [ ] Compare with the portfolio, review long labels and check theme changes while answers are selected. Resolve visual drift before adding more components.

### 4. Finish the initial reusable set

- [x] Add IconButton, TextInput, TextArea, Slider, ProgressBar, ThemeToggle and Dialog in order of consumer need. Keep the existing TextInput name for the input element. Put label, hint and error relationships in a separate field wrapper.
- [ ] Include applicable default, hover, focus-visible, pressed, selected, loading, disabled, invalid and long-content stories. Test keyboard interaction, label associations, dialog focus return and reduced motion.
- [x] Defer decorative stationery, complex layout abstractions and product-specific components until a second use case appears.

### 5. Validate the package locally

- [ ] Run lint, type checking, unit tests and token consistency checks. With permission for builds and app previews, verify Storybook, SSR, hydration, theme flash and visual regressions.
- [ ] Test partial theme inheritance, sibling isolation, portal styling, state color derivation, override precedence and native prop forwarding. Type-check valid custom colors and reject unsupported variants and part names.
- [ ] Switch themes and modes independently, including simulated system changes. Verify focus, input values and selections survive. Check contrast, keyboard states and reduced motion in both themes with and without Tailwind.
- [ ] Inspect a packed tarball for export paths, declarations, CSS, assets, licenses, client directives and accidental local paths. Test the tarball in an isolated consumer before publishing.
- [ ] Verify the Tailwind quiz page and a styled-components-only portfolio example. Confirm one runtime instance, working font URLs and no styling changes to unrelated host content.
- [x] Document installation, theme initialization, SSR registry setup, optional Tailwind setup, imports, accessibility and troubleshooting. Record all unverified checks.

### 6. Release and adopt

- [x] Choose an available npm name and scope, ownership, license and visibility. Prepare a 0.1.0 changelog and review package contents. Publish only after explicit approval.
- [ ] Adopt in For the Plot first. Replace its provisional styling instructions with the package integration when starting implementation.
- [ ] Migrate the portfolio incrementally in separate changes, beginning with tokens and typography. Compare each change to the original reference before removing duplicated styles. Keep rollback possible by pinning the last working version.

## Definition of done

Changing the root theme updates every library component without changing its usage. Verify both example screens with Farmhouse Pink and the custom theme in light and dark modes. Local overrides stay scoped and untouched defaults preserve the portfolio appearance.

A developer can install the packed package outside this checkout, reproduce both reference screens, switch themes and complete the quiz example by keyboard. Tokens have one source, both styling approaches agree visually and no code depends on a sibling repository. The portfolio remains unchanged until its own migration.
