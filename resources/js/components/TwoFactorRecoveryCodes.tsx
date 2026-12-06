import { Form } from '@inertiajs/react';
import { Eye, EyeOff, LockKeyhole, RefreshCw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import AlertError from '@/components/AlertError';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { regenerateRecoveryCodes } from '@/routes/two-factor';

type Props = {
    recoveryCodesList: string[];
    fetchRecoveryCodes: () => Promise<void>;
    errors: string[];
};

export default function TwoFactorRecoveryCodes({
    recoveryCodesList,
    fetchRecoveryCodes,
    errors,
}: Props) {
    const [isRecoveryCodesVisible, setIsRecoveryCodesVisible] = useState(false);
    const recoveryCodeSectionRef = useRef<HTMLDivElement>(null);

    const toggleRecoveryCodesVisibility = async () => {
        if (!isRecoveryCodesVisible && !recoveryCodesList.length) {
            await fetchRecoveryCodes();
        }

        setIsRecoveryCodesVisible(!isRecoveryCodesVisible);
    };

    useEffect(() => {
        if (isRecoveryCodesVisible) {
            recoveryCodeSectionRef.current?.scrollIntoView({
                behavior: 'smooth',
            });
        }
    }, [isRecoveryCodesVisible]);

    // Once on mount, as the Vue version did: a failed load must not loop.
    useEffect(() => {
        if (!recoveryCodesList.length) {
            void fetchRecoveryCodes();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const ToggleIcon = isRecoveryCodesVisible ? EyeOff : Eye;

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex gap-3">
                    <LockKeyhole className="size-4" />
                    2FA recovery codes
                </CardTitle>
                <CardDescription>
                    Recovery codes let you regain access if you lose your 2FA
                    device. Store them in a secure password manager.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-3 select-none sm:flex-row sm:items-center sm:justify-between">
                    <Button
                        onClick={() => void toggleRecoveryCodesVisibility()}
                        className="w-fit"
                    >
                        <ToggleIcon className="size-4" />
                        {isRecoveryCodesVisible ? 'Hide' : 'View'} recovery
                        codes
                    </Button>

                    {isRecoveryCodesVisible && recoveryCodesList.length > 0 && (
                        <Form
                            {...regenerateRecoveryCodes.form()}
                            options={{ preserveScroll: true }}
                            onSuccess={() => void fetchRecoveryCodes()}
                        >
                            {({ processing }) => (
                                <Button
                                    variant="secondary"
                                    type="submit"
                                    disabled={processing}
                                >
                                    <RefreshCw /> Regenerate codes
                                </Button>
                            )}
                        </Form>
                    )}
                </div>
                <div
                    className={cn(
                        'relative overflow-hidden transition-all duration-300',
                        isRecoveryCodesVisible
                            ? 'h-auto opacity-100'
                            : 'h-0 opacity-0',
                    )}
                >
                    {errors?.length ? (
                        <div className="mt-6">
                            <AlertError errors={errors} />
                        </div>
                    ) : (
                        <div className="mt-3 space-y-3">
                            <div
                                ref={recoveryCodeSectionRef}
                                className="grid gap-1 rounded-lg bg-muted p-4 font-mono text-sm"
                            >
                                {recoveryCodesList.length ? (
                                    recoveryCodesList.map((code, index) => (
                                        <div key={index}>{code}</div>
                                    ))
                                ) : (
                                    <div className="space-y-2">
                                        {Array.from({ length: 8 }, (_, n) => (
                                            <div
                                                key={n}
                                                className="h-4 animate-pulse rounded bg-muted-foreground/20"
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground select-none">
                                Each recovery code can be used once to access
                                your account and will be removed after use. If
                                you need more, click{' '}
                                <span className="font-bold">
                                    Regenerate codes
                                </span>{' '}
                                above.
                            </p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
