import { render } from '@testing-library/react';
import { Package, Users } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import NavMain from '@/components/NavMain';
import { SidebarProvider } from '@/components/ui/sidebar';
import type { NavGroup } from '@/types';

const page = vi.hoisted(() => ({ url: '/' }));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => page,
}));

const groups: NavGroup[] = [
    {
        title: 'Algemeen',
        items: [
            { title: 'Gebruikers', href: '/users', icon: Users },
            {
                title: 'Instellingen',
                href: '/categories',
                activeFor: ['/variables'],
                icon: Package,
                alert: 3,
            },
        ],
    },
];

const mount = (url = '/') => {
    page.url = url;

    return render(
        <SidebarProvider>
            <NavMain groups={groups} />
        </SidebarProvider>,
    );
};

const activeOn = (url: string): (string | null)[] => {
    const { container, unmount } = mount(url);
    const active = [...container.querySelectorAll('[data-active=true]')].map(
        (item) => item.textContent,
    );
    unmount();

    return active;
};

describe('NavMain', () => {
    it('lists the groups with links to their items', () => {
        const { container } = mount();

        expect(container.textContent).toContain('Algemeen');
        expect(
            [...container.querySelectorAll('a')].map((link) =>
                link.getAttribute('href'),
            ),
        ).toEqual(['/users', '/categories']);
    });

    it('marks the item of the current page and the pages below it active', () => {
        expect(activeOn('/users')).toEqual(['Gebruikers']);
        expect(activeOn('/users/5/edit')).toEqual(['Gebruikers']);
        expect(activeOn('/users-export')).toEqual([]);
    });

    it('marks an item active on the other pages it stands for', () => {
        expect(activeOn('/variables/2')).toEqual(['Instellingen']);
    });

    it('shows the number of problems next to an item', () => {
        const badge = mount().container.querySelector(
            '[data-sidebar=menu-badge]',
        )!;

        expect(badge.textContent).toBe('3');
        expect(badge.getAttribute('title')).toBe('3 met een probleem');
    });
});
