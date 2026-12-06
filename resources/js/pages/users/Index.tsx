import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import UserAvatar from '@/components/UserAvatar';
import RoleBadge from '@/components/users/RoleBadge';
import StatusBadge from '@/components/users/StatusBadge';
import { sameRights } from '@/lib/permissions';
import { create, edit } from '@/routes/users';

type Props = {
    users: App.Data.UserData[];
    permissionTotal: number;
    roles: App.Data.RoleData[];
};

const columns = ['Gebruiker', 'Rol', 'Rechten', 'Status'];

export default function Index({ users, permissionTotal, roles }: Props) {
    const rolesByValue = new Map(roles.map((role) => [role.value, role]));

    const deviates = (user: App.Data.UserData): boolean =>
        !sameRights(
            user.permissions,
            rolesByValue.get(user.role)?.permissions ?? [],
        );

    return (
        <div className="flex flex-col gap-3 px-4 pt-2 pb-8 md:px-7 md:pt-7">
            <Head title="User beheer" />

            <PageHeader title="User beheer">
                <Button size="sm" asChild>
                    <Link href={create()}>
                        <Plus />
                        Gebruiker toevoegen
                    </Link>
                </Button>
            </PageHeader>

            <div className="overflow-hidden rounded-xl border bg-card">
                <Table className="text-sm">
                    <TableHeader className="bg-muted">
                        <TableRow className="hover:bg-transparent">
                            {columns.map((column) => (
                                <TableHead
                                    key={column}
                                    className="h-auto px-4 py-3 text-[11px] leading-4 font-bold tracking-[0.06em] uppercase"
                                >
                                    {column}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow
                                key={user.id}
                                className="relative hover:bg-muted"
                            >
                                <TableCell className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <UserAvatar name={user.name} />
                                        <div className="grid leading-tight">
                                            <Link
                                                href={edit(user.id)}
                                                className="font-bold text-foreground after:absolute after:inset-0 hover:no-underline"
                                            >
                                                {user.name}
                                            </Link>
                                            <span className="text-xs text-muted-foreground">
                                                {user.email}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="px-4 py-3">
                                    <RoleBadge
                                        role={user.role}
                                        label={
                                            rolesByValue.get(user.role)
                                                ?.label ?? user.role
                                        }
                                    />
                                </TableCell>
                                <TableCell className="px-4 py-3 tabular-nums">
                                    {user.permissions.length} van{' '}
                                    {permissionTotal} rechten
                                    {deviates(user) && (
                                        <span
                                            className="text-[11px] font-bold text-warning"
                                            title="Wijkt af van de standaardrechten van de rol"
                                        >
                                            {' '}
                                            · afwijkend
                                        </span>
                                    )}
                                </TableCell>
                                <TableCell className="px-4 py-3">
                                    <StatusBadge active={user.is_active} />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

Index.layout = { breadcrumbs: [] };
