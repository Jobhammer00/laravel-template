import { act, fireEvent, render } from '@testing-library/react';
import { useState } from 'react';
import { expect, it } from 'vitest';
import { ColorPicker } from '@/components/ui/color-picker';

let current = '';
let setFromOutside: (value: string) => void = () => {};

function Picker({ label, initial }: { label: string; initial: string }) {
    const [value, setValue] = useState(initial);
    current = value;
    setFromOutside = setValue;

    return <ColorPicker label={label} value={value} onChange={setValue} />;
}

const find = <T extends Element>(selector: string): T =>
    document.querySelector<T>(selector)!;

const open = () => act(async () => fireEvent.click(find('button')));

const toRgb = () =>
    act(async () =>
        fireEvent.click(find('button[aria-label="Toon als RGB"]')),
    );

it('opens on a HEX field and gives the picked colour back as HEX', async () => {
    render(<Picker label="Kleur van Antraciet" initial="#383E42" />);

    await open();

    const hex = find<HTMLInputElement>(
        'input[aria-label="HEX-code van Kleur van Antraciet"]',
    );
    expect(hex.value.toUpperCase()).toBe('#383E42');

    fireEvent.change(hex, { target: { value: '#ff0000' } });
    fireEvent.blur(hex);

    expect(current).toBe('#FF0000');
    expect(
        find('button[aria-haspopup]').getAttribute('aria-label'),
    ).toBe('Kleur van Antraciet: #FF0000');
});

it('switches to RGB fields and takes a channel from there', async () => {
    render(<Picker label="Kleur van Wit" initial="#F1F0EA" />);

    await open();
    await toRgb();

    const red = find<HTMLInputElement>('input[aria-label="R van Kleur van Wit"]');
    expect(red.value).toBe('241');

    fireEvent.change(red, { target: { value: '0' } });
    fireEvent.blur(red);

    expect(current).toBe('#00F0EA');
});

it('follows a colour set from outside and ignores an invalid channel', async () => {
    render(<Picker label="Kleur" initial="#000000" />);

    act(() => setFromOutside('geen kleur'));
    act(() => setFromOutside('#FF0000'));
    await open();
    await toRgb();

    expect(find<HTMLInputElement>('input[aria-label="R van Kleur"]').value).toBe(
        '255',
    );

    const green = find<HTMLInputElement>('input[aria-label="G van Kleur"]');
    fireEvent.change(green, { target: { value: '300' } });
    fireEvent.blur(green);

    expect(current).toBe('#FF0000');
});
