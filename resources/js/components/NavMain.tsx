import { Link } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { toUrl } from '@/lib/utils';
import type { NavGroup, NavItem } from '@/types';

export default function NavMain({ groups }: { groups: NavGroup[] }) {
    const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();

    // Trailing slash: /users must not light up on /users-export.
    const isActive = (href: NavItem['href']): boolean =>
        isCurrentUrl(href) || isCurrentOrParentUrl(`${toUrl(href)}/`);

    return groups.map((group) => (
        <Collapsible
            key={group.title}
            defaultOpen
            className="group/collapsible"
        >
            <SidebarGroup className="px-2.5 py-0">
                <SidebarGroupLabel
                    asChild
                    className="h-[26px] px-2.5 text-[10.5px] font-bold tracking-[0.08em] text-muted-foreground uppercase group-data-[collapsible=icon]:invisible"
                >
                    <CollapsibleTrigger className="flex w-full items-center justify-between">
                        {group.title}
                        <ChevronDown className="size-3 transition-transform group-data-[state=closed]/collapsible:-rotate-90" />
                    </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                    <SidebarMenu className="gap-px">
                        {group.items.map((item) => (
                            <SidebarMenuItem
                                key={item.title}
                                className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center"
                            >
                                <SidebarMenuButton
                                    asChild
                                    isActive={[
                                        item.href,
                                        ...(item.activeFor ?? []),
                                    ].some(isActive)}
                                    tooltip={item.title}
                                    className="h-8 gap-2.5 px-3 text-[13px] font-semibold text-sidebar-foreground hover:bg-secondary hover:text-sidebar-foreground data-[active=true]:font-semibold data-[active=true]:hover:bg-sidebar-accent data-[active=true]:hover:text-sidebar-accent-foreground [&>svg]:text-muted-foreground data-[active=true]:[&>svg]:text-sidebar-accent-foreground"
                                >
                                    <Link href={item.href}>
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                                {!!item.alert && (
                                    <SidebarMenuBadge
                                        className="bg-destructive-muted text-destructive peer-hover/menu-button:text-destructive peer-data-[active=true]/menu-button:text-destructive"
                                        title={`${item.alert} met een probleem`}
                                    >
                                        {item.alert}
                                    </SidebarMenuBadge>
                                )}
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </CollapsibleContent>
            </SidebarGroup>
        </Collapsible>
    ));
}
