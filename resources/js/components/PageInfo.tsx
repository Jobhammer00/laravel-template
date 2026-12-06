import { Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

export default function PageInfo({
    label,
    children,
}: {
    label: string;
    children?: ReactNode;
}) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={label}
                    title={label}
                >
                    <Info />
                </Button>
            </PopoverTrigger>
            <PopoverContent
                align="end"
                className="flex w-[min(380px,calc(100vw-32px))] flex-col gap-2 text-[13px] leading-5 text-pretty"
            >
                {children}
            </PopoverContent>
        </Popover>
    );
}
