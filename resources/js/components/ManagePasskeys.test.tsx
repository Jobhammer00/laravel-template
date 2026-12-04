import { router } from '@inertiajs/react';
import { act, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ManagePasskeys from '@/components/ManagePasskeys';
import type { Passkey } from '@/types';

const passkeyRegister = vi.hoisted(() => ({
    onSuccess: null as (() => void) | null,
}));
const passkeyItem = vi.hoisted(() => ({
    onRemove: null as ((id: number, onError: () => void) => void) | null,
}));

vi.mock('@laravel/passkeys/react', () => ({
    usePasskeyRegister: (options: { onSuccess: () => void }) => {
        passkeyRegister.onSuccess = options.onSuccess;

        return {
            register: vi.fn(),
            isLoading: false,
            error: null,
            isSupported: true,
        };
    },
}));

vi.mock('@/components/PasskeyItem', () => ({
    default: (props: {
        onRemove: (id: number, onError: () => void) => void;
    }) => {
        passkeyItem.onRemove = props.onRemove;

        return <div data-test="passkey-item" />;
    },
}));

afterEach(() => {
    vi.restoreAllMocks();
});

const passkeys: Passkey[] = [
    {
        id: 7,
        name: 'MacBook',
        authenticator: null,
        created_at_diff: '2 days ago',
        last_used_at_diff: null,
    },
];

describe('ManagePasskeys', () => {
    it('is hidden for a user who cannot manage passkeys', () => {
        expect(render(<ManagePasskeys />).container.innerHTML).toBe('');
    });

    it('invites to add a first passkey', () => {
        const { container } = render(<ManagePasskeys canManagePasskeys />);

        expect(container.textContent).toContain('Nog geen passkeys');
        expect(container.textContent).toContain('Passkey toevoegen');
    });

    it('deletes a passkey and keeps the scroll position', () => {
        const destroy = vi.spyOn(router, 'delete').mockImplementation(() => {});
        const onError = vi.fn();
        render(<ManagePasskeys canManagePasskeys passkeys={passkeys} />);

        passkeyItem.onRemove!(7, onError);

        expect(destroy).toHaveBeenCalledWith('/user/passkeys/7', {
            preserveScroll: true,
            onError,
        });
    });

    it('reloads the page after registering a passkey', () => {
        const reload = vi.spyOn(router, 'reload').mockImplementation(() => {});
        render(<ManagePasskeys canManagePasskeys passkeys={passkeys} />);

        act(() => passkeyRegister.onSuccess!());

        expect(reload).toHaveBeenCalled();
    });
});
