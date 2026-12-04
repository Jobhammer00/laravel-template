import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type Props = {
    icon?: LucideIcon;
    actions?: ReactNode;
    children?: ReactNode;
};

// One empty state for every screen: an icon, a short text, and optionally a way out.
export default function EmptyState({ icon: Icon, actions, children }: Props) {
    return (
        <div className="grid place-items-center gap-3 px-5 py-[60px] text-center text-muted-foreground">
            {Icon && <Icon className="size-7" strokeWidth={1.6} />}
            <p className="m-0 leading-normal">{children}</p>
            {actions}
        </div>
    );
}
