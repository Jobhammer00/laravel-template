import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserInfo from '@/components/UserInfo';
import type { User } from '@/types';

const user = { id: 1, name: 'Piet Jansen', email: 'piet@example.com' } as User;

describe('UserInfo', () => {
    it('shows the initials, name and subtitle', () => {
        const { container } = render(<UserInfo user={user} subtitle="Admin" />);

        expect(container.querySelector('[aria-hidden=true]')?.textContent).toBe(
            'PJ',
        );
        expect(container.textContent).toContain('Piet Jansen');
        expect(container.textContent).toContain('Admin');
    });

    it('leaves out an empty subtitle', () => {
        const { container } = render(<UserInfo user={user} />);

        expect(container.querySelectorAll('.truncate')).toHaveLength(1);
    });
});
