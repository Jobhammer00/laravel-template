import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AuthLayout from '@/layouts/AuthLayout';

vi.mock('@inertiajs/react', () => ({
    usePage: () => ({ props: { name: 'Laravel' } }),
}));

describe('AuthLayout', () => {
    it('shows the auth page in the card layout', () => {
        const { container } = render(
            <AuthLayout title="Wachtwoord vergeten">
                <form>Formulier</form>
            </AuthLayout>,
        );

        expect(
            container.querySelector('[data-slot=card-title]')?.textContent,
        ).toBe('Wachtwoord vergeten');
        expect(
            container.querySelector('[data-slot=card-description]')
                ?.textContent,
        ).toBe('');
        expect(container.querySelector('form')).not.toBeNull();
    });
});
