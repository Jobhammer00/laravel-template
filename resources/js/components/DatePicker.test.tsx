import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import DatePicker from '@/components/DatePicker';

let current = '';

function Picker({ initial }: { initial: string }) {
    const [value, setValue] = useState(initial);
    current = value;

    return <DatePicker id="starts_at" value={value} onChange={setValue} />;
}

const trigger = () => document.getElementById('starts_at')!;

describe('DatePicker', () => {
    it('shows the date the Dutch way round', () => {
        render(<Picker initial="2026-11-06" />);

        expect(trigger().textContent).toBe('06-11-2026');
    });

    it('shows the placeholder without a date', () => {
        render(<Picker initial="" />);

        expect(trigger().textContent).toBe('Kies een datum');
        expect(screen.queryByLabelText('Datum wissen')).toBeNull();
    });

    it('picks a day from the calendar and closes it', async () => {
        render(<Picker initial="2026-11-06" />);

        await act(async () => fireEvent.click(trigger()));
        const day = document.querySelector<HTMLButtonElement>(
            'td[data-day="2026-11-20"] button',
        )!;
        await act(async () => fireEvent.click(day));

        expect(current).toBe('2026-11-20');
        expect(document.querySelector('[role=grid]')).toBeNull();
    });

    it('clears the date', () => {
        render(<Picker initial="2026-11-06" />);

        fireEvent.click(screen.getByLabelText('Datum wissen'));

        expect(current).toBe('');
    });
});
