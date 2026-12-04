import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Check } from 'lucide-react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import InputError from '@/components/InputError';
import SettingsRow from '@/components/settings/SettingsRow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import RoleBadge from '@/components/users/RoleBadge';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';

export default function Profile() {
    const page = usePage();
    const user = page.props.auth.user;
    const rightCount = page.props.auth.permissions.length;

    return (
        <div>
            <Head title="Profiel" />
            <h1 className="sr-only">Profiel</h1>

            <div className="flex flex-col rounded-xl border bg-card px-6">
                <SettingsRow
                    title="Persoonlijke gegevens"
                    description="Zo zien collega’s je terug in orders, de auditlog en bij toegewezen taken."
                >
                    <Form
                        {...ProfileController.update.form()}
                        options={{ preserveScroll: true, preserveState: true }}
                        setDefaultsOnSuccess
                        className="flex flex-col gap-3"
                    >
                        {({
                            errors,
                            processing,
                            isDirty,
                            recentlySuccessful,
                        }) => (
                            <>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="name">Naam</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            defaultValue={user.name}
                                            required
                                            autoComplete="name"
                                        />
                                        <InputError message={errors.name} />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="email">
                                            E-mailadres
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            defaultValue={user.email}
                                            required
                                            autoComplete="username"
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                </div>

                                {Boolean(page.props.mustVerifyEmail) &&
                                    !user.email_verified_at && (
                                        <div className="text-[12.5px] text-muted-foreground">
                                            Je e-mailadres is nog niet
                                            bevestigd.{' '}
                                            <Link
                                                href={send()}
                                                as="button"
                                                className="font-semibold text-primary"
                                            >
                                                Stuur de bevestigingsmail
                                                opnieuw.
                                            </Link>
                                            {page.props.status ===
                                                'verification-link-sent' && (
                                                <p className="mt-1 font-semibold text-success">
                                                    Er is een nieuwe
                                                    bevestigingslink naar je
                                                    e-mailadres gestuurd.
                                                </p>
                                            )}
                                        </div>
                                    )}

                                <div className="flex items-center gap-2">
                                    <Button
                                        size="sm"
                                        disabled={processing || !isDirty}
                                        data-test="update-profile-button"
                                    >
                                        Opslaan
                                    </Button>
                                    {isDirty && (
                                        <Button
                                            type="reset"
                                            variant="ghost"
                                            size="sm"
                                        >
                                            Annuleren
                                        </Button>
                                    )}
                                    {recentlySuccessful && !isDirty && (
                                        <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-success">
                                            <Check className="size-3.5" />
                                            Opgeslagen
                                        </span>
                                    )}
                                </div>
                            </>
                        )}
                    </Form>
                </SettingsRow>

                <SettingsRow
                    title="Rol"
                    description="Wordt beheerd door een admin. Vraag een wijziging aan bij een beheerder."
                >
                    <div className="flex min-h-5 flex-wrap items-center gap-2.5">
                        <RoleBadge
                            role={String(user.role)}
                            label={page.props.auth.roleLabel}
                        />
                        <span className="text-[12.5px] text-muted-foreground">
                            {rightCount}{' '}
                            {rightCount === 1 ? 'recht' : 'rechten'}
                        </span>
                    </div>
                </SettingsRow>
            </div>
        </div>
    );
}

Profile.layout = {
    breadcrumbs: [{ title: 'Instellingen', href: edit() }],
};
