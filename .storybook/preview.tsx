import type { Preview } from "@storybook/react-vite";
import { ThemeProvider } from "../src/lib/ThemeProvider.js";
import { editorialTheme } from "../src/examples/themes.js";
import "../src/styles/tokens.css";
import "../src/styles/fonts.css";
import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    theme: { toolbar: { title: "Theme", items: ["farmhouse", "editorial"] } },
    mode: { toolbar: { title: "Mode", items: ["light", "dark", "system"] } },
  },
  initialGlobals: { theme: "farmhouse", mode: "light" },
  decorators: [(Story, context) => <ThemeProvider theme={context.globals.theme === "editorial" ? editorialTheme : undefined} mode={context.globals.mode}>
    <div className="story-host"><Story /></div>
  </ThemeProvider>],
  parameters: { layout: "fullscreen" },
};
export default preview;
