import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StatusBadge from '@/components/users/StatusBadge';

const badge = (active: boolean) =>
    render(<StatusBadge active={active} />).container.querySelector(
        '[data-slot=badge]',
    )!;

describe('StatusBadge', () => {
    it('shows an active user in the primary colour', () => {
        const element = badge(true);

        expect(element.textContent).toBe('Actief');
        expect(element.getAttribute('data-variant')).toBe('default');
    });

    it('shows an inactive user in grey', () => {
        const element = badge(false);

        expect(element.textContent).toBe('Inactief');
        expect(element.getAttribute('data-variant')).toBe('secondary');
    });
});
