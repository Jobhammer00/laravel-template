import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import InputError from '@/components/InputError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { store } from '@/routes/two-factor/login';
import type { TwoFactorConfigContent } from '@/types';

const toggleClass =
    'text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500';

export default function TwoFactorChallenge() {
    const [showRecoveryInput, setShowRecoveryInput] = useState(false);
    const [code, setCode] = useState('');

    const authConfigContent: TwoFactorConfigContent = showRecoveryInput
        ? {
              title: 'Herstelcode',
              description:
                  'Bevestig de toegang tot je account met een van je herstelcodes.',
              buttonText: 'inloggen met een authenticatiecode',
          }
        : {
              title: 'Authenticatiecode',
              description: 'Vul de code uit je authenticator-app in.',
              buttonText: 'inloggen met een herstelcode',
          };

    useEffect(() => {
        setLayoutProps({
            title: authConfigContent.title,
            description: authConfigContent.description,
        });
    }, [authConfigContent.title, authConfigContent.description]);

    const toggleRecoveryMode = (clearErrors: () => void): void => {
        setShowRecoveryInput(!showRecoveryInput);
        clearErrors();
        setCode('');
    };

    const toggle = (clearErrors: () => void) => (
        <div className="text-center text-sm text-muted-foreground">
            <span>of </span>
            <button
                type="button"
                className={toggleClass}
                onClick={() => toggleRecoveryMode(clearErrors)}
            >
                {authConfigContent.buttonText}
            </button>
        </div>
    );

    return (
        <div className="flex flex-col gap-8">
            <Head title="Tweestapsverificatie" />

            <div className="space-y-6">
                {!showRecoveryInput ? (
                    <Form
                        key="code"
                        {...store.form()}
                        className="space-y-4"
                        resetOnError
                        onError={() => setCode('')}
                    >
                        {({ errors, processing, clearErrors }) => (
                            <>
                                <input type="hidden" name="code" value={code} />
                                <div className="flex flex-col items-center justify-center space-y-3 text-center">
                                    <div className="flex w-full items-center justify-center">
                                        <InputOTP
                                            id="otp"
                                            value={code}
                                            onChange={setCode}
                                            maxLength={6}
                                            disabled={processing}
                                            autoFocus
                                        >
                                            <InputOTPGroup>
                                                {Array.from(
                                                    { length: 6 },
                                                    (_, index) => (
                                                        <InputOTPSlot
                                                            key={index}
                                                            index={index}
                                                        />
                                                    ),
                                                )}
                                            </InputOTPGroup>
                                        </InputOTP>
                                    </div>
                                    <InputError message={errors.code} />
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={processing}
                                >
                                    Doorgaan
                                </Button>
                                {toggle(clearErrors)}
                            </>
                        )}
                    </Form>
                ) : (
                    <Form
                        key="recovery"
                        {...store.form()}
                        className="space-y-4"
                        resetOnError
                    >
                        {({ errors, processing, clearErrors }) => (
                            <>
                                <Input
                                    name="recovery_code"
                                    type="text"
                                    placeholder="Herstelcode"
                                    autoFocus={showRecoveryInput}
                                    required
                                />
                                <InputError message={errors.recovery_code} />
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={processing}
                                >
                                    Doorgaan
                                </Button>
                                {toggle(clearErrors)}
                            </>
                        )}
                    </Form>
                )}
            </div>
        </div>
    );
}
