import { fireEvent, render } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import SearchField from '@/components/SearchField';

let query = '';

function Field() {
    const [value, setValue] = useState('');
    query = value;

    return (
        <SearchField
            placeholder="Zoek product"
            count="12 producten"
            value={value}
            onChange={setValue}
        />
    );
}

describe('SearchField', () => {
    it('updates the query while typing and shows the count', () => {
        const { container } = render(<Field />);
        const input = container.querySelector('input')!;

        fireEvent.change(input, { target: { value: 'rol' } });

        expect(query).toBe('rol');
        expect(input.getAttribute('aria-label')).toBe('Zoek product');
        expect(container.textContent).toContain('12 producten');
    });

    it('is lower in the small size', () => {
        const { container } = render(
            <SearchField
                placeholder="Zoek"
                size="sm"
                value=""
                onChange={() => {}}
            />,
        );

        expect(container.querySelector('label')!.classList).toContain('h-8');
    });
});
