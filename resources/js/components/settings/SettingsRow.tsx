import type { ReactNode } from 'react';

type Props = {
    title: string;
    description?: string;
    children?: ReactNode;
};

export default function SettingsRow({ title, description, children }: Props) {
    return (
        <div className="grid gap-x-10 gap-y-3 border-t py-5 first:border-t-0 md:grid-cols-3">
            <div className="flex flex-col gap-[3px]">
                <span className="text-sm leading-5 font-bold">{title}</span>
                {description && (
                    <span className="text-[12.5px] leading-[18px] text-pretty text-muted-foreground">
                        {description}
                    </span>
                )}
            </div>
            <div className="flex min-w-0 flex-col gap-3 md:col-span-2">
                {children}
            </div>
        </div>
    );
}
