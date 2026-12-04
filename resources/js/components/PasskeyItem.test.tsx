import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import PasskeyItem from '@/components/PasskeyItem';
import type { Passkey } from '@/types';

const passkey = (data: Partial<Passkey> = {}): Passkey => ({
    id: 7,
    name: 'MacBook',
    authenticator: 'iCloud Keychain',
    created_at_diff: '2 days ago',
    last_used_at_diff: '1 hour ago',
    ...data,
});

describe('PasskeyItem', () => {
    it('shows the name, authenticator and when it was added and last used', () => {
        const { container } = render(<PasskeyItem passkey={passkey()} />);

        expect(container.textContent).toContain('MacBook');
        expect(container.textContent).toContain('iCloud Keychain');
        expect(container.textContent).toContain('Added 2 days ago');
        expect(container.textContent).toContain('Last used 1 hour ago');
    });

    it('leaves out an unknown authenticator and a passkey never used', () => {
        const { container } = render(
            <PasskeyItem
                passkey={passkey({
                    authenticator: null,
                    last_used_at_diff: null,
                })}
            />,
        );

        expect(container.querySelector('.uppercase')).toBeNull();
        expect(container.textContent).not.toContain('Last used');
    });

    it('asks before removing and can try again after a failure', async () => {
        const user = userEvent.setup();
        const onRemove = vi.fn();
        render(<PasskeyItem passkey={passkey()} onRemove={onRemove} />);

        await user.click(screen.getByRole('button', { name: 'Remove' }));
        expect(document.body.textContent).toContain(
            'Are you sure you want to remove the "MacBook" passkey?',
        );

        await user.click(
            screen.getByRole('button', { name: 'Remove passkey' }),
        );

        const [[id, onError]] = onRemove.mock.calls as [[number, () => void]];
        expect(id).toBe(7);
        expect(
            (
                screen.getByRole('button', {
                    name: 'Removing...',
                }) as HTMLButtonElement
            ).disabled,
        ).toBe(true);

        await vi.waitFor(() => onError());

        expect(
            (
                (await screen.findByRole('button', {
                    name: 'Remove passkey',
                })) as HTMLButtonElement
            ).disabled,
        ).toBe(false);
    });
});
