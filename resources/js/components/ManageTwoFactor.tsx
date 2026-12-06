import { Form } from '@inertiajs/react';
import { ShieldCheck, Smartphone } from 'lucide-react';
import { useState } from 'react';
import SettingsRow from '@/components/settings/SettingsRow';
import TwoFactorRecoveryCodes from '@/components/TwoFactorRecoveryCodes';
import TwoFactorSetupModal from '@/components/TwoFactorSetupModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTwoFactorAuth } from '@/hooks/use-two-factor-auth';
import { cn } from '@/lib/utils';
import { disable, enable } from '@/routes/two-factor';

export type Props = {
    canManageTwoFactor?: boolean;
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
};

export default function ManageTwoFactor({
    canManageTwoFactor = false,
    requiresConfirmation = false,
    twoFactorEnabled = false,
}: Props) {
    // The two-factor data lives in this component's state, so leaving the
    // page forgets it (the Vue version cleared it on unmount).
    const {
        qrCodeSvg,
        manualSetupKey,
        hasSetupData,
        clearSetupData,
        fetchSetupData,
        recoveryCodesList,
        fetchRecoveryCodes,
        errors,
    } = useTwoFactorAuth();
    const [showSetupModal, setShowSetupModal] = useState(false);

    if (!canManageTwoFactor) {
        return null;
    }

    return (
        <SettingsRow
            title="Tweestapsverificatie"
            description="Extra controle met een code uit een authenticator-app bij het inloggen."
        >
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border px-3.5 py-3">
                <div className="flex min-w-0 items-center gap-3">
                    <span
                        className={cn(
                            'flex size-[34px] shrink-0 items-center justify-center rounded-md',
                            twoFactorEnabled
                                ? 'bg-success-muted text-success'
                                : 'bg-muted text-muted-foreground',
                        )}
                    >
                        {twoFactorEnabled ? (
                            <ShieldCheck className="size-4" />
                        ) : (
                            <Smartphone className="size-4" />
                        )}
                    </span>
                    <div className="flex min-w-0 flex-col">
                        <span className="flex items-center gap-2 font-bold">
                            Authenticator-app
                            <Badge
                                variant={
                                    twoFactorEnabled ? 'default' : 'secondary'
                                }
                            >
                                {twoFactorEnabled ? 'Aan' : 'Uit'}
                            </Badge>
                        </span>
                        <span className="text-xs leading-4 text-muted-foreground">
                            {twoFactorEnabled
                                ? 'Bij het inloggen vragen we een code uit je app.'
                                : 'Bij het inloggen vragen we een code van je telefoon.'}
                        </span>
                    </div>
                </div>

                {twoFactorEnabled ? (
                    <Form {...disable.form()}>
                        {({ processing }) => (
                            <Button
                                type="submit"
                                variant="outline"
                                size="sm"
                                disabled={processing}
                            >
                                Uitzetten
                            </Button>
                        )}
                    </Form>
                ) : hasSetupData ? (
                    <Button size="sm" onClick={() => setShowSetupModal(true)}>
                        Instellen afronden
                    </Button>
                ) : (
                    <Form
                        {...enable.form()}
                        onSuccess={() => setShowSetupModal(true)}
                    >
                        {({ processing }) => (
                            <Button
                                type="submit"
                                size="sm"
                                disabled={processing}
                            >
                                Aanzetten
                            </Button>
                        )}
                    </Form>
                )}
            </div>

            {twoFactorEnabled && (
                <TwoFactorRecoveryCodes
                    recoveryCodesList={recoveryCodesList}
                    fetchRecoveryCodes={fetchRecoveryCodes}
                    errors={errors}
                />
            )}

            <TwoFactorSetupModal
                isOpen={showSetupModal}
                onIsOpenChange={setShowSetupModal}
                requiresConfirmation={requiresConfirmation}
                twoFactorEnabled={twoFactorEnabled}
                qrCodeSvg={qrCodeSvg}
                manualSetupKey={manualSetupKey}
                clearSetupData={clearSetupData}
                fetchSetupData={fetchSetupData}
                errors={errors}
            />
        </SettingsRow>
    );
}
