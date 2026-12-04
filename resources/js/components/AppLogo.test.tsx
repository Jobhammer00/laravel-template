import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AppLogo from '@/components/AppLogo';

vi.mock('@inertiajs/react', () => ({
    usePage: () => ({ props: { name: 'Laravel' } }),
}));

describe('AppLogo', () => {
    it('shows the app name next to the logo', () => {
        const { container } = render(<AppLogo />);

        expect(container.querySelector('svg')).not.toBeNull();
        expect(container.textContent).toBe('LaravelBeheeromgeving');
    });
});
