import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/AppLogoIcon';

export default function AppLogo() {
    const name = usePage().props.name;

    return (
        <>
            <AppLogoIcon className="size-[22px] shrink-0 text-primary" />
            <div className="grid flex-1 text-left whitespace-nowrap group-data-[collapsible=icon]:hidden">
                <span className="text-[12.5px] leading-[15px] font-extrabold tracking-[0.2em] text-foreground uppercase">
                    {name}
                </span>
                <span className="text-[11px] leading-[14px] font-semibold text-muted-foreground">
                    Beheeromgeving
                </span>
            </div>
        </>
    );
}
