import { Button, ChoiceGroup, Slider, TextInput, createTheme } from "../src/index.js";

export const valid = <><Button color="var(--brand)" size="sm" variant="soft" radius="20px" styles={{ leadingIcon: { color: "red" } }}>Save</Button><TextInput size="md" htmlSize={20} /><Slider classNames={{ thumb: "thumb" }} /></>;
export const theme = createTheme({ components: { Button: { defaultProps: { variant: "outline" } }, ChoiceGroup: { defaultProps: { variant: "card" } } } });
// @ts-expect-error Unsupported button variant.
export const badVariant = <Button variant="card">Save</Button>;
// @ts-expect-error Unsupported part.
export const badPart = <Button styles={{ label: {} }}>Save</Button>;
// @ts-expect-error Native numeric size is named htmlSize.
export const badSize = <TextInput size={20} />;
// @ts-expect-error ChoiceGroup specializes variants.
export const badChoice = <ChoiceGroup label="Choose" options={[]} value={[]} onChange={() => {}} variant="solid" />;
// @ts-expect-error Theme default props retain component-specific variants.
export const badTheme = createTheme({ components: { Button: { defaultProps: { variant: "card" } } } });
