import { router } from '@inertiajs/react';
import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ResetPassword from '@/pages/auth/ResetPassword';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

afterEach(() => {
    vi.restoreAllMocks();
});

describe('ResetPassword', () => {
    it('saves the new password with the token and e-mail address of the link', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(
            <ResetPassword
                token="abc123"
                email="piet@example.com"
                passwordRules="minlength: 12;"
            />,
        );
        const input = (id: string) =>
            container.querySelector<HTMLInputElement>(`#${id}`)!;
        input('password').value = 'nieuw-geheim';
        input('password_confirmation').value = 'nieuw-geheim';

        fireEvent.submit(container.querySelector('form')!);

        expect(input('email').value).toBe('piet@example.com');
        expect(input('email').readOnly).toBe(true);
        expect(input('password').getAttribute('passwordrules')).toBe(
            'minlength: 12;',
        );
        expect(visit).toHaveBeenCalledWith(
            '/reset-password',
            expect.objectContaining({
                method: 'post',
                data: {
                    token: 'abc123',
                    email: 'piet@example.com',
                    password: 'nieuw-geheim',
                    password_confirmation: 'nieuw-geheim',
                },
            }),
        );
    });
});
