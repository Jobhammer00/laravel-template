import { Form, Head } from '@inertiajs/react';
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import InputError from '@/components/InputError';
import PasskeyVerify from '@/components/PasskeyVerify';
import PasswordInput from '@/components/PasswordInput';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    return (
        <div className="flex flex-col gap-8">
            <Head title="Wachtwoord bevestigen" />

            <PasskeyVerify
                routes={{
                    options: confirmOptions(),
                    submit: confirmStore(),
                }}
                label="Bevestigen met passkey"
                loadingLabel="Bevestigen…"
                separator="Of bevestig met je wachtwoord"
            />

            <Form {...store.form()} resetOnSuccess>
                {({ errors, processing }) => (
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="password">Wachtwoord</Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                className="mt-1 block w-full"
                                required
                                autoComplete="current-password"
                                autoFocus
                            />

                            <InputError message={errors.password} />
                        </div>

                        <div className="flex items-center">
                            <Button
                                className="w-full"
                                disabled={processing}
                                data-test="confirm-password-button"
                            >
                                {processing && <Spinner />}
                                Confirm password
                            </Button>
                        </div>
                    </div>
                )}
            </Form>
        </div>
    );
}

ConfirmPassword.layout = {
    title: 'Wachtwoord bevestigen',
    description:
        'Dit deel van de beheeromgeving is beveiligd. Bevestig je wachtwoord om verder te gaan.',
};
