import { router } from '@inertiajs/react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { toast } from 'sonner';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Edit from '@/pages/users/Edit';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
    setLayoutProps: () => {},
    usePage: () => ({ props: { auth: { user: { id: 1 } } } }),
}));

vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));

const roles = [
    {
        value: 'admin',
        label: 'Admin',
        tag: 'Alles',
        permissions: ['manage_users', 'manage_products'],
    },
    {
        value: 'pim_employee',
        label: 'PIM medewerker',
        tag: 'Producten',
        permissions: ['manage_products'],
    },
] as never as App.Data.RoleData[];

const permissionGroups = [
    {
        label: 'Beheer',
        permissions: [
            { value: 'manage_users', label: 'Gebruikers' },
            { value: 'manage_products', label: 'Producten' },
        ],
    },
] as never as App.Data.PermissionGroupData[];

// The save and delete buttons are portalled into the layout's page actions.
beforeEach(() => {
    const actions = document.createElement('div');
    actions.id = 'page-actions';
    document.body.append(actions);
});

afterEach(() => {
    document.getElementById('page-actions')?.remove();
    vi.clearAllMocks();
    vi.restoreAllMocks();
});

const piet = (id: number, role = 'admin', permissions?: string[]) =>
    ({
        id,
        name: 'Piet',
        email: 'piet@example.com',
        is_active: true,
        role,
        permissions: permissions ?? ['manage_users', 'manage_products'],
    }) as never as App.Data.UserData;

const renderEdit = (user: App.Data.UserData | null, canDelete = false) =>
    render(
        <Edit
            user={user}
            roles={roles}
            permissionGroups={permissionGroups}
            canDelete={canDelete}
        />,
    );

const radios = () => screen.getAllByRole('radio');
const permission = (value: string) =>
    document.getElementById(`permission-${value}`)!;
const buttonWithText = (text: string, root: ParentNode = document.body) =>
    [...root.querySelectorAll('button')].find(
        (button) => button.textContent?.trim() === text,
    )!;
const type = (id: string, value: string) =>
    fireEvent.change(document.getElementById(id)!, { target: { value } });

describe('Edit user', () => {
    it('asks how to apply the rights as soon as another role is clicked', () => {
        renderEdit(piet(2));

        fireEvent.click(radios()[1]);

        expect(document.body.textContent).toContain('Alles overschrijven');
    });

    it('refuses on the click when you change your own role or rights', () => {
        renderEdit(piet(1));

        fireEvent.click(radios()[1]);
        fireEvent.click(permission('manage_users'));

        expect(toast.error).toHaveBeenCalledTimes(2);
        expect(toast.error).toHaveBeenCalledWith(
            'Je kunt je eigen rol en rechten niet wijzigen.',
        );
        expect(document.body.textContent).not.toContain('Alles overschrijven');
        expect(permission('manage_users').getAttribute('data-state')).toBe(
            'checked',
        );
        expect(
            document.querySelector('[role=radio][aria-checked=true]')!
                .textContent,
        ).toContain('Admin');
    });

    it('refuses applying your own role when your rights differ from it', () => {
        renderEdit(piet(1, 'admin', ['manage_products']));

        fireEvent.click(radios()[0]);

        expect(toast.error).toHaveBeenCalledWith(
            'Je kunt je eigen rol en rechten niet wijzigen.',
        );
        expect(document.body.textContent).not.toContain('Alles overschrijven');
    });

    it('gives a new user the rights of the chosen role without asking', () => {
        const post = vi.spyOn(router, 'post').mockImplementation(() => {});
        const { container } = renderEdit(null);

        expect(container.textContent).toContain(
            'De gebruiker krijgt op dit adres een uitnodiging',
        );
        expect(container.textContent).toContain('2 van 2 rechten toegekend');

        fireEvent.click(radios()[1]);
        type('name', 'Klaas');
        type('email', 'klaas@example.com');
        fireEvent.submit(container.querySelector('form')!);

        expect(document.body.textContent).not.toContain('Alles overschrijven');
        expect(post).toHaveBeenCalledWith(
            '/users',
            {
                name: 'Klaas',
                email: 'klaas@example.com',
                is_active: true,
                role: 'pim_employee',
                permissions: ['manage_products'],
            },
            expect.anything(),
        );

        act(() =>
            (
                post.mock.calls[0][2] as {
                    onError: (errors: Record<string, string>) => void;
                }
            ).onError({ email: 'Dit e-mailadres is al in gebruik.' }),
        );

        expect(toast.error).toHaveBeenCalledWith(
            'Dit e-mailadres is al in gebruik.',
        );
    });

    it('shows how the rights deviate from the role and overwrites them on request', () => {
        const put = vi.spyOn(router, 'put').mockImplementation(() => {});
        const { container } = renderEdit(piet(2));

        fireEvent.click(permission('manage_users'));

        expect(container.textContent).toContain(
            'Wijkt af van Admin: 1 ontbreekt',
        );
        expect(container.textContent).toContain('1 van 2 rechten toegekend');

        fireEvent.click(buttonWithText('Toepassen volgens rol'));

        expect(document.body.textContent).toContain('Rechten volgens Admin');

        fireEvent.click(buttonWithText('Alles overschrijven'));

        expect(container.textContent).toContain('2 van 2 rechten toegekend');
        expect(container.textContent).not.toContain('Wijkt af');

        fireEvent.submit(container.querySelector('form')!);

        expect(put).toHaveBeenCalledWith(
            '/users/2',
            expect.objectContaining({
                role: 'admin',
                permissions: ['manage_users', 'manage_products'],
            }),
            expect.objectContaining({ preserveScroll: true }),
        );
    });

    it('only adds the missing rights of the new role when merging', () => {
        const { container } = renderEdit(
            piet(2, 'pim_employee', ['manage_users']),
        );

        expect(container.textContent).toContain(
            'Wijkt af van PIM medewerker: 1 extra · 1 ontbreekt',
        );

        fireEvent.click(radios()[1]);
        fireEvent.click(buttonWithText('Alleen aanvullen'));

        expect(container.textContent).toContain('2 van 2 rechten toegekend');
        expect(container.textContent).toContain(
            'Wijkt af van PIM medewerker: 1 extra',
        );
    });

    it('searches the rights by label', () => {
        const { container } = renderEdit(piet(2));
        const search = container.querySelector('input[type=search]')!;

        fireEvent.change(search, { target: { value: 'gebr' } });

        expect(
            document.getElementById('permission-manage_users'),
        ).not.toBeNull();
        expect(
            document.getElementById('permission-manage_products'),
        ).toBeNull();

        fireEvent.change(search, { target: { value: 'facturen' } });

        expect(container.textContent).toContain(
            'Geen functionaliteit gevonden voor „facturen”.',
        );
    });

    it('offers deleting and, once changed, saving in the page actions', async () => {
        const actions = document.getElementById('page-actions')!;
        renderEdit(piet(2), true);
        await act(async () => {});

        expect(actions.textContent).not.toContain('Opslaan');

        type('name', 'Piet Jansen');

        expect(actions.textContent).toContain('Opslaan');
        expect(actions.querySelector('a')!.getAttribute('href')).toBe('/users');

        fireEvent.click(buttonWithText('Verwijderen', actions));

        expect(await screen.findByText('Piet verwijderen?')).toBeTruthy();
    });
});
