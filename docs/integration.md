# Application integration

## Themes and mode

Create themes in server or client code. The complete alternative brand used by Storybook is in `src/examples/themes.ts`: Georgia and Arial, purple and teal roles in both modes, different spacing and radii, and application component defaults. It uses host system fonts and needs no additional downloads.

```tsx
import { createTheme } from "@barsoapang/design-system/tokens";

const theme = createTheme({
  colors: {
    light: { primary: "#6d28d9", background: "#ffffff", text: "#18181b" },
    dark: { primary: "#c4b5fd", background: "#18181b", text: "#fafafa" },
  },
  fonts: { heading: "Georgia, serif", body: "Arial, sans-serif" },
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
```

Pass the result to `<ThemeProvider theme={theme} mode="system" initialMode="dark">`. `useTheme()` exposes `theme`, requested `mode` and `resolvedMode`. Light/dark appearance is independent of brand identity. Omitted mode inherits from the parent, or the host html `data-theme` attribute, then light. System mode subscribes to `prefers-color-scheme`; other modes ignore system changes. A nested provider receiving a `createTheme` result merges only the originally supplied keys, preserving the parent’s omitted values. Siblings remain isolated. Update props to change the active theme without remounting controls. Treat themes and their input objects as immutable.

The host must provide the same `initialMode` on server and client when it knows system appearance from a cookie or preference. Otherwise system mode initially renders light and resolves after mount. Set the host html `data-theme` consistently before hydration to control the page canvas and avoid a flash. Providers leave storage, cookies and document-wide theme changes to the host. ThemeToggle calls `onModeChange`; store that preference and pass the resulting mode back to the provider. Include system as a separate host preference when desired.

Changes to primary/accent regenerate soft and hover states; primary also regenerates active, focus, selected and foreground roles unless supplied explicitly in that scope. Unchanged roles retain their original palette. Hex and RGB colors choose black or white foreground by relative luminance. Browser-resolved theme colors such as `var(...)`, named colors and advanced color functions resolve within the provider after mount, then derive foregrounds using computed color (with canvas conversion for advanced color spaces). Before resolution, server output uses the text role as fallback. Set `onPrimary`/`onAccent` explicitly for a guaranteed initial foreground and for transparent fills that require compositing against their backdrop. Independent CSS variable changes outside React should also update the provider theme or provide explicit foregrounds; automatic resolution runs on theme/mode changes. Instance button colors derive foreground for hex/RGB values and semantic primary/accent; use part styles to provide a foreground for other instance colors when necessary. Verify at least 4.5:1 for normal text and 3:1 for large text, control boundaries and focus against adjacent colors. A token override does not guarantee contrast. Check hover/active/selected/disabled states in both modes.

## Styling and Tailwind

Components use styled-components and CSS variables, with no Tailwind dependency at runtime. Load exactly one reset in the host. The default Storybook host omits Preflight; an iframe story loads Preflight in an isolated document.

For Tailwind v4, import its theme and utilities and then the adapter in your host stylesheet:

```css
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
@import "@barsoapang/design-system/tailwind.css";
```

Use `@import "tailwindcss"` instead of the first two imports when the host chooses Preflight. Import `tokens.css` separately in either case. Ensure Tailwind scans the host’s JSX. The adapter supplies `bg-ui-surface`, `text-ui-primary`, `gap-ui-md`, `p-ui-4`, `rounded-ui-panel` and the rest of the generated color/space/radius/type aliases. Both tools read the same provider variables. Put utilities on layout wrappers; use component props for internal appearance to avoid competing declarations.

```tsx
<section className="grid gap-ui-md rounded-ui-panel bg-ui-surface p-ui-md">
  <Heading2>What do you want more of in 2027?</Heading2>
  <Body>Pick up to three.</Body>
  <ChoiceGroup label="Choose your priorities" options={options}
    maxSelections={3} value={answers} onChange={setAnswers} />
  <div className="flex justify-end"><Button type="submit">Next</Button></div>
</section>
```

Portfolio media helpers are **maximum-width** queries: 1024, 768, 640, 540 and 480px (plus mobileShort under 870px high). Tailwind’s default named variants are minimum-width and may use different units/values. At 768px both portfolio smallTablet and Tailwind md may apply. Check immediately below, at and above each boundary. Responsive headings keep their visual scale when their semantic element changes; an explicit typography size bypasses the responsive default.

## Fonts

Opt-in `fonts.css` contains local Amatic SC 400/700 and Nunito 200–700. The package includes the source portfolio’s Latin WOFF2 files and both SIL Open Font License notices. Upstream licenses permit bundling under their terms: [Amatic SC](https://github.com/google/fonts/blob/main/ofl/amaticsc/OFL.txt) and [Nunito](https://github.com/google/fonts/blob/main/ofl/nunito/OFL.txt). Fonts are not loaded by the JS entry. Applications needing other scripts must supply broader font subsets.

If Next.js already registers these fonts with `next/font/local`, omit `fonts.css` and set `fonts.heading` and `fonts.body` to the generated font family strings or host font variables. Do not register the same files twice. System monospace remains the code role. Configure your bundler to preserve/process relative CSS font URLs; verify requests when testing the tarball.

## Next.js SSR

Keep Next.js imports in the host. Enable `compiler.styledComponents` and wrap client components with a registry like this, alongside the provider:

```tsx
"use client";
import { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";

export default function Registry({ children }: { children: React.ReactNode }) {
  const [sheet] = useState(() => new ServerStyleSheet());
  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement();
    sheet.instance.clearTag();
    return <>{styles}</>;
  });
  if (typeof window !== "undefined") return <>{children}</>;
  return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;
}
```

The host root layout imports tokens and optionally fonts, establishes document defaults and wraps children in Registry and ThemeProvider. Dialog portals mount after hydration and receive their originating variables, mode and React theme context. Native modal dialogs require modern browser `showModal()` support. Real SSR/hydration and browser focus containment remain verification gates; DOM tests simulate the dialog API.

## Troubleshooting

Unstyled components usually mean missing tokens.css. Missing utilities mean the Tailwind adapter or source scanning is absent. Incorrect font families usually mean double loading or missing host overrides. Prefer one installed React/styled-components runtime; inspect the consumer lockfile if contexts or hooks fail. Root inline style wins over instance part style; classes and styled extensions use normal cascade order. A theme does not change unrelated siblings or reset a page.
