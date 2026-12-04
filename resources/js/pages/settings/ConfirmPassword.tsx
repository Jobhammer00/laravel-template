import { Form, Head } from '@inertiajs/react';
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import InputError from '@/components/InputError';
import PasskeyVerify from '@/components/PasskeyVerify';
import PasswordInput from '@/components/PasswordInput';
import SettingsRow from '@/components/settings/SettingsRow';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/password/confirm';
import { edit } from '@/routes/security';

export default function ConfirmPassword() {
    return (
        <div>
            <Head title="Beveiliging" />
            <h1 className="sr-only">Beveiliging</h1>

            <div className="flex flex-col rounded-xl border bg-card px-6">
                <SettingsRow
                    title="Bevestig dat jij het bent"
                    description="Beveiliging is afgeschermd. Bevestig eerst je wachtwoord; dat blijft daarna drie uur geldig."
                >
                    <div className="flex max-w-sm flex-col">
                        <PasskeyVerify
                            routes={{
                                options: confirmOptions(),
                                submit: confirmStore(),
                            }}
                            label="Bevestig met passkey"
                            loadingLabel="Bevestigen…"
                            separator="Of met je wachtwoord"
                        />

                        <Form
                            {...store.form()}
                            resetOnSuccess
                            className="flex flex-col gap-3"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="password">
                                            Wachtwoord
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            autoComplete="current-password"
                                            autoFocus
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                    <div>
                                        <Button
                                            size="sm"
                                            disabled={processing}
                                            data-test="confirm-password-button"
                                        >
                                            {processing && <Spinner />}
                                            Bevestigen
                                        </Button>
                                    </div>
                                </>
                            )}
                        </Form>
                    </div>
                </SettingsRow>
            </div>
        </div>
    );
}

ConfirmPassword.layout = {
    breadcrumbs: [{ title: 'Instellingen', href: edit() }],
};
