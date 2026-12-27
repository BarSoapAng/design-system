import { useState, createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, ChoiceGroup, Dialog, Field, TextInput, TextArea, ProgressBar, ThemeProvider, ThemeToggle, createTheme, useTheme } from "../index.js";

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
});
