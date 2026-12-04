import type { LinkComponentBaseProps, Method } from '@inertiajs/core';
import { Link } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    href: LinkComponentBaseProps['href'];
    tabIndex?: number;
    method?: Method;
    as?: ComponentProps<typeof Link>['as'];
    className?: string;
    children?: ReactNode;
};

export default function TextLink({
    href,
    tabIndex,
    method,
    as,
    className,
    children,
}: Props) {
    return (
        <Link
            href={href}
            tabIndex={tabIndex}
            method={method}
            as={as}
            className={cn(
                'text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500',
                className,
            )}
        >
            {children}
        </Link>
    );
}
