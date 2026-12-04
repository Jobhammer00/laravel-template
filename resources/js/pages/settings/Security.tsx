import { Form, Head } from '@inertiajs/react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import InputError from '@/components/InputError';
import ManagePasskeys from '@/components/ManagePasskeys';
import type { Props as ManagePasskeysProps } from '@/components/ManagePasskeys';
import ManageTwoFactor from '@/components/ManageTwoFactor';
import type { Props as ManageTwoFactorProps } from '@/components/ManageTwoFactor';
import PasswordInput from '@/components/PasswordInput';
import SettingsRow from '@/components/settings/SettingsRow';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/security';

type Props = {
    passwordRules: string;
} & ManagePasskeysProps &
    ManageTwoFactorProps;

export default function Security({
    passwordRules,
    canManageTwoFactor,
    requiresConfirmation,
    twoFactorEnabled,
    canManagePasskeys,
    passkeys,
}: Props) {
    return (
        <div>
            <Head title="Beveiliging" />
            <h1 className="sr-only">Beveiliging</h1>

            <div className="flex flex-col rounded-xl border bg-card px-6">
                <SettingsRow
                    title="Wachtwoord"
                    description="Kies een lang, willekeurig wachtwoord. Je blijft ingelogd op dit apparaat."
                >
                    <Form
                        {...SecurityController.update.form()}
                        options={{ preserveScroll: true }}
                        resetOnSuccess
                        resetOnError={[
                            'password',
                            'password_confirmation',
                            'current_password',
                        ]}
                        className="flex flex-col gap-3"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-1.5">
                                    <Label htmlFor="current_password">
                                        Huidig wachtwoord
                                    </Label>
                                    <PasswordInput
                                        id="current_password"
                                        name="current_password"
                                        autoComplete="current-password"
                                    />
                                    <InputError
                                        message={errors.current_password}
                                    />
                                </div>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="password">
                                            Nieuw wachtwoord
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            autoComplete="new-password"
                                            passwordrules={passwordRules}
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="password_confirmation">
                                            Herhaal nieuw wachtwoord
                                        </Label>
                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            autoComplete="new-password"
                                            passwordrules={passwordRules}
                                        />
                                        <InputError
                                            message={
                                                errors.password_confirmation
                                            }
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Button
                                        size="sm"
                                        disabled={processing}
                                        data-test="update-password-button"
                                    >
                                        Wachtwoord wijzigen
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </SettingsRow>

                <ManageTwoFactor
                    canManageTwoFactor={canManageTwoFactor}
                    requiresConfirmation={requiresConfirmation}
                    twoFactorEnabled={twoFactorEnabled}
                />

                <ManagePasskeys
                    canManagePasskeys={canManagePasskeys}
                    passkeys={passkeys}
                />
            </div>
        </div>
    );
}

Security.layout = {
    breadcrumbs: [{ title: 'Instellingen', href: edit() }],
};
