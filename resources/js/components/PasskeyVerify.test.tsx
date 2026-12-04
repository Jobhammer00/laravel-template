import { router } from '@inertiajs/react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import PasskeyVerify from '@/components/PasskeyVerify';

type VerifyOptions = {
    routes?: { options: string; submit: string };
    onSuccess: (response: { redirect?: string }) => void;
};

const passkey = vi.hoisted(() => ({
    options: null as VerifyOptions | null,
    verify: vi.fn(),
    isLoading: false,
    error: null as string | null,
    isSupported: true,
}));

vi.mock('@laravel/passkeys/react', () => ({
    usePasskeyVerify: (options: VerifyOptions) => {
        passkey.options = options;

        return { ...passkey };
    },
}));

afterEach(() => {
    vi.restoreAllMocks();
    passkey.verify.mockReset();
    passkey.isLoading = false;
    passkey.error = null;
    passkey.isSupported = true;
});

describe('PasskeyVerify', () => {
    it('signs in with a passkey on click', () => {
        const { container } = render(<PasskeyVerify />);

        fireEvent.click(screen.getByRole('button'));

        expect(passkey.verify).toHaveBeenCalled();
        expect(passkey.options?.routes).toBeUndefined();
        expect(container.textContent).toContain('Inloggen met een passkey');
        expect(container.textContent).toContain('Of log in met je e-mailadres');
    });

    it('verifies against the given routes with the given texts', () => {
        const props = {
            routes: {
                options: {
                    url: '/passkeys/confirm/options',
                    method: 'get' as const,
                },
                submit: { url: '/passkeys/confirm', method: 'post' as const },
            },
            label: 'Bevestigen met passkey',
            loadingLabel: 'Bevestigen…',
            separator: 'Of met je wachtwoord',
        };
        const { container, rerender } = render(<PasskeyVerify {...props} />);

        expect(passkey.options?.routes).toEqual({
            options: '/passkeys/confirm/options',
            submit: '/passkeys/confirm',
        });
        expect(container.textContent).toContain('Bevestigen met passkey');
        expect(container.textContent).toContain('Of met je wachtwoord');

        passkey.isLoading = true;
        rerender(<PasskeyVerify {...props} />);

        const button = screen.getByRole('button') as HTMLButtonElement;
        expect(button.textContent).toBe('Bevestigen…');
        expect(button.disabled).toBe(true);
    });

    it('shows why verifying failed', () => {
        passkey.error = 'Passkey niet herkend';

        const { container } = render(<PasskeyVerify />);

        expect(container.textContent).toContain('Passkey niet herkend');
    });

    it('goes to the page the server sends, or the dashboard', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        render(<PasskeyVerify />);

        passkey.options!.onSuccess({ redirect: '/products' });
        passkey.options!.onSuccess({});

        expect(visit.mock.calls.map(([url]) => url)).toEqual([
            '/products',
            '/dashboard',
        ]);
    });

    it('shows nothing in a browser without passkeys', () => {
        passkey.isSupported = false;

        render(<PasskeyVerify />);

        expect(screen.queryByRole('button')).toBeNull();
    });
});
