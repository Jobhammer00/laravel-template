import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorPage from '@/pages/ErrorPage';

const auth = vi.hoisted(() => ({
    user: null as { email: string } | null,
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
    usePage: () => ({ props: { auth } }),
}));

vi.mock('@/layouts/AppLayout', () => ({
    default: ({ children }: { children: ReactNode }) => (
        <main data-app-layout>{children}</main>
    ),
}));

vi.mock('@/components/AppLogo', () => ({ default: () => null }));

afterEach(() => {
    auth.user = null;
    vi.restoreAllMocks();
});

const renderError = (status: 403 | 404 | 500 | 503) =>
    render(<ErrorPage status={status} />).container;

describe('ErrorPage', () => {
    it.each([
        [404, 'Pagina niet gevonden'],
        [500, 'Er ging iets mis'],
        [503, 'Even onderhoud'],
    ] as const)(
        'explains a %i without the app shell for a guest',
        (status, title) => {
            const container = renderError(status);

            expect(container.querySelector('[data-app-layout]')).toBeNull();
            expect(container.querySelector('h1')!.textContent).toBe(title);
            expect(container.textContent).not.toContain('Naar dashboard');
        },
    );

    it('tells a signed in user who they are signed in as on a 403', () => {
        auth.user = { email: 'piet@example.com' };
        const container = renderError(403);

        expect(container.querySelector('[data-app-layout]')).not.toBeNull();
        expect(container.querySelector('h1')!.textContent).toBe('Geen toegang');
        expect(container.textContent).toContain(
            'Ingelogd als piet@example.com.',
        );
        expect(
            container.querySelector('a[href="/dashboard"]')!.textContent,
        ).toBe('Naar dashboard');
    });

    it('does not name the account on other errors', () => {
        auth.user = { email: 'piet@example.com' };

        expect(renderError(404).textContent).not.toContain('Ingelogd als');
    });

    it('goes back in the browser history', () => {
        const back = vi
            .spyOn(window.history, 'back')
            .mockImplementation(() => {});
        renderError(404);

        fireEvent.click(screen.getByRole('button', { name: '← Terug' }));

        expect(back).toHaveBeenCalledOnce();
    });

    it('goes back from inside the app shell too', () => {
        auth.user = { email: 'piet@example.com' };
        const back = vi
            .spyOn(window.history, 'back')
            .mockImplementation(() => {});
        renderError(500);

        fireEvent.click(screen.getByRole('button', { name: '← Terug' }));

        expect(back).toHaveBeenCalledOnce();
    });
});
