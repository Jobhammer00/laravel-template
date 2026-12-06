import { useState } from 'react';

/**
 * Open state apart from the target: the target stays after closing, so a
 * confirm dialog keeps its text while it animates out.
 */
export function useConfirm<T>() {
    const [target, setTarget] = useState<T | null>(null);
    const [open, setOpen] = useState(false);

    function ask(value: T): void {
        setTarget(value);
        setOpen(true);
    }

    return { target, open, setOpen, ask };
}
