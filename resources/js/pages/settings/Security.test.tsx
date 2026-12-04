import { router } from '@inertiajs/react';
import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Security from '@/pages/settings/Security';

const children = vi.hoisted(() => ({
    twoFactor: null as unknown,
    passkeys: null as unknown,
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

vi.mock('@/components/ManageTwoFactor', () => ({
    default: (props: unknown) => {
        children.twoFactor = props;

        return null;
    },
}));

vi.mock('@/components/ManagePasskeys', () => ({
    default: (props: unknown) => {
        children.passkeys = props;

        return null;
    },
}));

afterEach(() => {
    vi.restoreAllMocks();
});

const security = () =>
    render(
        <Security
            passwordRules="minlength: 12;"
            canManageTwoFactor
            requiresConfirmation
            twoFactorEnabled={false}
            canManagePasskeys={false}
            passkeys={[]}
        />,
    );

describe('settings Security', () => {
    it('changes the password with the current one', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = security();
        const input = (id: string) =>
            container.querySelector<HTMLInputElement>(`#${id}`)!;
        input('current_password').value = 'oud';
        input('password').value = 'nieuw-geheim';
        input('password_confirmation').value = 'nieuw-geheim';

        fireEvent.submit(container.querySelector('form')!);

        expect(input('password').getAttribute('passwordrules')).toBe(
            'minlength: 12;',
        );
        expect(visit).toHaveBeenCalledWith(
            '/settings/password?_method=PUT',
            expect.objectContaining({
                data: {
                    current_password: 'oud',
                    password: 'nieuw-geheim',
                    password_confirmation: 'nieuw-geheim',
                },
                preserveScroll: true,
            }),
        );
    });

    it('passes the two-factor and passkey settings on', () => {
        security();

        expect(children.twoFactor).toEqual({
            canManageTwoFactor: true,
            requiresConfirmation: true,
            twoFactorEnabled: false,
        });
        expect(children.passkeys).toEqual({
            canManagePasskeys: false,
            passkeys: [],
        });
    });
});
