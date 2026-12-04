import { router } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';
import { destroy } from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyRegistrationController';
import PasskeyItem from '@/components/PasskeyItem';
import PasskeyRegister from '@/components/PasskeyRegister';
import SettingsRow from '@/components/settings/SettingsRow';
import type { Passkey } from '@/types/auth';

export type Props = {
    canManagePasskeys?: boolean;
    passkeys?: Passkey[];
};

export default function ManagePasskeys({
    canManagePasskeys = false,
    passkeys = [],
}: Props) {
    if (!canManagePasskeys) {
        return null;
    }

    const handleDelete = (id: number, onError: () => void) => {
        router.delete(destroy.url(id), {
            preserveScroll: true,
            onError,
        });
    };

    const handleRegisterSuccess = () => {
        router.reload();
    };

    return (
        <SettingsRow
            title="Passkeys"
            description="Inloggen zonder wachtwoord, met Touch ID, Face ID of een beveiligingssleutel."
        >
            {passkeys.length ? (
                <>
                    <div className="overflow-hidden rounded-lg border">
                        {passkeys.map((passkey) => (
                            <PasskeyItem
                                key={passkey.id}
                                passkey={passkey}
                                onRemove={handleDelete}
                            />
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <PasskeyRegister onSuccess={handleRegisterSuccess} />
                    </div>
                </>
            ) : (
                <div className="flex flex-wrap items-center gap-3.5 rounded-lg border border-dashed border-input p-3.5">
                    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <KeyRound className="size-4" />
                    </span>
                    <div className="flex min-w-[180px] flex-1 flex-col">
                        <span className="font-bold">Nog geen passkeys</span>
                        <span className="text-xs leading-4 text-muted-foreground">
                            Voeg er een toe om zonder wachtwoord in te loggen.
                        </span>
                    </div>
                    <PasskeyRegister onSuccess={handleRegisterSuccess} />
                </div>
            )}
        </SettingsRow>
    );
}
