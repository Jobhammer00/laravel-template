import UserAvatar from '@/components/UserAvatar';
import type { User } from '@/types';

export default function UserInfo({
    user,
    subtitle,
}: {
    user: User;
    subtitle?: string;
}) {
    return (
        <>
            <UserAvatar name={user.name} />

            <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-[13px] font-bold text-foreground">
                    {user.name}
                </span>
                {subtitle && (
                    <span className="truncate text-[11.5px] font-medium text-muted-foreground">
                        {subtitle}
                    </span>
                )}
            </div>
        </>
    );
}
