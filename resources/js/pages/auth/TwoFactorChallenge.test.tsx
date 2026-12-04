import { router } from '@inertiajs/react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TwoFactorChallenge from '@/pages/auth/TwoFactorChallenge';

const layout = vi.hoisted(() => ({ props: {} as Record<string, string> }));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
    setLayoutProps: (props: Record<string, string>) => (layout.props = props),
}));

afterEach(() => {
    vi.restoreAllMocks();
});

const toggle = (container: HTMLElement) =>
    container.querySelector<HTMLButtonElement>('button[type=button]')!;

const typeCode = (container: HTMLElement, code: string) =>
    fireEvent.change(container.querySelector('#otp')!, {
        target: { value: code },
    });

describe('TwoFactorChallenge', () => {
    it('logs in with the code from the authenticator app', async () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<TwoFactorChallenge />);

        typeCode(container, '123456');
        await waitFor(() =>
            expect(
                container.querySelector<HTMLInputElement>('input[name=code]')!
                    .value,
            ).toBe('123456'),
        );
        fireEvent.submit(container.querySelector('form')!);

        expect(layout.props.title).toBe('Authenticatiecode');
        expect(visit).toHaveBeenCalledWith(
            '/two-factor-challenge',
            expect.objectContaining({
                method: 'post',
                data: { code: '123456' },
            }),
        );
    });

    it('empties the code after a wrong one', async () => {
        vi.spyOn(router, 'visit').mockImplementation((_url, options) =>
            options?.onError?.({ code: 'Ongeldige code' }),
        );
        const { container } = render(<TwoFactorChallenge />);
        typeCode(container, '999999');

        fireEvent.submit(container.querySelector('form')!);

        await waitFor(() =>
            expect(
                container.querySelector<HTMLInputElement>('input[name=code]')!
                    .value,
            ).toBe(''),
        );
    });

    it('switches to a recovery code and back', async () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<TwoFactorChallenge />);

        expect(toggle(container).textContent).toBe(
            'inloggen met een herstelcode',
        );
        fireEvent.click(toggle(container));

        await waitFor(() =>
            expect(layout.props).toEqual({
                title: 'Herstelcode',
                description:
                    'Bevestig de toegang tot je account met een van je herstelcodes.',
            }),
        );
        container.querySelector<HTMLInputElement>(
            'input[name=recovery_code]',
        )!.value = 'abcde-fghij';
        fireEvent.submit(container.querySelector('form')!);

        expect(visit).toHaveBeenCalledWith(
            '/two-factor-challenge',
            expect.objectContaining({ data: { recovery_code: 'abcde-fghij' } }),
        );

        fireEvent.click(toggle(container));

        await waitFor(() =>
            expect(layout.props.title).toBe('Authenticatiecode'),
        );
        expect(container.querySelector('input[name=recovery_code]')).toBeNull();
    });
});
