import type { ReactNode } from 'react';

export default function PageHeader({
    title,
    children,
}: {
    title: string;
    children?: ReactNode;
}) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
            <h1 className="shrink-0 text-[26px] leading-8 font-extrabold tracking-tight">
                {title}
            </h1>
            {children && (
                <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2">
                    {children}
                </div>
            )}
        </div>
    );
}
