import { Head } from '@inertiajs/react';
import { CircleCheck } from 'lucide-react';
import SettingsRow from '@/components/settings/SettingsRow';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { edit } from '@/routes/appearance';
import type { Appearance as AppearanceValue } from '@/types';

const themes: { value: AppearanceValue; label: string; halves: string[] }[] = [
    { value: 'light', label: 'Licht', halves: ['light'] },
    { value: 'dark', label: 'Donker', halves: ['dark'] },
    { value: 'system', label: 'Systeem', halves: ['light', 'dark'] },
];

export default function Appearance() {
    const { appearance, updateAppearance } = useAppearance();

    return (
        <div>
            <Head title="Weergave" />
            <h1 className="sr-only">Weergave</h1>

            <div className="flex flex-col rounded-xl border bg-card px-6">
                <SettingsRow
                    title="Thema"
                    description="Kies hoe de beheeromgeving eruitziet. Je keuze wordt op dit apparaat onthouden."
                >
                    <div
                        role="radiogroup"
                        aria-label="Thema"
                        className="grid grid-cols-3 gap-2.5 sm:max-w-[420px]"
                    >
                        {themes.map((theme) => (
                            <button
                                key={theme.value}
                                type="button"
                                role="radio"
                                aria-checked={appearance === theme.value}
                                className="flex flex-col gap-1.5 rounded-lg border-2 bg-card px-1.5 pt-1.5 pb-2 text-left transition-colors aria-checked:border-primary"
                                onClick={() => updateAppearance(theme.value)}
                            >
                                <span className="flex h-[60px] overflow-hidden rounded-md border">
                                    {theme.halves.map((half) => (
                                        <span
                                            key={half}
                                            className={cn(
                                                half,
                                                'flex flex-1 gap-[5px] bg-background p-1.5',
                                            )}
                                        >
                                            <span className="flex w-[28%] flex-col gap-1 rounded-sm bg-sidebar px-[5px] py-1.5">
                                                <span className="h-1 rounded-xs bg-sidebar-accent-foreground/60" />
                                                <span className="h-1 w-[70%] rounded-xs bg-input" />
                                                <span className="h-1 w-[80%] rounded-xs bg-input" />
                                            </span>
                                            <span className="flex flex-1 flex-col gap-1 rounded-sm bg-card p-1.5">
                                                <span className="h-[5px] w-1/2 rounded-xs bg-foreground" />
                                                <span className="h-1 w-[80%] rounded-xs bg-input" />
                                                <span className="mt-auto h-2.5 w-[34%] rounded-[3px] bg-primary" />
                                            </span>
                                        </span>
                                    ))}
                                </span>
                                <span className="flex items-center justify-between px-0.5 text-[12.5px] font-bold">
                                    {theme.label}
                                    {appearance === theme.value && (
                                        <CircleCheck className="size-4 text-primary" />
                                    )}
                                </span>
                            </button>
                        ))}
                    </div>
                </SettingsRow>
            </div>
        </div>
    );
}

Appearance.layout = {
    breadcrumbs: [{ title: 'Instellingen', href: edit() }],
};
