import { router } from '@inertiajs/react';
import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ConfirmPassword from '@/pages/auth/ConfirmPassword';

const passkey = vi.hoisted(() => ({
    routes: null as { options: string; submit: string } | null,
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

vi.mock('@laravel/passkeys/react', () => ({
    usePasskeyVerify: (options: { routes: typeof passkey.routes }) => {
        passkey.routes = options.routes;

        return {
            verify: vi.fn(),
            isLoading: false,
            error: null,
            isSupported: true,
        };
    },
}));

afterEach(() => {
    vi.restoreAllMocks();
});

describe('auth ConfirmPassword', () => {
    it('confirms with the password', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<ConfirmPassword />);
        container.querySelector<HTMLInputElement>('#password')!.value =
            'geheim';

        fireEvent.submit(container.querySelector('form')!);

        expect(visit).toHaveBeenCalledWith(
            '/user/confirm-password',
            expect.objectContaining({
                method: 'post',
                data: { password: 'geheim' },
            }),
        );
    });

    it('offers confirming with a passkey instead', () => {
        const { container } = render(<ConfirmPassword />);

        expect(container.textContent).toContain('Bevestigen met passkey');
        expect(passkey.routes).toEqual({
            options: '/passkeys/confirm/options',
            submit: '/passkeys/confirm',
        });
    });
});
