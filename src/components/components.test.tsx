import { useState, createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, ChoiceGroup, Dialog, Field, TextInput, TextArea, ProgressBar, Slider, IconButton, Heading1, ThemeProvider, ThemeToggle, createTheme, useTheme } from "../index.js";
import { renderToString } from "react-dom/server";
import { styled } from "styled-components";

describe("interactive controls", () => {
  it("supports checkbox keyboard selection, limits and deselection", async () => {
    function Quiz() {
      const [value, onChange] = useState<string[]>([]);
      return <ChoiceGroup label="Priorities" maxSelections={3} options={["A", "B", "C", "D"].map((label) => ({ label, value: label }))} value={value} onChange={onChange} />;
    }
    render(<Quiz />);
    const user = userEvent.setup();
    await user.tab(); await user.keyboard(" ");
    await user.tab(); await user.keyboard(" ");
    await user.tab(); await user.keyboard(" ");
    await user.tab(); await user.keyboard(" ");
    expect(screen.getAllByRole("checkbox").filter((node) => (node as HTMLInputElement).checked)).toHaveLength(3);
    expect(screen.getByRole("status").textContent).toContain("Limit reached");
    await user.click(screen.getByRole("checkbox", { name: "A" }));
    await user.click(screen.getByRole("checkbox", { name: "D" }));
    expect((screen.getByRole("checkbox", { name: "D" }) as HTMLInputElement).checked).toBe(true);
  });
  it("keeps native fields, refs, labels and error relationships", async () => {
    const ref = createRef<HTMLInputElement>();
    render(<Field label="Name" hint="Your preferred name" error="Required">{(props) => <TextInput {...props} ref={ref} htmlSize={20} size="sm" leadingAdornment="@" name="name" autoComplete="name" />}</Field>);
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(ref.current).toBe(input);
    expect(input.getAttribute("size")).toBe("20");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toContain("error");
    expect(input.hasAttribute("radius")).toBe(false);
    await userEvent.setup().type(input, "Angela");
    expect(ref.current?.value).toBe("Angela");
  });
  it("preserves control identity, focus and values on theme and mode updates", async () => {
    const { rerender } = render(<ThemeProvider><TextInput aria-label="Name" /></ThemeProvider>);
    const input = screen.getByRole("textbox");
    await userEvent.setup().type(input, "Angela");
    rerender(<ThemeProvider mode="dark" theme={{ fonts: { body: "Arial" } }}><TextInput aria-label="Name" /></ThemeProvider>);
    expect(screen.getByRole("textbox")).toBe(input);
    expect(document.activeElement).toBe(input);
    expect((input as HTMLInputElement).value).toBe("Angela");
    expect(input.closest("[data-theme]")?.getAttribute("data-theme")).toBe("dark");
  });
  it("applies instance part styles before root style and consumes visual props", () => {
    render(<ThemeProvider theme={{ components: { Button: { defaultProps: { size: "lg", variant: "outline" }, styles: { root: { fontWeight: 700 } } } } }}>
      <Button size="sm" radius="pill" styles={{ root: { padding: "20px" } }} style={{ padding: "30px" }} classNames={{ root: "part" }} className="instance">Save</Button>
    </ThemeProvider>);
    const button = screen.getByRole("button");
    expect(button.style.padding).toBe("30px");
    expect(button.className).toContain("part instance");
    expect(button.hasAttribute("size")).toBe(false);
    expect(button.hasAttribute("radius")).toBe(false);
  });
  it("prevents loading button submission and exposes progress bounds", () => {
    const click = vi.fn();
    render(<><Button loading onClick={click}>Save</Button><ProgressBar aria-label="Completion" value={200} max={100} /></>);
    fireEvent.click(screen.getByRole("button"));
    expect(click).not.toHaveBeenCalled();
    expect(screen.getByRole("button").getAttribute("data-loading")).toBe("true");
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
  it("resizes an autosizing textarea without losing native events", () => {
    const input = vi.fn();
    render(<TextArea aria-label="Notes" autosize onInput={input} />);
    const area = screen.getByRole("textbox");
    Object.defineProperty(area, "scrollHeight", { value: 80 });
    fireEvent.input(area, { target: { value: "Longer notes" } });
    expect(area.style.height).toBe("80px");
    expect(input).toHaveBeenCalledOnce();
  });
  it("applies icon-specific themed parts as CSS and allows styled extensions", () => {
    const Extended = styled(IconButton)`font-weight: 900;`;
    render(<ThemeProvider theme={{ components: { IconButton: { defaultProps: { size: "xl" }, styles: { root: { fontWeight: 800 }, leadingIcon: { fontWeight: 600 } } } } }}>
      <Extended aria-label="Add" leadingIcon="+" />
    </ThemeProvider>);
    const button = screen.getByRole("button");
    expect(button.style.fontWeight).toBe("");
    expect(getComputedStyle(button).fontWeight).toBe("900");
    expect(getComputedStyle(button.querySelector("span")!).fontWeight).toBe("600");
    expect(button.hasAttribute("size")).toBe(false);
  });
  it("exposes real slider part classes and forwards native refs and change events", () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(<Slider aria-label="Volume" ref={ref} defaultValue={35} onChange={onChange} classNames={{ track: "test-track", thumb: "test-thumb" }} styles={{ thumb: { width: "30px" } }} />);
    expect(screen.getByRole("slider")).toBe(ref.current);
    expect(document.querySelector(".test-track .test-thumb")).not.toBeNull();
    expect((document.querySelector(".test-thumb") as HTMLElement).style.width).toBe("30px");
    fireEvent.change(ref.current!, { target: { value: "60" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect(ref.current?.value).toBe("60");
  });
  it("keeps a heading's visual scale independent of its semantic element", () => {
    const { rerender } = render(<Heading1 as="h2">Title</Heading1>);
    const before = screen.getByRole("heading", { level: 2 }).className;
    rerender(<Heading1 as="h3">Title</Heading1>);
    expect(screen.getByRole("heading", { level: 3 }).className).toBe(before);
  });
});

describe("theme scopes", () => {
  function Probe({ name }: { name: string }) {
    const { theme, mode, resolvedMode } = useTheme();
    return <output aria-label={name}>{JSON.stringify({ body: theme.fonts.body, space: theme.spacing[4], mode, resolvedMode })}</output>;
  }
  it("isolates siblings and inherits partial themes and modes", () => {
    render(<ThemeProvider theme={{ fonts: { body: "Parent" } }} mode="dark">
      <ThemeProvider theme={createTheme({ spacing: { 4: "20px" } })}><Probe name="child" /></ThemeProvider>
      <ThemeProvider><Probe name="sibling" /></ThemeProvider>
    </ThemeProvider>);
    expect(JSON.parse(screen.getByLabelText("child").textContent!)).toEqual({ body: "Parent", space: "20px", mode: "dark", resolvedMode: "dark" });
    expect(JSON.parse(screen.getByLabelText("sibling").textContent!).space).toBe("1rem");
  });
  it("listens to OS changes only in system mode", () => {
    let change: (() => void) | undefined;
    const query = { matches: false, addEventListener: vi.fn((_, fn) => { change = fn; }), removeEventListener: vi.fn() };
    vi.mocked(window.matchMedia).mockReturnValueOnce(query as unknown as MediaQueryList);
    const { rerender } = render(<ThemeProvider mode="system"><Probe name="mode" /></ThemeProvider>);
    act(() => { query.matches = true; change?.(); });
    expect(screen.getByLabelText("mode").textContent).toContain('"resolvedMode":"dark"');
    rerender(<ThemeProvider mode="light"><Probe name="mode" /></ThemeProvider>);
    expect(query.removeEventListener).toHaveBeenCalledOnce();
    expect(screen.getByLabelText("mode").textContent).toContain('"resolvedMode":"light"');
  });
  it("lets the host own theme toggle persistence", async () => {
    const onModeChange = vi.fn();
    render(<ThemeProvider mode="dark"><ThemeToggle onModeChange={onModeChange} /></ThemeProvider>);
    await userEvent.setup().click(screen.getByRole("button", { name: "Dark mode" }));
    expect(onModeChange).toHaveBeenCalledWith("light");
  });
  it("copies originating theme to a dialog portal and returns focus", async () => {
    function Example() {
      const [open, setOpen] = useState(false);
      return <ThemeProvider theme={{ spacing: { 4: "23px" } }} mode="dark"><Button onClick={() => setOpen(true)}>Open</Button>
        <Dialog open={open} onClose={() => setOpen(false)} aria-label="Settings"><Button onClick={() => setOpen(false)}>Close</Button></Dialog>
      </ThemeProvider>;
    }
    render(<Example />);
    const user = userEvent.setup();
    const trigger = screen.getByRole("button", { name: "Open" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog.parentElement).toBe(document.body);
    expect(dialog.getAttribute("data-theme")).toBe("dark");
    expect(dialog.style.getPropertyValue("--space-4")).toBe("23px");
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(document.activeElement).toBe(trigger);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("inherits the server's initial system appearance in nested scopes", () => {
    const html = renderToString(<ThemeProvider mode="system" initialMode="dark"><ThemeProvider><Probe name="server" /></ThemeProvider></ThemeProvider>);
    expect(html.match(/data-theme="dark"/g)).toHaveLength(2);
    expect(html).not.toContain('data-theme="light"');
  });
  it("keeps dialogs out of server output and opens initially open portals after mount", () => {
    expect(renderToString(<Dialog open onClose={() => {}} aria-label="Server dialog" />)).toBe("");
    render(<Dialog open onClose={() => {}} aria-label="Mounted dialog"><Button>Close</Button></Dialog>);
    expect(screen.getByRole("dialog", { name: "Mounted dialog" })).toBeTruthy();
  });
  it("resolves browser color foregrounds and preserves explicit overrides", () => {
    render(<ThemeProvider theme={{ colors: { light: { primary: "white" } } }}><Button>Automatic</Button>
      <ThemeProvider theme={{ colors: { light: { onPrimary: "#123456" } } }}><Button>Explicit</Button></ThemeProvider>
    </ThemeProvider>);
    const automatic = screen.getByRole("button", { name: "Automatic" }).closest<HTMLElement>("[data-theme]");
    const explicit = screen.getByRole("button", { name: "Explicit" }).closest<HTMLElement>("[data-theme]");
    expect(automatic?.style.getPropertyValue("--color-on-primary")).toBe("#000000");
    expect(explicit?.style.getPropertyValue("--color-on-primary")).toBe("#123456");
  });
});
