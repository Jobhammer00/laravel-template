import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AppSidebarLayout from '@/layouts/app/AppSidebarLayout';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({
        url: '/products',
        props: {
            name: 'Laravel',
            sidebarOpen: true,
            auth: {
                user: { id: 1, name: 'Piet Jansen' },
                roleLabel: 'Admin',
                permissions: ['view_products'],
            },
        },
    }),
}));

describe('AppSidebarLayout', () => {
    it('shows the page next to the sidebar, under its breadcrumbs', () => {
        const { container } = render(
            <AppSidebarLayout
                breadcrumbs={[{ title: 'Producten', href: '/products' }]}
            >
                <p>Inhoud</p>
            </AppSidebarLayout>,
        );

        expect(
            container.querySelector('[data-slot=sidebar-wrapper]')?.textContent,
        ).toContain('Producten');
        expect(
            container.querySelector(
                '[data-slot=sidebar-inset] header [data-slot=breadcrumb]',
            )?.textContent,
        ).toBe('Producten');
        expect(
            container.querySelector('[data-slot=sidebar-inset] p')?.textContent,
        ).toBe('Inhoud');
    });
});
