import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RoleBadge from '@/components/users/RoleBadge';

const badge = (role: string, label = 'Rol') =>
    render(<RoleBadge role={role} label={label} />).container.querySelector(
        '[data-slot=badge]',
    )!;

describe('RoleBadge', () => {
    it('shows the label in the colour of the role', () => {
        expect(badge('employee', 'Medewerker').textContent).toBe('Medewerker');
        expect(badge('employee').getAttribute('data-variant')).toBe('outline');
        expect(badge('admin').getAttribute('data-variant')).toBe('secondary');
    });

    it('falls back to grey for an unknown role', () => {
        expect(badge('guest').getAttribute('data-variant')).toBe('secondary');
    });
});
