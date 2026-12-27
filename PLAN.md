# Design system implementation plan

Build a single React package from Angela's portfolio. Preserve its Farmhouse Pink appearance and component conventions. Use styled-components for component design and Tailwind for composing screens. Prove the package in For the Plot before migrating the portfolio.

The package name and npm scope are undecided. This plan uses a local package until the first public release is approved.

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

## Visual foundations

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

### Make both styling tools agree

1. Generate the CSS variables for :root and html[data-theme="dark"] from the typed definitions. Keep tokens.css free of resets and page selectors beyond theme roots. Check generated output against the source in CI.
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

- [ ] Inventory existing tokens, components, interactions and discrepancies between docs and implementation. Establish matching examples for headings, body, tag, theme toggle and a form.
- [ ] Record light and dark references at mobile and desktop sizes when visual verification is authorized. Document which pieces are newly designed.
- [ ] Set up tooling, package entry points and local repository guidance. Keep publishing disabled during development.

### 2. Build the foundations

- [ ] Extract typed token definitions, font roles and media helpers. Generate shared CSS variables and the Tailwind adapter from them.
- [ ] Configure Storybook with the same fonts, global defaults and theme attribute as the portfolio. Include foundation pages for swatches, type, spacing and corners.
- [ ] Verify both styling tools respond to the same theme switch. Check token parity and CSS alias resolution.

### 3. Prove the first screen

- [ ] Port Heading1–3, Body, SmallText, Caption and TagLabel. Add Button and ChoiceGroup. Compose the first milestone with Tailwind wrappers.
- [ ] Use a fieldset, legend and native checkboxes for multi-select. Show selected count and explain limits. Allow deselection at the limit. Keep keyboard focus visible and communicate state beyond color.
- [ ] Compare with the portfolio, review long labels and check theme changes while answers are selected. Resolve visual drift before adding more components.

### 4. Finish the initial reusable set

- [ ] Add IconButton, TextInput, TextArea, Slider, ProgressBar, ThemeToggle and Dialog in order of consumer need. Keep the existing TextInput name for the input element. Put label, hint and error relationships in a separate field wrapper.
- [ ] Include applicable default, hover, focus-visible, pressed, selected, loading, disabled, invalid and long-content stories. Test keyboard interaction, label associations, dialog focus return and reduced motion.
- [ ] Defer decorative stationery, complex layout abstractions and product-specific components until a second use case appears.

### 5. Validate the package locally

- [ ] Run lint, type checking, unit tests and token consistency checks. With permission for builds and app previews, verify Storybook, SSR, hydration, theme flash and visual regressions.
- [ ] Inspect a packed tarball for export paths, declarations, CSS, assets, licenses, client directives and accidental local paths. Test the tarball in an isolated consumer before publishing.
- [ ] Verify the Tailwind quiz page and a styled-components-only portfolio example. Confirm one runtime instance, working font URLs and no styling changes to unrelated host content.
- [ ] Document installation, theme initialization, SSR registry setup, optional Tailwind setup, imports, accessibility and troubleshooting. Record all unverified checks.

### 6. Release and adopt

- [ ] Choose an available npm name and scope, ownership, license and visibility. Prepare a 0.1.0 changelog and review package contents. Publish only after explicit approval.
- [ ] Adopt in For the Plot first. Replace its provisional styling instructions with the package integration when starting implementation.
- [ ] Migrate the portfolio incrementally in separate changes, beginning with tokens and typography. Compare each change to the original reference before removing duplicated styles. Keep rollback possible by pinning the last working version.

## Definition of done

A developer can install the packed package outside this checkout, reproduce both reference screens, switch themes and complete the quiz example by keyboard. Tokens have one source, both styling approaches agree visually and no code depends on a sibling repository. The portfolio remains unchanged until its own migration.
