import { router } from '@inertiajs/react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    DropdownMenu,
    DropdownMenuContent,
} from '@/components/ui/dropdown-menu';
import UserMenuContent from '@/components/UserMenuContent';
import type { User } from '@/types';

afterEach(() => {
    vi.restoreAllMocks();
});

const user = { id: 1, name: 'Piet Jansen', email: 'piet@example.com' } as User;

const menu = () =>
    render(
        <DropdownMenu open>
            <DropdownMenuContent>
                <UserMenuContent user={user} />
            </DropdownMenuContent>
        </DropdownMenu>,
    );

describe('UserMenuContent', () => {
    it('shows who is logged in with a link to the settings', () => {
        menu();

        expect(document.body.textContent).toContain('Piet Jansen');
        expect(document.body.textContent).toContain('piet@example.com');
        expect(
            document.querySelector('a[href="/settings/profile"]')?.textContent,
        ).toContain('Instellingen');
    });

    it('logs out and forgets the cached pages', async () => {
        const flushAll = vi.spyOn(router, 'flushAll');
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        menu();

        await userEvent.click(
            document.querySelector<HTMLButtonElement>(
                '[data-test=logout-button]',
            )!,
        );

        expect(flushAll).toHaveBeenCalled();
        expect(visit).toHaveBeenCalledWith(
            '/logout',
            expect.objectContaining({ method: 'post' }),
        );
    });
});
