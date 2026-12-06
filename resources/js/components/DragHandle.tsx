import { GripVertical } from 'lucide-react';
import type { PointerEvent, ReactNode } from 'react';

type Props = {
    /** Finds the handle again after a keyboard move, see `data-grip`. */
    grip: string;
    label: string;
    onStart?: (event: PointerEvent<HTMLButtonElement>) => void;
    onMove?: (by: -1 | 1) => void;
    children?: ReactNode;
};

export default function DragHandle({
    grip,
    label,
    onStart,
    onMove,
    children,
}: Props) {
    return (
        <button
            type="button"
            data-grip={grip}
            className="cursor-grab touch-none rounded text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            aria-label={`${label} verplaatsen, pijltjes omhoog of omlaag`}
            onPointerDown={(event) => onStart?.(event)}
            onKeyDown={(event) => {
                if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                    event.preventDefault();
                    onMove?.(event.key === 'ArrowUp' ? -1 : 1);
                }
            }}
        >
            {children ?? <GripVertical className="size-4" />}
        </button>
    );
}
