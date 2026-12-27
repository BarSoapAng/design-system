import { useState } from "react";
import Slider from "../forms/Slider.js";
import ProgressBar from "./ProgressBar.js";
import ThemeToggle from "./ThemeToggle.js";
import { ThemeProvider } from "../../lib/ThemeProvider.js";

export default { title: "Controls/Slider, progress and theme toggle", parameters: { docs: { description: { component: "Slider parts: root wrapper, track, thumb. Ref and native events target the transparent native range input; the visible track/thumb have real class and style hooks. Arrow keys, Home and End follow native range behavior. ProgressBar parts: root, track, fill; supply an accessible name. ThemeToggle parts: root, icon; aria-pressed exposes dark mode and onModeChange lets the host persist it. Custom icons are aria-hidden." } } } };
export const Interactive = { render: function Example() {
  const [value, setValue] = useState(40);
  const [mode, setMode] = useState<"light" | "dark">("light");
  return <ThemeProvider mode={mode}><div className="grid gap-ui-md"><Slider aria-label="Completion" value={value} onChange={(event) => setValue(event.currentTarget.valueAsNumber)} /><ProgressBar aria-label="Completion" value={value} /><Slider aria-label="Disabled slider" disabled defaultValue={20} /><ThemeToggle onModeChange={setMode} /></div></ThemeProvider>;
} };
