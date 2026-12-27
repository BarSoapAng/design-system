import { describe, expect, it } from "vitest";
import { createTheme, defaultTheme, getAutomaticForegrounds, resolveTheme, themeVariables, withResolvedForegrounds } from "./tokens.js";

describe("theme patches", () => {
  it("retains omitted parent values when nesting created themes", () => {
    const parent = createTheme({ fonts: { body: "Parent" }, spacing: { 4: "20px" }, components: { Button: { defaultProps: { size: "lg", variant: "outline" }, styles: { root: { fontWeight: 700 } } } } });
    const child = resolveTheme(parent, createTheme({ components: { Button: { defaultProps: { variant: "soft" } } } }));
    expect(child.fonts.body).toBe("Parent");
    expect(child.spacing[4]).toBe("20px");
    expect(child.components.Button).toEqual({ defaultProps: { size: "lg", variant: "soft" }, styles: { root: { fontWeight: 700 } } });
    expect(parent.components.Button?.defaultProps?.variant).toBe("outline");
    expect(defaultTheme.components).toEqual({});
  });
  it("derives changed brand roles per mode and respects explicit dependent roles", () => {
    const theme = createTheme({ colors: { light: { primary: "#ffffff", primaryHover: "#abcdef" }, dark: { primary: "#000000" } } });
    expect(theme.colors.light.onPrimary).toBe("#000000");
    expect(theme.colors.dark.onPrimary).toBe("#ffffff");
    expect(theme.colors.light.primaryHover).toBe("#abcdef");
    expect(theme.colors.dark.primaryHover).toContain("color-mix");
    expect(theme.colors.light.accent).toBe(defaultTheme.colors.light.accent);
    expect(defaultTheme.colors.light.primary).toBe("#a94065");
  });
  it("re-derives inherited states when the child changes primary", () => {
    const child = resolveTheme(createTheme({ colors: { light: { primary: "#ffffff", primaryHover: "#eeeeee" } } }), { colors: { light: { primary: "#000000" } } });
    expect(child.colors.light.primaryHover).not.toBe("#eeeeee");
    expect(child.colors.light.onPrimary).toBe("#ffffff");
  });
  it("maps the actual portfolio variable names and aliases", () => {
    const vars = themeVariables(createTheme({ radius: { lg: "12px" }, spacing: { 4: "20px" } }), "dark");
    expect(vars["--space-4"]).toBe("20px");
    expect(vars["--radius-large"]).toBe("12px");
    expect(vars["--radius-lg"]).toBe("12px");
    expect(vars["--font-display"]).toContain("Amatic");
    expect(vars["--color-surface-muted"]).toBe(defaultTheme.colors.dark.surfaceMuted);
  });
  it("preserves automatic foreground metadata when passing browser-resolved themes to children", () => {
    const parent = withResolvedForegrounds(createTheme({ colors: { light: { primary: "var(--brand)" } } }), "light", { onPrimary: "#ffffff" });
    const child = resolveTheme(parent, {});
    expect([...getAutomaticForegrounds(child, "light")]).toEqual(["onPrimary"]);
    const explicit = resolveTheme(parent, { colors: { light: { onPrimary: "#123456" } } });
    expect([...getAutomaticForegrounds(explicit, "light")]).toEqual([]);
  });
});
