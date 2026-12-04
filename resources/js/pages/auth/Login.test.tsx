import { router } from '@inertiajs/react';
import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Login from '@/pages/auth/Login';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

vi.mock('@laravel/passkeys/react', () => ({
    usePasskeyVerify: () => ({
        verify: vi.fn(),
        isLoading: false,
        error: null,
        isSupported: true,
    }),
}));

afterEach(() => {
    vi.restoreAllMocks();
});

const input = (id: string) =>
    document.querySelector<HTMLInputElement>(`#${id}`)!;

describe('Login', () => {
    it('logs in with the e-mail address and password', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<Login canResetPassword />);
        input('email').value = 'piet@example.com';
        input('password').value = 'geheim';

        fireEvent.submit(container.querySelector('form')!);

        expect(visit).toHaveBeenCalledWith(
            '/login',
            expect.objectContaining({
                method: 'post',
                data: { email: 'piet@example.com', password: 'geheim' },
            }),
        );
    });

    it('offers signing in with a passkey and resetting the password', () => {
        const { container } = render(<Login canResetPassword />);

        expect(container.textContent).toContain('Inloggen met een passkey');
        expect(
            container.querySelector('a[href="/forgot-password"]')!.textContent,
        ).toBe('Wachtwoord vergeten?');
    });

    it('shows the status and hides the reset link when resetting is off', () => {
        const { container } = render(
            <Login
                canResetPassword={false}
                status="Je wachtwoord is gewijzigd."
            />,
        );

        expect(container.textContent).toContain('Je wachtwoord is gewijzigd.');
        expect(
            container.querySelector('a[href="/forgot-password"]'),
        ).toBeNull();
    });
});
