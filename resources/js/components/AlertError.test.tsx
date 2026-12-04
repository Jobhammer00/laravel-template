import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AlertError from '@/components/AlertError';

describe('AlertError', () => {
    it('lists each error once under the default title', () => {
        const { container } = render(
            <AlertError errors={['Mislukt', 'Mislukt', 'Te laat']} />,
        );

        expect(container.textContent).toContain('Something went wrong.');
        expect(
            [...container.querySelectorAll('li')].map(
                (item) => item.textContent,
            ),
        ).toEqual(['Mislukt', 'Te laat']);
    });

    it('shows a given title', () => {
        const { container } = render(
            <AlertError errors={[]} title="Opslaan mislukt" />,
        );

        expect(container.textContent).toContain('Opslaan mislukt');
    });
});
