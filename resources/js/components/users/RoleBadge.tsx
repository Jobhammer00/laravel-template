import type { ComponentProps } from 'react';
import { Badge } from '@/components/ui/badge';

type Variant = ComponentProps<typeof Badge>['variant'];

const variants: Record<string, Variant> = {
    employee: 'outline',
    admin: 'secondary',
};

export default function RoleBadge({
    role,
    label,
}: {
    role: string;
    label: string;
}) {
    return <Badge variant={variants[role] ?? 'secondary'}>{label}</Badge>;
}
