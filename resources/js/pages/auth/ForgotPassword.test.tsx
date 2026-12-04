import { router } from '@inertiajs/react';
import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ForgotPassword from '@/pages/auth/ForgotPassword';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

afterEach(() => {
    vi.restoreAllMocks();
});

describe('ForgotPassword', () => {
    it('sends a reset link to the given e-mail address', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<ForgotPassword />);
        container.querySelector<HTMLInputElement>('#email')!.value =
            'piet@example.com';

        fireEvent.submit(container.querySelector('form')!);

        expect(visit).toHaveBeenCalledWith(
            '/forgot-password',
            expect.objectContaining({
                method: 'post',
                data: { email: 'piet@example.com' },
            }),
        );
        expect(container.querySelector('a[href="/login"]')!.textContent).toBe(
            'inloggen',
        );
    });

    it('shows that the link was sent', () => {
        const { container } = render(
            <ForgotPassword status="We hebben je een link gemaild." />,
        );

        expect(container.querySelector('.text-success')!.textContent).toBe(
            'We hebben je een link gemaild.',
        );
    });
});
