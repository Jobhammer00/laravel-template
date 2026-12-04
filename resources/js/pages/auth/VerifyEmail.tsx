import { Form, Head } from '@inertiajs/react';
import TextLink from '@/components/TextLink';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { logout } from '@/routes';
import { send } from '@/routes/verification';

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <div className="flex flex-col gap-8">
            <Head title="E-mailadres bevestigen" />

            {status === 'verification-link-sent' && (
                <div className="mb-4 text-center text-sm font-medium text-success">
                    Er is een nieuwe bevestigingslink naar je e-mailadres
                    gestuurd.
                </div>
            )}

            <Form {...send.form()} className="space-y-6 text-center">
                {({ processing }) => (
                    <>
                        <Button disabled={processing} variant="secondary">
                            {processing && <Spinner />}
                            Bevestigingsmail opnieuw versturen
                        </Button>

                        <TextLink
                            href={logout()}
                            as="button"
                            className="mx-auto block text-sm"
                        >
                            Uitloggen
                        </TextLink>
                    </>
                )}
            </Form>
        </div>
    );
}

VerifyEmail.layout = {
    title: 'E-mailadres bevestigen',
    description:
        'Bevestig je e-mailadres via de link die we je net hebben gemaild.',
};
