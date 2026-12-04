import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PageHeader from '@/components/PageHeader';

describe('PageHeader', () => {
    it('shows the title, and the actions only when given', () => {
        const bare = render(<PageHeader title="Producten" />).container;
        const withActions = render(
            <PageHeader title="Producten">
                <button>Nieuw product</button>
            </PageHeader>,
        ).container;

        expect(bare.querySelector('h1')?.textContent).toBe('Producten');
        expect(bare.querySelectorAll('div')).toHaveLength(1);
        expect(withActions.querySelector('button')?.textContent).toBe(
            'Nieuw product',
        );
    });
});
