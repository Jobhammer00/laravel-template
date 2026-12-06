import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';

const http = vi.hoisted(() => ({ submit: vi.fn() }));

vi.mock('@inertiajs/react', () => ({
    useHttp: () => http,
}));

const respond = (responses: Record<string, unknown>): void => {
    http.submit.mockImplementation(async ({ url }: { url: string }) => {
        const response = responses[url];

        if (response instanceof Error) {
            throw response;
        }

        return response;
    });
};

afterEach(() => {
    http.submit.mockReset();
});

describe('useTwoFactorAuth', () => {
    it('fetches the QR code and the setup key together', async () => {
        respond({
            '/user/two-factor-qr-code': { svg: '<svg/>', url: 'otpauth://' },
            '/user/two-factor-secret-key': { secretKey: 'ABCD' },
        });
        const { result } = renderHook(() => useTwoFactorAuth());

        await act(() => result.current.fetchSetupData());

        expect(result.current.qrCodeSvg).toBe('<svg/>');
        expect(result.current.manualSetupKey).toBe('ABCD');
        expect(result.current.hasSetupData).toBe(true);
        expect(result.current.errors).toEqual([]);
    });

    it('reports each part of the setup that fails to load', async () => {
        respond({
            '/user/two-factor-qr-code': new Error('500'),
            '/user/two-factor-secret-key': new Error('500'),
        });
        const { result } = renderHook(() => useTwoFactorAuth());

        await act(() => result.current.fetchSetupData());

        expect(result.current.errors).toEqual([
            'Failed to fetch QR code',
            'Failed to fetch a setup key',
        ]);
        expect(result.current.hasSetupData).toBe(false);
    });

    it('clears the setup data and its errors', async () => {
        respond({
            '/user/two-factor-qr-code': { svg: '<svg/>', url: '' },
            '/user/two-factor-secret-key': new Error('500'),
        });
        const { result } = renderHook(() => useTwoFactorAuth());
        await act(() => result.current.fetchSetupData());

        act(() => result.current.clearSetupData());

        expect(result.current.qrCodeSvg).toBeNull();
        expect(result.current.errors).toEqual([]);
    });

    it('loads the recovery codes and forgets them on clearing', async () => {
        respond({ '/user/two-factor-recovery-codes': ['one', 'two'] });
        const { result } = renderHook(() => useTwoFactorAuth());

        await act(() => result.current.fetchRecoveryCodes());

        expect(result.current.recoveryCodesList).toEqual(['one', 'two']);

        act(() => result.current.clearTwoFactorAuthData());

        expect(result.current.recoveryCodesList).toEqual([]);
    });

    it('reports recovery codes that fail to load', async () => {
        respond({ '/user/two-factor-recovery-codes': new Error('500') });
        const { result } = renderHook(() => useTwoFactorAuth());

        await act(() => result.current.fetchRecoveryCodes());

        expect(result.current.recoveryCodesList).toEqual([]);
        expect(result.current.errors).toEqual([
            'Failed to fetch recovery codes',
        ]);
    });
});
