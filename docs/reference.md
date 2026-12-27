# Portfolio reference inventory

Read from `../portfolio` at implementation time. There is no runtime or package dependency on that checkout. The portfolio is unchanged.

| Reference | Captured behavior / discrepancy |
| --- | --- |
| lib/colors.ts, app/GlobalStyle.tsx | All 15 light/dark roles preserved, including primary/accent hover, soft fills, on-primary and surface-muted. New status/focus/disabled/selected/active roles are package foundations. |
| lib/font.ts, assets/fonts | Amatic SC display, local Nunito body, system mono; current code overrides older documentation claiming system body fonts. Sizes, weights and line heights preserved. Framework-specific next/font calls stay in the host. |
| lib/spacing.ts, radius.ts, app/layout.tsx | 4px rhythm, numeric space variable suffixes and small/medium/large aliases retained. Short radius aliases support the public API. Symmetric radii only. |
| lib/media.ts | Maximum-width named helpers retained, including mobileShort. |
| ui/Typography.tsx | Heading1–3, Body, SmallText and Caption preserve base styling and mobile heading steps. New explicit size/weight/align/as props separate appearance and semantics. The larger portfolio typography family is outside the initial set. |
| ui/TagLabel.tsx | Default remains a SmallText span with space-1/space-3 padding and muted text. The style guide’s pill-tag guidance does not imply a filled default in running code. Optional variants are new. |
| ui/ContentImage files | Paired component/styles convention and transient visual props used for Button. ContentImage remains app-owned pending another consumer. |
| StyledComponentsRegistry.tsx | Registry pattern documented for a host; Next.js excluded from shared runtime. |
| GlobalStyle.tsx | Selection styling is demonstrated in Storybook. Reset, scrollbars, page sizing, custom cursor, persistence and host-wide transitions are deliberately not shipped as token CSS. |

New designs: Button, IconButton, ChoiceGroup, TextInput treatment, TextArea, Field, Slider, ProgressBar, ThemeToggle and Dialog. They use portfolio foundations; their fidelity is not claimed against nonexistent portfolio equivalents. Typography and transparent TagLabel are the direct fidelity examples.

Storybook’s first milestone places a portfolio introduction beside a For the Plot style quiz, supplies the three-answer rule as a prop and includes an intentionally long choice. The example content and quiz data are consumer fixtures. ThemesAndModes repeats identical markup under both themes and modes; NestedOverrides exercises defaults and scoped patches. A second isolated host enables Preflight, while the main host omits it.

After explicit preview authorization, the first milestone was captured in headless Chrome at 1440×1000. No side-by-side capture against the original portfolio or mobile reference has been taken. Before expanding or adopting, compare both modes at 320px and desktop, select three answers, tab through every control, switch theme without losing focus/answers, and inspect both sides of every breakpoint.
