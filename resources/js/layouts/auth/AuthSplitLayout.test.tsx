import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AuthSplitLayout from '@/layouts/auth/AuthSplitLayout';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({ props: { name: 'Laravel' } }),
}));

describe('AuthSplitLayout', () => {
    it('shows the app name linking home next to the title and description', () => {
        const { container } = render(
            <AuthSplitLayout
                title="Inloggen"
                description="Log in met je e-mailadres."
            >
                <form>Formulier</form>
            </AuthSplitLayout>,
        );
        const link = container.querySelector('a')!;

        expect(link.getAttribute('href')).toBe('/');
        expect(link.textContent).toBe('Laravel');
        expect(container.querySelector('h1')?.textContent).toBe('Inloggen');
        expect(container.querySelector('p')?.textContent).toBe(
            'Log in met je e-mailadres.',
        );
        expect(container.querySelector('form')).not.toBeNull();
    });

    it('leaves out a missing title and description', () => {
        const { container } = render(<AuthSplitLayout />);

        expect(container.querySelector('h1')).toBeNull();
        expect(container.querySelector('p')).toBeNull();
    });
});
