import { router } from '@inertiajs/react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ManageTwoFactor from '@/components/ManageTwoFactor';

const http = vi.hoisted(() => ({
    submit: vi.fn(async ({ url }: { url: string }) => {
        if (url.endsWith('recovery-codes')) {
            return ['code-one'];
        }

        return url.endsWith('qr-code')
            ? { svg: '<svg></svg>', url: 'otpauth://' }
            : { secretKey: 'SECRET-KEY' };
    }),
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    useHttp: () => http,
}));

beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({
        matches: false,
        addEventListener: vi.fn(),
    }));
});

afterEach(() => {
    http.submit.mockClear();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

const manage = (twoFactorEnabled: boolean) =>
    render(
        <ManageTwoFactor
            canManageTwoFactor
            twoFactorEnabled={twoFactorEnabled}
        />,
    );

const modalOpen = (): boolean =>
    document.body.textContent!.includes('Enable two-factor authentication');

describe('ManageTwoFactor', () => {
    it('is hidden for a user who cannot manage two-factor', () => {
        expect(render(<ManageTwoFactor />).container.innerHTML).toBe('');
    });

    it('turns two-factor on and opens the setup', async () => {
        const visit = vi
            .spyOn(router, 'visit')
            .mockImplementation((_url, options) =>
                options?.onSuccess?.({ props: {} } as never),
            );
        const { container } = manage(false);

        expect(container.textContent).toContain('Uit');

        fireEvent.submit(container.querySelector('form')!);

        await waitFor(() => expect(modalOpen()).toBe(true));
        expect(visit).toHaveBeenCalledWith(
            '/user/two-factor-authentication',
            expect.objectContaining({ method: 'post' }),
        );
    });

    it('lets an unfinished setup be finished', async () => {
        vi.spyOn(router, 'visit').mockImplementation((_url, options) =>
            options?.onSuccess?.({ props: {} } as never),
        );
        const { container } = manage(false);
        fireEvent.submit(container.querySelector('form')!);
        await waitFor(() => expect(http.submit).toHaveBeenCalledTimes(2));

        // Closing the setup before confirming leaves the setup data.
        fireEvent.keyDown(document.activeElement ?? document.body, {
            key: 'Escape',
        });
        await waitFor(() => expect(modalOpen()).toBe(false));

        fireEvent.click(
            screen.getByRole('button', { name: 'Instellen afronden' }),
        );

        await waitFor(() => expect(modalOpen()).toBe(true));
    });

    it('turns two-factor off and shows the recovery codes while on', async () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = manage(true);

        expect(container.textContent).toContain('Aan');
        expect(container.textContent).toContain('2FA recovery codes');
        await waitFor(() => expect(http.submit).toHaveBeenCalled());

        fireEvent.submit(container.querySelector('form')!);

        expect(visit).toHaveBeenCalledWith(
            '/user/two-factor-authentication?_method=DELETE',
            expect.objectContaining({ method: 'post' }),
        );
    });
});
