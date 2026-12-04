import { router } from '@inertiajs/react';
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DeleteUserDialog from '@/components/users/DeleteUserDialog';
import { destroy } from '@/routes/users';

afterEach(() => {
    vi.restoreAllMocks();
});

const confirmButton = () =>
    [...document.querySelectorAll('button')].find(
        (button) => button.textContent?.trim() === 'Verwijderen',
    )!;

describe('DeleteUserDialog', () => {
    it('deletes the user after confirming', async () => {
        const remove = vi.spyOn(router, 'delete').mockImplementation(() => {});
        const onOpenChange = vi.fn();
        render(
            <DeleteUserDialog
                user={{ id: 7, name: 'Piet' }}
                open
                onOpenChange={onOpenChange}
            />,
        );

        expect(document.body.textContent).toContain('Piet verwijderen?');

        await act(async () => fireEvent.click(confirmButton()));

        expect(remove).toHaveBeenCalledWith(destroy.url(7), {
            preserveScroll: true,
        });
        expect(onOpenChange.mock.calls).toEqual([[false]]);
    });
});
