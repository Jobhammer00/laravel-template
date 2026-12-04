import { router } from '@inertiajs/react';
import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import TwoFactorSetupModal from '@/components/TwoFactorSetupModal';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';

const server = vi.hoisted(() => ({ fail: false, dark: false }));
const http = vi.hoisted(() => ({
    submit: vi.fn(async ({ url }: { url: string }) => {
        if (server.fail) {
            throw new Error('500');
        }

        return url.endsWith('qr-code')
            ? { svg: '<svg id="qr"></svg>', url: 'otpauth://' }
            : { secretKey: 'SECRET-KEY' };
    }),
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    useHttp: () => http,
}));

let twoFactor: ReturnType<typeof useTwoFactorAuth>;
let open: boolean;
let setOpen: (open: boolean) => void;

// ManageTwoFactor owns the two-factor state and the open state; this host
// plays that part.
function Host(props: {
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
}) {
    twoFactor = useTwoFactorAuth();
    const [isOpen, setIsOpen] = useState(true);
    open = isOpen;
    setOpen = setIsOpen;

    return (
        <TwoFactorSetupModal
            isOpen={isOpen}
            onIsOpenChange={setIsOpen}
            requiresConfirmation={props.requiresConfirmation ?? false}
            twoFactorEnabled={props.twoFactorEnabled ?? false}
            qrCodeSvg={twoFactor.qrCodeSvg}
            manualSetupKey={twoFactor.manualSetupKey}
            clearSetupData={twoFactor.clearSetupData}
            fetchSetupData={twoFactor.fetchSetupData}
            errors={twoFactor.errors}
        />
    );
}

const modal = async (
    props: { requiresConfirmation?: boolean; twoFactorEnabled?: boolean } = {},
) => {
    render(<Host {...props} />);
    await waitFor(() => expect(http.submit).toHaveBeenCalledTimes(2));
};

const button = (text: string): HTMLButtonElement =>
    screen.getByRole('button', { name: text }) as HTMLButtonElement;

beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({
        matches: server.dark,
        addEventListener: vi.fn(),
    }));
});

afterEach(() => {
    server.fail = false;
    server.dark = false;
    http.submit.mockClear();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe('TwoFactorSetupModal', () => {
    it('shows the QR code and the setup key to copy', async () => {
        const writeText = vi.fn(async () => {});
        vi.stubGlobal('navigator', { clipboard: { writeText } });
        await modal();

        expect(document.body.textContent).toContain(
            'Enable two-factor authentication',
        );
        await waitFor(() =>
            expect(document.querySelector('#qr')).not.toBeNull(),
        );
        expect(
            document.querySelector<HTMLInputElement>('input[readonly]')?.value,
        ).toBe('SECRET-KEY');

        fireEvent.click(
            document.querySelector<HTMLButtonElement>('.border-l')!,
        );

        expect(writeText).toHaveBeenCalledWith('SECRET-KEY');
    });

    it('inverts the QR code in dark mode so it stays scannable', async () => {
        server.dark = true;
        vi.stubGlobal('localStorage', {
            getItem: () => 'system',
            setItem: vi.fn(),
        });
        const { initializeTheme } = await import('@/hooks/use-appearance');
        initializeTheme();
        await modal();

        await waitFor(() =>
            expect(
                document.querySelector<HTMLElement>('#qr')!.parentElement!.style
                    .filter,
            ).toBe('invert(1) brightness(1.5)'),
        );
    });

    it('shows why the setup could not be loaded', async () => {
        server.fail = true;
        await modal();

        await waitFor(() =>
            expect(document.body.textContent).toContain(
                'Failed to fetch QR code',
            ),
        );
    });

    it('closes on continue when no confirmation is needed', async () => {
        await modal();
        await waitFor(() => expect(twoFactor.hasSetupData).toBe(true));

        fireEvent.click(button('Continue'));

        await waitFor(() => expect(open).toBe(false));
        expect(twoFactor.hasSetupData).toBe(false);
    });

    it('asks for a code and confirms it before closing', async () => {
        const visit = vi
            .spyOn(router, 'visit')
            .mockImplementation((_url, options) =>
                options?.onSuccess?.({ props: {} } as never),
            );
        await modal({ requiresConfirmation: true });

        fireEvent.click(button('Continue'));

        expect(document.body.textContent).toContain(
            'Verify authentication code',
        );
        expect(button('Confirm').disabled).toBe(true);

        fireEvent.change(document.querySelector<HTMLInputElement>('#otp')!, {
            target: { value: '123456' },
        });
        await waitFor(() => expect(button('Confirm').disabled).toBe(false));
        fireEvent.click(button('Confirm'));

        await waitFor(() =>
            expect(visit).toHaveBeenCalledWith(
                '/user/confirmed-two-factor-authentication',
                expect.objectContaining({
                    method: 'post',
                    data: { code: '123456' },
                    errorBag: 'confirmTwoFactorAuthentication',
                }),
            ),
        );
        await waitFor(() => expect(open).toBe(false));
    });

    it('goes back from the code to the QR code', async () => {
        await modal({ requiresConfirmation: true });

        fireEvent.click(button('Continue'));
        fireEvent.click(button('Back'));

        await waitFor(() =>
            expect(document.querySelector('#qr')).not.toBeNull(),
        );
    });

    it('forgets the setup data on closing once two-factor is enabled', async () => {
        await modal({ twoFactorEnabled: true });

        expect(document.body.textContent).toContain(
            'Two-factor authentication enabled',
        );
        await waitFor(() => expect(twoFactor.hasSetupData).toBe(true));

        act(() => setOpen(false));

        await waitFor(() => expect(twoFactor.hasSetupData).toBe(false));
    });
});
