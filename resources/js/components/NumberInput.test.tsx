import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NumberInput from '@/components/NumberInput';

function field(decimals: number) {
    const view = render(
        <NumberInput decimals={decimals} value={null} onChange={() => {}} />,
    );

    return { ...view, input: view.container.querySelector('input')! };
}

function type(
    input: HTMLInputElement,
    data: string,
    inputType = 'insertText',
): InputEvent {
    const event = new InputEvent('beforeinput', {
        data,
        inputType,
        bubbles: true,
        cancelable: true,
    });
    act(() => {
        input.dispatchEvent(event);
    });

    return event;
}

describe('NumberInput', () => {
    it('types a dot as the decimal comma, so 2.5 does not become 25', () => {
        const { input } = field(4);
        fireEvent.change(input, { target: { value: '2' } });
        input.setSelectionRange(1, 1);

        type(input, '.');

        expect(input.value).toBe('2,');
    });

    it('pastes 2.5 as 2,5', () => {
        const { input } = field(4);

        type(input, '2.5', 'insertFromPaste');

        expect(input.value).toBe('2,5');
    });

    it('refuses decimals in a whole number with a message, instead of dropping the comma', () => {
        const { input, container } = field(0);
        fireEvent.change(input, { target: { value: '12' } });

        const event = type(input, ',');
        type(input, '5');

        expect(event.defaultPrevented).toBe(true);
        expect(input.value).toBe('12');
        // Still shown after the next digit, so 125 does not go unnoticed.
        expect(container.textContent).toContain(
            'Een geheel getal heeft geen decimalen.',
        );

        type(input, '', 'deleteContentBackward');

        expect(container.textContent).not.toContain('Een geheel getal');
    });

    it('drops the message when the field becomes a decimal', () => {
        const { input, container, rerender } = field(0);
        type(input, ',');

        rerender(<NumberInput decimals={4} value={null} onChange={() => {}} />);

        expect(container.textContent).not.toContain('Een geheel getal');
    });

    it('passes the typed number on and shows an outside value in Dutch notation', () => {
        let value: number | null = null;
        const { container, rerender } = render(
            <NumberInput
                decimals={2}
                value={1234.5}
                onChange={(next) => (value = next)}
            />,
        );
        const input = container.querySelector('input')!;

        expect(input.value).toBe('1234,5');

        fireEvent.change(input, { target: { value: '3,25' } });
        expect(value).toBe(3.25);

        rerender(<NumberInput decimals={2} value={null} onChange={() => {}} />);
        expect(input.value).toBe('');
    });
});
