import { getInitials } from '@/hooks/use-initials';

export default function UserAvatar({
    name,
    size = 32,
}: {
    name: string;
    size?: number;
}) {
    return (
        <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-primary-muted leading-none font-extrabold text-primary"
            style={{
                width: `${size}px`,
                height: `${size}px`,
                fontSize: `${Math.round(size * 0.36)}px`,
            }}
        >
            {getInitials(name)}
        </span>
    );
}
