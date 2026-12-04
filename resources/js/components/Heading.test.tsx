import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Heading from '@/components/Heading';

describe('Heading', () => {
    it('shows the title with its description', () => {
        const { container } = render(
            <Heading title="Profiel" description="Naam en e-mailadres" />,
        );

        expect(container.querySelector('h2')?.textContent).toBe('Profiel');
        expect(container.querySelector('p')?.textContent).toBe(
            'Naam en e-mailadres',
        );
    });

    it('leaves out the description and spacing in the small variant', () => {
        const { container } = render(
            <Heading title="Profiel" variant="small" />,
        );

        expect(container.querySelector('p')).toBeNull();
        expect([...container.querySelector('header')!.classList]).toEqual([]);
    });
});
