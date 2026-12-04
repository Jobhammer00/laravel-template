import type { ReactNode } from 'react';
import AppLogo from '@/components/AppLogo';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export default function AuthCardLayout({
    title,
    description,
    children,
}: {
    title?: string;
    description?: string;
    children?: ReactNode;
}) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <div className="flex items-center gap-2.5 self-center">
                    <AppLogo />
                </div>

                <Card className="gap-6 rounded-xl py-6 shadow-sm">
                    <CardHeader className="gap-1.5 px-6 text-center">
                        <CardTitle className="text-xl font-bold tracking-tight">
                            {title}
                        </CardTitle>
                        <CardDescription className="text-[13px] text-pretty">
                            {description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-6">{children}</CardContent>
                </Card>
            </div>
        </div>
    );
}
