import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types';

export default function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItem[];
}) {
    const back =
        breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2] : null;

    return (
        <header
            className={cn(
                'sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between gap-4 bg-background px-4 md:px-7',
                breadcrumbs.length === 0 && !back && 'md:hidden',
            )}
        >
            <div
                className={cn(
                    'flex shrink-0 items-center gap-1',
                    back && '-ml-2',
                )}
            >
                <SidebarTrigger className="md:hidden" />
                {back && (
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        asChild
                        aria-label="Terug"
                        title="Terug"
                    >
                        <Link href={back.href}>
                            <ArrowLeft />
                        </Link>
                    </Button>
                )}
                {breadcrumbs.length > 0 && (
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                )}
            </div>
            <div
                id="page-actions"
                className="flex min-w-0 flex-auto items-center justify-end gap-2"
            />
        </header>
    );
}
