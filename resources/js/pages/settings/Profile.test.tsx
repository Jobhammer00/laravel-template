import { router } from '@inertiajs/react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Profile from '@/pages/settings/Profile';

const props = vi.hoisted(() => ({
    mustVerifyEmail: false,
    status: null as string | null,
    auth: {
        user: {
            id: 1,
            name: 'Piet Jansen',
            email: 'piet@example.com',
            email_verified_at: null as string | null,
            role: 'pim_employee',
        },
        roleLabel: 'PIM medewerker',
        permissions: ['view_products'],
    },
}));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
    usePage: () => ({ props }),
}));

afterEach(() => {
    props.mustVerifyEmail = false;
    props.status = null;
    props.auth.permissions = ['view_products'];
    vi.restoreAllMocks();
});

const saveButton = () =>
    document.querySelector<HTMLButtonElement>(
        '[data-test=update-profile-button]',
    )!;

describe('settings Profile', () => {
    it('saves a changed name and confirms it was saved', async () => {
        const visit = vi
            .spyOn(router, 'visit')
            .mockImplementation((_url, options) =>
                options?.onSuccess?.({ props: {} } as never),
            );
        const { container } = render(<Profile />);

        expect(container.querySelector<HTMLInputElement>('#email')!.value).toBe(
            'piet@example.com',
        );
        expect(saveButton().disabled).toBe(true);

        fireEvent.input(container.querySelector('#name')!, {
            target: { value: 'Piet de Vries' },
        });

        await waitFor(() => expect(saveButton().disabled).toBe(false));
        expect(container.textContent).toContain('Annuleren');

        fireEvent.submit(container.querySelector('form')!);

        await waitFor(() =>
            expect(container.textContent).toContain('Opgeslagen'),
        );
        expect(visit).toHaveBeenCalledWith(
            '/settings/profile?_method=PATCH',
            expect.objectContaining({
                method: 'post',
                data: { name: 'Piet de Vries', email: 'piet@example.com' },
                preserveScroll: true,
            }),
        );
    });

    it('shows the role and how many rights come with it', () => {
        const one = render(<Profile />);
        expect(one.container.textContent).toContain('PIM medewerker');
        expect(one.container.textContent).toContain('1 recht');
        one.unmount();

        props.auth.permissions = ['view_products', 'manage_users'];
        expect(render(<Profile />).container.textContent).toContain(
            '2 rechten',
        );
    });

    it('offers to send the verification mail again for an unverified address', () => {
        props.mustVerifyEmail = true;
        props.status = 'verification-link-sent';
        const { container } = render(<Profile />);

        expect(container.textContent).toContain(
            'Je e-mailadres is nog niet bevestigd.',
        );
        expect(
            screen.getByRole('button', { name: /Stuur de bevestigingsmail/ }),
        ).toBeTruthy();
        expect(container.textContent).toContain(
            'Er is een nieuwe bevestigingslink',
        );
    });

    it('does not ask to verify when that is not required', () => {
        expect(render(<Profile />).container.textContent).not.toContain(
            'nog niet bevestigd',
        );
    });
});
