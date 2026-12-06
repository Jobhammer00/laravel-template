import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import PasskeyRegister from '@/components/PasskeyRegister';

const passkey = vi.hoisted(() => ({
    onSuccess: null as (() => void) | null,
    register: vi.fn(),
    isLoading: false,
    error: null as string | null,
    isSupported: true,
}));

vi.mock('@laravel/passkeys/react', () => ({
    usePasskeyRegister: (options: { onSuccess: () => void }) => {
        passkey.onSuccess = options.onSuccess;

        return { ...passkey };
    },
}));

const MAC_CHROME =
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

afterEach(() => {
    vi.unstubAllGlobals();
    passkey.register.mockReset();
    passkey.isLoading = false;
    passkey.error = null;
    passkey.isSupported = true;
});

const nameInput = () =>
    document.querySelector<HTMLInputElement>('#passkey-name')!;

const openForm = (userAgent = MAC_CHROME, onSuccess = vi.fn()) => {
    vi.stubGlobal('navigator', { userAgent });
    const result = render(<PasskeyRegister onSuccess={onSuccess} />);
    fireEvent.click(screen.getByRole('button'));

    return result;
};

describe('PasskeyRegister', () => {
    it('suggests a name after the browser and device', () => {
        const suggested = (userAgent: string): string => {
            const { unmount } = openForm(userAgent);
            const value = nameInput().value;
            unmount();

            return value;
        };

        expect(suggested(MAC_CHROME)).toBe('Chrome on Mac');
        expect(
            suggested(
                'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Version/17.0 Mobile Safari/604.1',
            ),
        ).toBe('Safari on iPhone');
        expect(suggested('curl/8.0')).toBe('');
    });

    it('registers the passkey under the chosen name', () => {
        const { container } = openForm();
        fireEvent.change(nameInput(), { target: { value: 'Werk-laptop' } });

        fireEvent.submit(container.querySelector('form')!);

        expect(passkey.register).toHaveBeenCalledWith('Werk-laptop');
    });

    it('does not register without a name', () => {
        const { container } = openForm();
        fireEvent.change(nameInput(), { target: { value: '   ' } });

        fireEvent.submit(container.querySelector('form')!);

        expect(passkey.register).not.toHaveBeenCalled();
        expect(
            container.querySelector<HTMLButtonElement>('button[type=submit]')!
                .disabled,
        ).toBe(true);
    });

    it('shows progress and errors while registering', () => {
        const { container, rerender } = openForm();

        passkey.isLoading = true;
        passkey.error = 'Registreren afgebroken';
        rerender(<PasskeyRegister />);

        expect(
            container.querySelector('button[type=submit]')!.textContent,
        ).toBe('Bezig…');
        expect(container.textContent).toContain('Registreren afgebroken');
    });

    it('closes the form and reports success after registering', () => {
        const onSuccess = vi.fn();
        const { container } = openForm(MAC_CHROME, onSuccess);

        act(() => passkey.onSuccess!());

        expect(onSuccess).toHaveBeenCalledTimes(1);
        expect(container.querySelector('form')).toBeNull();
    });

    it('closes the form on cancel', () => {
        const { container } = openForm();

        fireEvent.click(container.querySelector('button[type=button]')!);

        expect(container.querySelector('form')).toBeNull();
        expect(container.textContent).toContain('Passkey toevoegen');
    });

    it('offers no passkeys in a browser without support', () => {
        passkey.isSupported = false;
        vi.stubGlobal('navigator', { userAgent: MAC_CHROME });

        render(<PasskeyRegister />);
        const button = screen.getByRole('button') as HTMLButtonElement;

        expect(button.disabled).toBe(true);
        expect(button.title).toContain('ondersteunt geen passkeys');
    });
});
