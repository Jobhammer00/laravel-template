import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({
        url: '/dashboard',
        props: {
            name: 'Laravel',
            auth: { user: { id: 1, name: 'Piet Jansen' } },
        },
    }),
}));

describe('AppHeaderLayout', () => {
    it('shows the page under the header with its breadcrumbs', () => {
        const { container } = render(
            <AppHeaderLayout
                breadcrumbs={[
                    { title: 'Dashboard', href: '/dashboard' },
                    { title: 'Rapport', href: '/dashboard/report' },
                ]}
            >
                <p>Inhoud</p>
            </AppHeaderLayout>,
        );

        expect(
            container.querySelector('nav[aria-label=breadcrumb]')?.textContent,
        ).toContain('Rapport');
        expect(container.querySelector('main p')?.textContent).toBe('Inhoud');
    });
});
