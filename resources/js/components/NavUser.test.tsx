import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import NavUser from '@/components/NavUser';
import { SidebarProvider } from '@/components/ui/sidebar';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({
        props: {
            auth: {
                user: { id: 1, name: 'Piet Jansen', email: 'piet@example.com' },
                roleLabel: 'Admin',
            },
        },
    }),
}));

describe('NavUser', () => {
    it('shows the user with their role and opens the user menu', async () => {
        const { container } = render(
            <SidebarProvider>
                <NavUser />
            </SidebarProvider>,
        );
        const button = container.querySelector<HTMLElement>(
            '[data-test=sidebar-menu-button]',
        )!;

        expect(button.textContent).toContain('Piet Jansen');
        expect(button.textContent).toContain('Admin');

        button.focus();
        await userEvent.keyboard('{Enter}');

        expect(document.body.textContent).toContain('piet@example.com');
        expect(
            document.querySelector('[data-test=logout-button]'),
        ).not.toBeNull();
    });
});
