import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AppLayout from '@/layouts/AppLayout';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({
        url: '/products/1',
        props: {
            name: 'Laravel',
            sidebarOpen: true,
            auth: {
                user: { id: 1, name: 'Piet Jansen' },
                roleLabel: 'Admin',
                permissions: [],
            },
        },
    }),
}));

describe('AppLayout', () => {
    it('shows the page in the sidebar layout with a way back', () => {
        const { container } = render(
            <AppLayout
                breadcrumbs={[
                    { title: 'Producten', href: '/products' },
                    { title: 'Rolluik', href: '/products/1' },
                ]}
            >
                <p>Inhoud</p>
            </AppLayout>,
        );

        expect(
            container
                .querySelector('a[aria-label=Terug]')
                ?.getAttribute('href'),
        ).toBe('/products');
        expect(
            container.querySelector('[data-slot=sidebar-inset] p')?.textContent,
        ).toBe('Inhoud');
    });
});
