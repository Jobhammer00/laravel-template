import type { CSSProperties, ReactNode } from 'react';

// A band that runs across the screen without end: logos, services, a slogan. The content goes in twice.
export default function Marquee({
    duration = 30,
    reverse = false,
    pauseOnHover = true,
    gap = '3rem',
    children,
}: {
    /** Seconds for one round. */
    duration?: number;
    reverse?: boolean;
    pauseOnHover?: boolean;
    /** The space between the items, such as 3rem. */
    gap?: string;
    children?: ReactNode;
}) {
    return (
        <div
            className="r14-marquee"
            data-reverse={reverse ? '' : undefined}
            data-pause={pauseOnHover ? '' : undefined}
            style={
                {
                    '--marquee-duration': `${duration}s`,
                    '--marquee-gap': gap,
                } as CSSProperties
            }
        >
            <div className="r14-marquee-track">
                <div className="r14-marquee-group">{children}</div>
                <div className="r14-marquee-group" aria-hidden="true">
                    {children}
                </div>
            </div>
        </div>
    );
}
