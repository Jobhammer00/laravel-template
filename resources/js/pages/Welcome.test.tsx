import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Welcome from '@/pages/Welcome';

const auth = vi.hoisted(() => ({ user: null as object | null }));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
    usePage: () => ({ props: { auth } }),
}));

const renderNav = (user: object | null) => {
    auth.user = user;

    return render(<Welcome />).container.querySelector('nav')!;
};

describe('Welcome', () => {
    it('sends a signed in user to the dashboard', () => {
        const nav = renderNav({ id: 1 });

        expect(nav.querySelector('a')!.getAttribute('href')).toBe('/dashboard');
        expect(nav.textContent).not.toContain('Log in');
    });

    it('offers a guest to log in', () => {
        const nav = renderNav(null);

        expect(nav.querySelector('a')!.getAttribute('href')).toBe('/login');
        expect(nav.textContent).toContain('Log in');
    });
});
