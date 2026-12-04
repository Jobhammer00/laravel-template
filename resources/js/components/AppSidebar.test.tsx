import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AppSidebar from '@/components/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

const page = vi.hoisted(() => ({
    url: '/dashboard',
    props: {
        name: 'Template',
        auth: {
            user: { id: 1, name: 'Piet Jansen', email: 'piet@example.com' },
            roleLabel: 'Medewerker',
            permissions: [] as string[],
        },
    },
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => page,
}));

const items = () => {
    const { container, unmount } = render(
        <SidebarProvider>
            <AppSidebar>Pagina</AppSidebar>
        </SidebarProvider>,
    );
    const titles = [
        ...container.querySelectorAll('a[data-sidebar=menu-button]'),
    ].map((item) => item.textContent);
    unmount();

    return titles;
};

describe('AppSidebar', () => {
    it('only lists the pages the user may open', () => {
        expect(items()).toEqual(['Dashboard']);
    });

    it('lists user management for a user with that right', () => {
        page.props.auth.permissions = ['manage_users'];

        expect(items()).toEqual(['Dashboard', 'User beheer']);
    });
});
