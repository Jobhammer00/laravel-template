import { router } from '@inertiajs/react';
import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ConfirmPassword from '@/pages/settings/ConfirmPassword';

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

describe('settings ConfirmPassword', () => {
    it('unlocks the security settings with the password or a passkey', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<ConfirmPassword />);
        container.querySelector<HTMLInputElement>('#password')!.value =
            'geheim';

        fireEvent.submit(container.querySelector('form')!);

        expect(container.textContent).toContain('Bevestig met passkey');
        expect(visit).toHaveBeenCalledWith(
            '/user/confirm-password',
            expect.objectContaining({
                method: 'post',
                data: { password: 'geheim' },
            }),
        );
    });
});
