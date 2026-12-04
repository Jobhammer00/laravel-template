import type { ReactNode } from 'react';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

type Props = {
    title: string;
    confirmLabel?: string;
    confirmVariant?: 'destructive' | 'default';
    disabled?: boolean;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    children?: ReactNode;
};

export default function ConfirmDeleteDialog({
    title,
    confirmLabel,
    confirmVariant,
    disabled,
    open,
    onOpenChange,
    onConfirm,
    children,
}: Props) {
    // Confirm before closing: closing first lets the page clear what it deletes.
    function confirm(): void {
        onConfirm();
        onOpenChange(false);
    }

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription asChild>
                        <div className="grid gap-2">{children}</div>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Annuleren</AlertDialogCancel>
                    <Button
                        variant={confirmVariant ?? 'destructive'}
                        disabled={disabled}
                        onClick={confirm}
                    >
                        {confirmLabel ?? 'Verwijderen'}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
