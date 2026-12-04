import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AppHeader from '@/components/AppHeader';

const page = vi.hoisted(() => ({
    url: '/dashboard',
    props: {
        name: 'Laravel',
        auth: {
            user: {
                id: 1,
                name: 'Piet Jansen',
                email: 'piet@example.com',
                avatar: undefined as string | undefined,
            },
        },
    },
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => page,
}));

afterEach(() => {
    page.url = '/dashboard';
});

const header = (breadcrumbs = [{ title: 'Dashboard', href: '/dashboard' }]) =>
    render(<AppHeader breadcrumbs={breadcrumbs} />);

describe('AppHeader', () => {
    it('underlines the menu item of the current page', () => {
        const active = header();
        expect(
            active.container.querySelector('.translate-y-px'),
        ).not.toBeNull();
        active.unmount();

        page.url = '/users';
        const inactive = header();
        expect(inactive.container.querySelector('.translate-y-px')).toBeNull();
    });

    it('shows the breadcrumbs only below a top level page', () => {
        const top = header();
        expect(
            top.container.querySelector('nav[aria-label=breadcrumb]'),
        ).toBeNull();
        top.unmount();

        const nested = header([
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Rapport', href: '/dashboard/report' },
        ]);
        expect(
            nested.container.querySelector('nav[aria-label=breadcrumb]')
                ?.textContent,
        ).toContain('Rapport');
    });

    it('shows the initials of the user and opens the user menu', async () => {
        const { container } = header();
        const trigger = container.querySelector<HTMLElement>(
            '[data-slot=dropdown-menu-trigger]',
        )!;

        expect(trigger.textContent).toBe('PJ');

        trigger.focus();
        await userEvent.keyboard('{Enter}');

        expect(document.body.textContent).toContain('piet@example.com');
    });

    it('opens the mobile menu with the pages and external links', async () => {
        const { container } = header();

        await userEvent.click(
            container.querySelector<HTMLElement>('[data-slot=sheet-trigger]')!,
        );

        const sheet = document.querySelector('[data-slot=sheet-content]')!;
        expect(
            sheet.querySelector('a[href="/dashboard"]')?.className,
        ).toContain('text-neutral-900');
        expect(
            [...sheet.querySelectorAll('a[target=_blank]')].map((link) =>
                link.getAttribute('href'),
            ),
        ).toEqual([
            'https://github.com/laravel/react-starter-kit',
            'https://laravel.com/docs/starter-kits#react',
        ]);
    });
});
