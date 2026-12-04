import { Link, router } from '@inertiajs/react';
import { LogOut, Settings } from 'lucide-react';
import {
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import UserInfo from '@/components/UserInfo';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import type { User } from '@/types';

export default function UserMenuContent({ user }: { user: User }) {
    const handleLogout = () => {
        router.flushAll();
    };

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <UserInfo user={user} subtitle={user.email} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem
                    asChild
                    className="focus:bg-muted focus:text-foreground"
                >
                    <Link
                        className="block w-full cursor-pointer"
                        href={edit()}
                        prefetch
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        Instellingen
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
                asChild
                className="text-destructive focus:bg-muted focus:text-destructive"
            >
                <Link
                    className="block w-full cursor-pointer"
                    href={logout()}
                    onClick={handleLogout}
                    as="button"
                    data-test="logout-button"
                >
                    <LogOut className="mr-2 h-4 w-4 text-destructive" />
                    Uitloggen
                </Link>
            </DropdownMenuItem>
        </>
    );
}
