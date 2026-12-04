import { router } from '@inertiajs/react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import TwoFactorRecoveryCodes from '@/components/TwoFactorRecoveryCodes';

const server = vi.hoisted(() => ({
    codes: ['code-one', 'code-two'] as string[] | Error,
}));

// The recovery codes are state of the parent (ManageTwoFactor); this host
// plays that part the way useTwoFactorAuth does.
function Host() {
    const [codes, setCodes] = useState<string[]>([]);
    const [errors, setErrors] = useState<string[]>([]);

    const fetchRecoveryCodes = async () => {
        setErrors([]);

        if (server.codes instanceof Error) {
            setErrors(['Failed to fetch recovery codes']);
            setCodes([]);

            return;
        }

        setCodes(server.codes);
    };

    return (
        <TwoFactorRecoveryCodes
            recoveryCodesList={codes}
            fetchRecoveryCodes={fetchRecoveryCodes}
            errors={errors}
        />
    );
}

beforeEach(() => {
    server.codes = ['code-one', 'code-two'];
    Element.prototype.scrollIntoView = vi.fn();
    vi.restoreAllMocks();
});

const toggle = () => screen.getAllByRole('button')[0];

describe('TwoFactorRecoveryCodes', () => {
    it('shows the loaded recovery codes only after asking for them', async () => {
        const { container } = render(<Host />);
        await waitFor(() =>
            expect(container.textContent).toContain('code-one'),
        );

        expect(container.querySelector('.h-0')).not.toBeNull();

        fireEvent.click(toggle());
        await waitFor(() =>
            expect(container.querySelector('.h-auto')).not.toBeNull(),
        );

        expect(container.querySelector('.h-auto')!.textContent).toContain(
            'code-two',
        );
        expect(toggle().textContent).toBe('Hide recovery codes');
        expect(Element.prototype.scrollIntoView).toHaveBeenCalled();

        fireEvent.click(toggle());

        await waitFor(() =>
            expect(container.querySelector('.h-0')).not.toBeNull(),
        );
    });

    it('loads the codes on viewing when they failed to load before', async () => {
        server.codes = new Error('500');
        const { container } = render(<Host />);
        await waitFor(() =>
            expect(container.textContent).toContain(
                'Failed to fetch recovery codes',
            ),
        );

        server.codes = ['code-three'];
        fireEvent.click(toggle());

        await waitFor(() =>
            expect(container.textContent).toContain('code-three'),
        );
    });

    it('regenerates the codes and shows the new ones', async () => {
        const visit = vi
            .spyOn(router, 'visit')
            .mockImplementation((_url, options) =>
                options?.onSuccess?.({ props: {} } as never),
            );
        const { container } = render(<Host />);
        await waitFor(() =>
            expect(container.textContent).toContain('code-one'),
        );
        fireEvent.click(toggle());
        await waitFor(() =>
            expect(container.querySelector('form')).not.toBeNull(),
        );

        server.codes = ['code-new'];
        fireEvent.submit(container.querySelector('form')!);

        await waitFor(() =>
            expect(container.textContent).toContain('code-new'),
        );
        expect(visit).toHaveBeenCalledWith(
            '/user/two-factor-recovery-codes',
            expect.objectContaining({ method: 'post', preserveScroll: true }),
        );
        expect(container.textContent).not.toContain('code-one');
    });
});
