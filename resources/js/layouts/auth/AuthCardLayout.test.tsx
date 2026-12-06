import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AuthCardLayout from '@/layouts/auth/AuthCardLayout';

vi.mock('@inertiajs/react', () => ({
    usePage: () => ({ props: { name: 'Laravel' } }),
}));

describe('AuthCardLayout', () => {
    it('shows the page in a card under the logo', () => {
        const { container } = render(
            <AuthCardLayout
                title="Inloggen"
                description="Log in met je e-mailadres."
            >
                <form>Formulier</form>
            </AuthCardLayout>,
        );

        expect(container.textContent).toContain('Laravel');
        expect(
            container.querySelector('[data-slot=card-title]')?.textContent,
        ).toBe('Inloggen');
        expect(
            container.querySelector('[data-slot=card-description]')
                ?.textContent,
        ).toBe('Log in met je e-mailadres.');
        expect(
            container.querySelector('[data-slot=card-content] form'),
        ).not.toBeNull();
    });
});
