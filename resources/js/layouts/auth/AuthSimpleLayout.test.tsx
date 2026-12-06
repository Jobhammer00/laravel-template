import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AuthSimpleLayout from '@/layouts/auth/AuthSimpleLayout';

describe('AuthSimpleLayout', () => {
    it('shows the title and description with the logo linking home', () => {
        const { container } = render(
            <AuthSimpleLayout
                title="Inloggen"
                description="Log in met je e-mailadres."
            >
                <form>Formulier</form>
            </AuthSimpleLayout>,
        );

        expect(container.querySelector('a')?.getAttribute('href')).toBe('/');
        expect(container.querySelector('h1')?.textContent).toBe('Inloggen');
        expect(container.textContent).toContain('Log in met je e-mailadres.');
        expect(container.querySelector('form')).not.toBeNull();
    });
});
