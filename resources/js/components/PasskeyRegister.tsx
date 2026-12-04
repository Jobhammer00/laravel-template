import { usePasskeyRegister } from '@laravel/passkeys/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/InputError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Props = {
    onSuccess?: () => void;
};

const getDefaultPasskeyName = () => {
    const ua = navigator.userAgent;

    const browser = [
        { pattern: /Edg|Edge/, name: 'Edge' },
        { pattern: /OPR|Opera|OPiOS/, name: 'Opera' },
        { pattern: /Firefox|FxiOS/, name: 'Firefox' },
        { pattern: /Chrome|CriOS/, name: 'Chrome' },
        { pattern: /Safari/, name: 'Safari' },
    ].find(({ pattern }) => pattern.test(ua))?.name;

    const os = [
        { pattern: /iPhone/, name: 'iPhone' },
        { pattern: /iPad|Macintosh(?=.*Mobile)/, name: 'iPad' },
        { pattern: /Android/, name: 'Android' },
        { pattern: /Mac/, name: 'Mac' },
        { pattern: /Windows/, name: 'Windows' },
    ].find(({ pattern }) => pattern.test(ua))?.name;

    return [browser, os].filter(Boolean).join(' on ') || '';
};

export default function PasskeyRegister({ onSuccess }: Props) {
    const [name, setName] = useState(getDefaultPasskeyName);
    const [showForm, setShowForm] = useState(false);

    const { register, isLoading, error, isSupported } = usePasskeyRegister({
        onSuccess: () => {
            setName('');
            setShowForm(false);
            onSuccess?.();
        },
    });

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault();

        if (!name.trim()) {
            return;
        }

        await register(name);
    };

    const handleCancel = () => {
        setShowForm(false);
        setName('');
    };

    if (!isSupported) {
        return (
            <Button
                variant="outline"
                size="sm"
                disabled
                title="Deze browser ondersteunt geen passkeys. Probeer Chrome, Safari of Edge."
            >
                <Plus />
                Passkey toevoegen
            </Button>
        );
    }

    if (!showForm) {
        return (
            <Button
                variant="outline"
                size="sm"
                onClick={() => setShowForm(true)}
            >
                <Plus />
                Passkey toevoegen
            </Button>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="basis-full space-y-3 rounded-lg border bg-muted p-4"
        >
            <div className="grid gap-2">
                <Label htmlFor="passkey-name">Naam van de passkey</Label>
                <Input
                    id="passkey-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Bijv. MacBook Pro, iPhone"
                    className="block w-full bg-card"
                    autoFocus
                />
                <p className="text-xs text-muted-foreground">
                    Zo herken je deze passkey later terug.
                </p>
            </div>

            {error && <InputError message={error} />}

            <div className="flex gap-2">
                <Button
                    type="submit"
                    size="sm"
                    disabled={isLoading || !name.trim()}
                >
                    {isLoading ? 'Bezig…' : 'Passkey registreren'}
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleCancel}
                >
                    Annuleren
                </Button>
            </div>
        </form>
    );
}
