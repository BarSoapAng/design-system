# Component contracts

All exported standalone components forward refs and native attributes. Typography exports named primitives and supports `as`, `size`, `weight`, `align`, className and inline styles independently of semantic heading level. Visual props are consumed before native DOM rendering. TextInput and Slider refs point to their native input elements; their className/style target a wrapper.

| Component | Stable parts | Behavior |
| --- | --- | --- |
| Heading1–3, Body, SmallText, Caption | root | Amatic SC headings, Nunito copy; extend with styled(Body) or styled(SmallText) |
| TagLabel | root | Transparent portfolio default; optional sizes, solid/outline/soft/ghost/link treatments; no interactive semantics |
| Button, IconButton | root, leadingIcon, trailingIcon | xs–xl, solid/outline/soft/ghost/link, color, radius, fullWidth, loading; icons hidden from accessibility tree |
| ChoiceGroup | root, legend, option, indicator, label, feedback | Native fieldset/legend/checkboxes; standard/card, orientation/gap, controlled selections and optional limit |
| TextInput | root, input, leadingAdornment, trailingAdornment | Native input attributes, htmlSize, size/radius/color/fullWidth and adornments |
| TextArea | root | Native textarea, autosize or resize, size/radius/color/fullWidth |
| Field | root, label, hint, error | Render prop supplies label/hint/error relationships to its control |
| Slider | root, track, thumb | Native range input handles keyboard and form behavior; real DOM track/thumb for visual customization |
| ProgressBar | root, track, fill | Named progressbar, clamped value and positive maximum |
| ThemeToggle | root, icon | Dark mode pressed state, custom light/dark icons; host controls mode/persistence |
| Dialog | root, overlay, content | Controlled native modal, content width, portal scope and focus return |

Each component exposes a public Props and Part type. `classNames`/`styles` are checked maps of these parts. Root style precedence is theme CSS rules → instance `styles.root` → instance `style`. Non-root instance styles follow theme part rules. Classes and `styled(Component)` participate in the normal CSS cascade. Theme part styles are CSS rules, allowing normal styled extensions; they are not forced inline.

Visual defaults resolve from built-in defaults through parent and child `components.Name.defaultProps`, then explicit defined instance props. Component-specific variant types reject unsupported options. Radius accepts none/sm/md/lg/pill/circle or CSS lengths; all corners share the same value. Color accepts semantic theme role names or any CSS color. See integration notes for custom foreground/contrast responsibilities.

Choice options expose `data-selected="true|false"`; loading buttons expose `data-loading` and `aria-busy`. Selection is communicated with the native checkbox as well as fill/border. At a limit, unchecked choices stay in the tab sequence, expose aria-disabled and refer to explanatory feedback; activation cannot exceed the limit. Deselection remains available. Provide unique option values and controlled values drawn from those options. The host chooses policy (for example, maxSelections=3).

Use Field to associate labels and messages:

```tsx
<Field label="Your name" hint="How should we address you?" error={error}>
  {(field) => <TextInput {...field} autoComplete="name" required />}
</Field>
```

Supply accessible names for IconButton, Slider, ProgressBar and every input. Dialog needs aria-label or aria-labelledby and a visible close action. Button defaults to type=button; use type=submit intentionally. Loading disables activation and adds status text. Native disabled/readOnly/invalid states are available where applicable. Decorative adornments should be aria-hidden in the host; meaningful adornments need accessible text. Controls retain visible focus. Motion is disabled for reduced-motion preferences; the package applies no page-wide animation, custom cursor or reset.

Stories include size/variant matrices, long labels, limits, loading, disabled and invalid fields. Hover, focus-visible and pressed states use real interaction; inspect them with a pointer and keyboard rather than forcing misleading data attributes. Browser checks, including dialog inertness and keyboard containment, are still pending authorization.
