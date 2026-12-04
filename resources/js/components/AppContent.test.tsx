import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AppContent from '@/components/AppContent';

describe('AppContent', () => {
    it('renders the content as the sidebar inset by default', () => {
        const { container } = render(
            <AppContent className="min-w-0">Inhoud</AppContent>,
        );
        const root = container.firstElementChild!;

        expect(root.getAttribute('data-slot')).toBe('sidebar-inset');
        expect(root.classList).toContain('min-w-0');
        expect(root.textContent).toBe('Inhoud');
    });

    it('renders the content in a centered main for the header variant', () => {
        const { container } = render(
            <AppContent variant="header" className="pt-4">
                Inhoud
            </AppContent>,
        );
        const root = container.firstElementChild!;

        expect(root.tagName).toBe('MAIN');
        expect(root.classList).toContain('max-w-7xl');
        expect(root.classList).toContain('pt-4');
    });
});
