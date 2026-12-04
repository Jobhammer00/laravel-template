import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Breadcrumbs from '@/components/Breadcrumbs';

describe('Breadcrumbs', () => {
    it('links every crumb but the last, which is the current page', () => {
        const { container } = render(
            <Breadcrumbs
                breadcrumbs={[
                    { title: 'Producten', href: '/products' },
                    { title: 'Rolluik', href: '/products/1' },
                    { title: 'Bewerken', href: '/products/1/edit' },
                ]}
            />,
        );

        expect(
            [...container.querySelectorAll('a')].map((link) => [
                link.textContent,
                link.getAttribute('href'),
            ]),
        ).toEqual([
            ['Producten', '/products'],
            ['Rolluik', '/products/1'],
        ]);
        expect(
            container.querySelector('[aria-current=page]')?.textContent,
        ).toBe('Bewerken');
        expect(container.querySelectorAll('[role=presentation]')).toHaveLength(
            2,
        );
    });
});
