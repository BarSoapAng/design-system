import type { StorybookConfig } from "@storybook/react-vite";
import tailwind from "@tailwindcss/vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.tsx"],
  framework: "@storybook/react-vite",
  addons: ["@storybook/addon-docs"],
  viteFinal: async (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwind()] }),
};
export default config;
