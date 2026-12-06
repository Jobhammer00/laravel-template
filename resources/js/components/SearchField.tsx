import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
    placeholder: string;
    count?: string;
    size?: 'sm' | 'default';
    value: string;
    onChange: (value: string) => void;
};

export default function SearchField({
    placeholder,
    count,
    size = 'default',
    value,
    onChange,
}: Props) {
    return (
        <label
            className={cn(
                'flex min-w-0 flex-1 items-center gap-2 rounded-md border border-input bg-card px-2.5 shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50',
                size === 'sm' ? 'h-8' : 'h-9',
            )}
        >
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                type="search"
                placeholder={placeholder}
                aria-label={placeholder}
                className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-sm"
            />
            {count && (
                <span className="shrink-0 text-xs font-semibold whitespace-nowrap text-muted-foreground tabular-nums">
                    {count}
                </span>
            )}
        </label>
    );
}
