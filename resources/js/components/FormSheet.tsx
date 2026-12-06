import { useState } from 'react';
import type { ReactNode } from 'react';
import ConfirmDeleteDialog from '@/components/ConfirmDeleteDialog';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';

type Props = {
    title: string;
    /** Read by screen readers only. */
    description: string;
    /** Closing asks first while there are unsaved changes. */
    dirty: boolean;
    processing: boolean;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: () => void;
    children?: ReactNode;
};

export default function FormSheet({
    title,
    description,
    dirty,
    processing,
    open,
    onOpenChange,
    onSubmit,
    children,
}: Props) {
    const [leaving, setLeaving] = useState(false);

    function close(): void {
        if (dirty) {
            setLeaving(true);
        } else {
            onOpenChange(false);
        }
    }

    return (
        <>
            <Sheet
                open={open}
                onOpenChange={(value) => (value ? onOpenChange(true) : close())}
            >
                <SheetContent className="w-full gap-0 bg-card sm:max-w-[440px]">
                    <form
                        className="flex min-h-0 flex-1 flex-col"
                        onSubmit={(event) => {
                            event.preventDefault();
                            onSubmit();
                        }}
                    >
                        <SheetHeader className="border-b px-5 pt-[18px] pb-3.5">
                            <SheetTitle className="text-base font-extrabold">
                                {title}
                            </SheetTitle>
                            <SheetDescription className="sr-only">
                                {description}
                            </SheetDescription>
                        </SheetHeader>
                        <div className="grid flex-1 grid-cols-[minmax(0,1fr)] content-start gap-5 overflow-y-auto px-5 py-[18px]">
                            {children}
                        </div>
                        <SheetFooter className="flex-row justify-end gap-2.5 border-t px-5 py-3.5">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={close}
                            >
                                Annuleren
                            </Button>
                            <Button type="submit" disabled={processing}>
                                Opslaan
                            </Button>
                        </SheetFooter>
                    </form>
                </SheetContent>
            </Sheet>

            <ConfirmDeleteDialog
                open={leaving}
                onOpenChange={setLeaving}
                title="Wijzigingen weggooien?"
                confirmLabel="Weggooien"
                onConfirm={() => onOpenChange(false)}
            >
                <p>Je hebt wijzigingen gemaakt die nog niet zijn opgeslagen.</p>
            </ConfirmDeleteDialog>
        </>
    );
}
