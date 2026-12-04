import { router } from '@inertiajs/react';
import ConfirmDeleteDialog from '@/components/ConfirmDeleteDialog';
import { destroy } from '@/routes/users';

type Props = {
    user: { id: number; name: string };
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export default function DeleteUserDialog({ user, open, onOpenChange }: Props) {
    function remove(): void {
        router.delete(destroy.url(user.id), { preserveScroll: true });
    }

    return (
        <ConfirmDeleteDialog
            open={open}
            onOpenChange={onOpenChange}
            title={`${user.name} verwijderen?`}
            onConfirm={remove}
        >
            <p>
                De gebruiker kan niet meer inloggen en verdwijnt uit het
                overzicht. Eerdere acties blijven herleidbaar.
            </p>
        </ConfirmDeleteDialog>
    );
}
