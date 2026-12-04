import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Ghost } from '@/hooks/use-pointer-drag';
import { cn } from '@/lib/utils';

type Props = {
    ghost: Ghost;
    className?: string;
    children?: ReactNode;
};

export default function DragGhost({ ghost, className, children }: Props) {
    return createPortal(
        <div
            className={cn(
                'pointer-events-none fixed top-0 left-0 z-50 flex items-center gap-2.5 border border-primary/60 bg-card shadow-lg',
                className,
            )}
            style={{
                width: `${ghost.width}px`,
                transform: `translate(${ghost.x}px, ${ghost.y}px)`,
            }}
        >
            {children}
        </div>,
        document.body,
    );
}
