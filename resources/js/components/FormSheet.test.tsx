import { act, fireEvent, render } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import FormSheet from '@/components/FormSheet';

let open = true;
const onSubmit = vi.fn();

function Sheet({ dirty }: { dirty: boolean }) {
    const [value, setValue] = useState(true);
    open = value;

    return (
        <FormSheet
            title="Variabele bewerken"
            description="Pas de variabele aan"
            dirty={dirty}
            processing={false}
            open={value}
            onOpenChange={setValue}
            onSubmit={onSubmit}
        >
            <input name="name" />
        </FormSheet>
    );
}

const button = (text: string): HTMLButtonElement =>
    [...document.querySelectorAll('button')].find(
        (element) => element.textContent?.trim() === text,
    )!;

const click = (text: string) => act(async () => fireEvent.click(button(text)));

describe('FormSheet', () => {
    it('submits the form with the save button', async () => {
        render(<Sheet dirty={false} />);

        await click('Opslaan');

        expect(onSubmit).toHaveBeenCalledOnce();
        expect(document.body.textContent).toContain('Variabele bewerken');
    });

    it('closes right away on cancel without changes', async () => {
        render(<Sheet dirty={false} />);

        await click('Annuleren');

        expect(open).toBe(false);
    });

    it('asks before throwing away unsaved changes', async () => {
        render(<Sheet dirty />);

        await click('Annuleren');

        expect(open).toBe(true);
        expect(document.body.textContent).toContain('Wijzigingen weggooien?');

        await click('Weggooien');

        expect(open).toBe(false);
    });
});
