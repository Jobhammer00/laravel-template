import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { prefersLessMotion } from '@/lib/reveal';

// Its content moves slower (or faster, with a negative speed) than the page as you scroll: a photo behind type.
export default function Parallax({
    speed = 0.2,
    children,
}: {
    /** 0.2 lags a little behind the page; -0.2 runs ahead. */
    speed?: number;
    children?: ReactNode;
}) {
    const el = useRef<HTMLDivElement>(null);
    const progress = useScrollProgress(el);
    const still = prefersLessMotion();

    return (
        <div
            ref={el}
            style={
                still
                    ? {}
                    : {
                          transform: `translate3d(0, ${(
                              (0.5 - progress) *
                              speed *
                              60
                          ).toFixed(2)}vh, 0)`,
                          willChange: 'transform',
                      }
            }
        >
            {children}
        </div>
    );
}
