import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import AppLogo from '@/components/AppLogo';
import NavMain from '@/components/NavMain';
import NavUser from '@/components/NavUser';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarTrigger,
} from '@/components/ui/sidebar';
import { visibleNavGroups } from '@/lib/permissions';
import { dashboard } from '@/routes';
import { index as users } from '@/routes/users';
import type { NavGroup } from '@/types';

const navGroups: NavGroup[] = [
    {
        title: 'Algemeen',
        items: [
            {
                title: 'Dashboard',
                href: dashboard(),
                icon: LayoutDashboard,
            },
            {
                title: 'User beheer',
                href: users(),
                icon: Users,
                permission: 'manage_users',
            },
        ],
    },
];

export default function AppSidebar({ children }: { children?: ReactNode }) {
    const { auth } = usePage().props;

    return (
        <>
            <Sidebar collapsible="icon" variant="sidebar">
                <SidebarHeader className="h-14 flex-row items-center gap-2.5 px-[18px] py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                    <Link
                        href={dashboard()}
                        className="flex flex-1 items-center gap-2.5 group-data-[collapsible=icon]:hidden"
                    >
                        <AppLogo />
                    </Link>
                    <SidebarTrigger
                        className="size-8 text-muted-foreground"
                        aria-label="Sidebar in-/uitklappen"
                        title="Sidebar in-/uitklappen"
                    />
                </SidebarHeader>

                <SidebarContent className="gap-2 py-2.5">
                    <NavMain
                        groups={visibleNavGroups(navGroups, auth.permissions)}
                    />
                </SidebarContent>

                <SidebarFooter className="p-2.5">
                    <NavUser />
                </SidebarFooter>
            </Sidebar>
            {children}
        </>
    );
}
