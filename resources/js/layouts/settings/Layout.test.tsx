import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Layout from '@/layouts/settings/Layout';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({ url: '/settings/security/confirm' }),
}));

describe('settings Layout', () => {
    it('links the settings pages and marks the current section', () => {
        const { container } = render(
            <Layout>
                <p>Instellingen</p>
            </Layout>,
        );
        const links = [...container.querySelectorAll('nav a')];

        expect(links.map((link) => link.getAttribute('href'))).toEqual([
            '/settings/profile',
            '/settings/security',
            '/settings/appearance',
        ]);
        expect(links.map((link) => link.getAttribute('aria-current'))).toEqual([
            null,
            'page',
            null,
        ]);
        expect(container.querySelector('p')?.textContent).toBe('Instellingen');
    });
});
