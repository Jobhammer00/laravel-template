import { Head, Link, setLayoutProps, useForm, usePage } from '@inertiajs/react';
import { Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/InputError';
import PageActions from '@/components/PageActions';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import UserAvatar from '@/components/UserAvatar';
import DeleteUserDialog from '@/components/users/DeleteUserDialog';
import { useConfirm } from '@/hooks/use-confirm';
import {
    inOrder,
    rightsForRole,
    sameRights,
    setRight,
} from '@/lib/permissions';
import type { ApplyMode } from '@/lib/permissions';
import { create, edit, index, store, update } from '@/routes/users';

type Props = {
    user: App.Data.UserData | null;
    roles: App.Data.RoleData[];
    permissionGroups: App.Data.PermissionGroupData[];
    canDelete: boolean;
};

export default function Edit({
    user,
    roles,
    permissionGroups,
    canDelete,
}: Props) {
    const title = user?.name ?? 'Nieuwe gebruiker';
    const [deleting, setDeleting] = useState(false);
    const [query, setQuery] = useState('');

    // The server refuses it too; saying so on the click beats a refusal at save.
    const isSelf = user?.id === usePage().props.auth.user.id;
    const refuseOwnRights = (): boolean => {
        if (isSelf) {
            toast.error('Je kunt je eigen rol en rechten niet wijzigen.');
        }

        return isSelf;
    };

    setLayoutProps({
        breadcrumbs: [
            { title: 'User beheer', href: index() },
            { title, href: user ? edit(user.id) : create() },
        ],
    });

    const roleOf = (value: App.Enums.Role): App.Data.RoleData =>
        roles.find((role) => role.value === value) ?? roles[0];

    // Rights stay in screen order, so toggling one back is not a change.
    const order = permissionGroups.flatMap((group) =>
        group.permissions.map((permission) => permission.value),
    );
    const ordered = (permissions: App.Enums.Permission[]) =>
        inOrder(order, permissions);

    const initialRole = roleOf(user?.role ?? roles[0].value);

    const form = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        is_active: user?.is_active ?? true,
        role: initialRole.value,
        permissions: ordered(user?.permissions ?? initialRole.permissions),
    });

    const permissionTotal = permissionGroups.reduce(
        (total, group) => total + group.permissions.length,
        0,
    );

    const currentRole = roleOf(form.data.role);
    const followsRole = sameRights(
        form.data.permissions,
        currentRole.permissions,
    );

    const extra = form.data.permissions.filter(
        (permission) => !currentRole.permissions.includes(permission),
    ).length;
    const missing = currentRole.permissions.filter(
        (permission) => !form.data.permissions.includes(permission),
    ).length;
    const deviation = [
        extra ? `${extra} extra` : '',
        missing ? `${missing} ontbreekt` : '',
    ]
        .filter(Boolean)
        .join(' · ');

    const {
        target: roleToApply,
        open: applyOpen,
        setOpen: setApplyOpen,
        ask: askApply,
    } = useConfirm<App.Data.RoleData>();

    function chooseRole(role: App.Data.RoleData): void {
        if (isSelf && (role.value !== form.data.role || !followsRole)) {
            refuseOwnRights();

            return;
        }

        if (followsRole && (!user || role.value === form.data.role)) {
            form.setData({
                ...form.data,
                role: role.value,
                permissions: ordered(role.permissions),
            });

            return;
        }

        askApply(role);
    }

    function applyRole(mode: ApplyMode): void {
        if (!roleToApply) {
            return;
        }

        form.setData({
            ...form.data,
            role: roleToApply.value,
            permissions: ordered(
                rightsForRole(
                    form.data.permissions,
                    roleToApply.permissions,
                    mode,
                ),
            ),
        });

        setApplyOpen(false);
    }

    function setPermission(
        value: App.Enums.Permission,
        granted: boolean,
    ): void {
        if (refuseOwnRights()) {
            return;
        }

        form.setData(
            'permissions',
            ordered(setRight(form.data.permissions, value, granted)),
        );
    }

    const term = query.trim().toLowerCase();
    const visibleGroups = permissionGroups
        .map((group) => ({
            ...group,
            permissions: group.permissions.filter((permission) =>
                permission.label.toLowerCase().includes(term),
            ),
        }))
        .filter((group) => group.permissions.length > 0);

    function submit(event: FormEvent): void {
        event.preventDefault();

        // The first error can sit far below the fold, e.g. a right taken from yourself.
        const onError = (errors: Record<string, string>) =>
            toast.error(Object.values(errors)[0]);

        if (user) {
            form.put(update.url(user.id), { preserveScroll: true, onError });
        } else {
            form.post(store.url(), { onError });
        }
    }

    return (
        <div className="flex flex-col gap-3.5 px-4 pt-2 pb-8 md:px-7">
            <Head title={title} />
            <h1 className="sr-only">{title}</h1>

            <PageActions>
                {canDelete && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleting(true)}
                    >
                        <Trash2 />
                        Verwijderen
                    </Button>
                )}
                {form.isDirty && (
                    <>
                        <Button variant="outline" size="sm" asChild>
                            <Link href={index()}>Annuleren</Link>
                        </Button>
                        <Button
                            type="submit"
                            form="user-form"
                            size="sm"
                            disabled={form.processing}
                        >
                            Opslaan
                        </Button>
                    </>
                )}
            </PageActions>

            {user && (
                <div className="flex items-center gap-3 pb-1">
                    <UserAvatar name={user.name} size={44} />
                    <div className="flex min-w-0 flex-col">
                        <span className="truncate text-[22px] leading-7 font-extrabold">
                            {user.name}
                        </span>
                        <span className="text-[13px] text-muted-foreground">
                            {roleOf(user.role).label}
                        </span>
                    </div>
                </div>
            )}

            <form
                id="user-form"
                className="flex flex-col gap-3.5"
                onSubmit={submit}
            >
                <div className="grid items-start gap-3.5 lg:grid-cols-2">
                    <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
                        <h2 className="text-[13px] font-bold tracking-[0.03em] uppercase">
                            Gegevens
                        </h2>

                        <div className="grid gap-1.5">
                            <Label htmlFor="name">Naam</Label>
                            <Input
                                id="name"
                                value={form.data.name}
                                onChange={(event) =>
                                    form.setData('name', event.target.value)
                                }
                                required
                                autoComplete="off"
                                placeholder="Voor- en achternaam"
                            />
                            <InputError message={form.errors.name} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="email">E-mailadres</Label>
                            <Input
                                id="email"
                                value={form.data.email}
                                onChange={(event) =>
                                    form.setData('email', event.target.value)
                                }
                                type="email"
                                required
                                autoComplete="off"
                                placeholder="naam@example.com"
                            />
                            <InputError message={form.errors.email} />
                            {!user && (
                                <p className="text-xs text-muted-foreground">
                                    De gebruiker krijgt op dit adres een
                                    uitnodiging om een wachtwoord in te stellen.
                                </p>
                            )}
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="is_active"
                                className="flex w-fit cursor-pointer items-center gap-2.5 text-[13px] font-semibold"
                            >
                                <Checkbox
                                    id="is_active"
                                    checked={form.data.is_active}
                                    onCheckedChange={(checked) =>
                                        form.setData(
                                            'is_active',
                                            checked === true,
                                        )
                                    }
                                />
                                Account is actief
                            </Label>
                            <InputError message={form.errors.is_active} />
                        </div>
                    </section>

                    <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
                        <h2
                            id="role-heading"
                            className="text-[13px] font-bold tracking-[0.03em] uppercase"
                        >
                            Rol
                        </h2>
                        <div
                            role="radiogroup"
                            aria-labelledby="role-heading"
                            className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2"
                        >
                            {roles.map((role) => (
                                <button
                                    key={role.value}
                                    type="button"
                                    role="radio"
                                    aria-checked={form.data.role === role.value}
                                    className="group flex flex-col items-start gap-0.5 rounded-md border px-3 py-2.5 text-left transition-colors hover:bg-muted aria-checked:border-primary aria-checked:bg-primary-muted"
                                    onClick={() => chooseRole(role)}
                                >
                                    <span className="text-[13px] font-bold text-foreground group-aria-checked:text-primary">
                                        {role.label}
                                    </span>
                                    <span className="text-[11.5px] text-muted-foreground group-aria-checked:text-primary">
                                        {role.tag}
                                    </span>
                                </button>
                            ))}
                        </div>
                        <InputError message={form.errors.role} />
                    </section>
                </div>

                <section className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <h2 className="text-[13px] font-bold tracking-[0.03em] uppercase">
                            Rechten per functionaliteit
                        </h2>
                        <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            className="text-primary"
                            disabled={followsRole}
                            title={
                                followsRole
                                    ? 'De rechten volgen de rol al'
                                    : undefined
                            }
                            onClick={() =>
                                !refuseOwnRights() && askApply(currentRole)
                            }
                        >
                            Toepassen volgens rol
                        </Button>
                    </div>

                    <p className="-mt-1.5 text-[12.5px] leading-[19px] text-pretty text-muted-foreground">
                        Rechten zijn beschrijvend,{' '}
                        <b className="text-foreground">binair</b> (wel of geen
                        recht) en gelden per{' '}
                        <b className="text-foreground">functionaliteit</b>, niet
                        per scherm. Waar inzage zelf een recht is, is dat een
                        eigen bekijken-recht; een beheren-recht omvat het
                        bekijken. Standaard volgt dit de rol; per gebruiker kun
                        je afwijken.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <div className="relative w-full max-w-[340px]">
                            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={query}
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                type="search"
                                placeholder="Zoek op functionaliteit…"
                                aria-label="Zoek op functionaliteit"
                                className="pl-8"
                            />
                        </div>
                        <span className="text-[12.5px] text-muted-foreground">
                            <b className="text-foreground tabular-nums">
                                {form.data.permissions.length} van{' '}
                                {permissionTotal}
                            </b>{' '}
                            rechten toegekend
                        </span>
                        {deviation && (
                            <Badge variant="outline">
                                Wijkt af van {currentRole.label}: {deviation}
                            </Badge>
                        )}
                    </div>

                    {visibleGroups.length === 0 && (
                        <p className="py-6 text-center text-[12.5px] text-muted-foreground">
                            Geen functionaliteit gevonden voor „{query.trim()}”.
                        </p>
                    )}

                    {visibleGroups.map((group) => (
                        <div
                            key={group.value}
                            className="flex flex-col gap-1.5"
                        >
                            <h3 className="pt-1.5 text-[10.5px] font-bold tracking-[0.08em] text-muted-foreground uppercase">
                                {group.label}
                            </h3>
                            {group.permissions.map((permission) => {
                                const granted = form.data.permissions.includes(
                                    permission.value,
                                );

                                return (
                                    <Label
                                        key={permission.value}
                                        htmlFor={`permission-${permission.value}`}
                                        className="flex cursor-pointer items-center justify-between gap-3 rounded-md border bg-card px-3 py-2.5 has-data-[state=checked]:border-primary-border has-data-[state=checked]:bg-primary-muted"
                                    >
                                        <span className="flex flex-col gap-0.5">
                                            <span className="text-[13.5px] font-bold">
                                                {permission.label}
                                            </span>
                                            <span className="text-[11.5px] font-normal text-muted-foreground">
                                                {granted
                                                    ? 'recht toegekend'
                                                    : 'geen recht'}
                                            </span>
                                        </span>
                                        <Checkbox
                                            id={`permission-${permission.value}`}
                                            checked={granted}
                                            onCheckedChange={(checked) =>
                                                setPermission(
                                                    permission.value,
                                                    checked === true,
                                                )
                                            }
                                        />
                                    </Label>
                                );
                            })}
                        </div>
                    ))}
                    <InputError message={form.errors.permissions} />
                </section>
            </form>

            <AlertDialog open={applyOpen} onOpenChange={setApplyOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Rechten volgens {roleToApply?.label}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Je past de rechten van deze gebruiker aan.
                            Overschrijven maakt ze gelijk aan de rol; aanvullen
                            zet alleen ontbrekende rechten van de rol erbij en
                            laat de rest staan.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Niets wijzigen</AlertDialogCancel>
                        <Button
                            variant="outline"
                            onClick={() => applyRole('merge')}
                        >
                            Alleen aanvullen
                        </Button>
                        <Button onClick={() => applyRole('overwrite')}>
                            Alles overschrijven
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {user && (
                <DeleteUserDialog
                    open={deleting}
                    onOpenChange={setDeleting}
                    user={user}
                />
            )}
        </div>
    );
}
