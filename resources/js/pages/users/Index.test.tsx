import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Index from '@/pages/users/Index';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

const roles = [
    {
        value: 'admin',
        label: 'Admin',
        tag: 'Alles',
        permissions: ['manage_users'],
    },
] as never as App.Data.RoleData[];

const user = (data: Partial<App.Data.UserData>): App.Data.UserData => ({
    id: 1,
    name: 'Piet',
    email: 'piet@example.com',
    role: 'admin',
    is_active: true,
    permissions: ['manage_users'],
    ...data,
});

const renderIndex = (users: App.Data.UserData[]) =>
    render(<Index users={users} permissionTotal={5} roles={roles} />).container;

const row = (users: App.Data.UserData[]) =>
    renderIndex(users).querySelector('tbody tr')!.textContent;

describe('users/Index', () => {
    it('links each user to the edit page and the add button to the create page', () => {
        const container = renderIndex([user({ id: 4 })]);

        expect(
            container.querySelector('a[href="/users/4/edit"]')!.textContent,
        ).toBe('Piet');
        expect(
            container.querySelector('a[href="/users/create"]')!.textContent,
        ).toContain('Gebruiker toevoegen');
    });

    it('shows the role, the number of rights and the status', () => {
        const text = row([user({ is_active: false })]);

        expect(text).toContain('Admin');
        expect(text).toContain('1 van 5 rechten');
        expect(text).toContain('Inactief');
        expect(text).not.toContain('afwijkend');
    });

    it('marks rights that deviate from the role', () => {
        const text = row([user({ permissions: [] })]);

        expect(text).toContain('0 van 5 rechten');
        expect(text).toContain('afwijkend');
    });

    it('falls back to the raw role for a role it does not know', () => {
        const text = row([
            user({ role: 'ghost' as App.Enums.Role, permissions: [] }),
        ]);

        expect(text).toContain('ghost');
        expect(text).not.toContain('afwijkend');
    });
});
