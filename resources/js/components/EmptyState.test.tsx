import { render, screen } from '@testing-library/react';
import { Package } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import EmptyState from '@/components/EmptyState';

describe('EmptyState', () => {
    it('shows the icon, the text and the actions', () => {
        const { container } = render(
            <EmptyState icon={Package} actions={<button>Nieuw</button>}>
                Nog niets toegevoegd.
            </EmptyState>,
        );

        expect(container.querySelector('svg')).not.toBeNull();
        expect(container.textContent).toContain('Nog niets toegevoegd.');
        expect(screen.getByRole('button').textContent).toBe('Nieuw');
    });
});
