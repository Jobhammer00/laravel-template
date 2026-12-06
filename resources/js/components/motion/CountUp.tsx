import { useEffect, useRef, useState } from 'react';
import { prefersLessMotion } from '@/lib/reveal';

// A number that counts up to its value when it scrolls into view, in Dutch notation.
export default function CountUp({
    to,
    from = 0,
    duration = 1600,
    decimals = 0,
    prefix = '',
    suffix = '',
}: {
    to: number;
    from?: number;
    /** In milliseconds. */
    duration?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
}) {
    const el = useRef<HTMLSpanElement>(null);
    const [value, setValue] = useState(from);

    useEffect(() => {
        if (prefersLessMotion() || !el.current) {
            setValue(to);

            return;
        }
        let frame = 0;
        const run = () => {
            const start = performance.now();
            const step = (now: number) => {
                const t = Math.min(1, (now - start) / duration);
                setValue(from + (to - from) * (1 - (1 - t) ** 3));
                frame = t < 1 ? requestAnimationFrame(step) : 0;
            };
            frame = requestAnimationFrame(step);
        };
        const observer = new IntersectionObserver(([entry]) => {
            if (entry?.isIntersecting) {
                observer.disconnect();
                run();
            }
        });
        observer.observe(el.current);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [to, from, duration]);

    return (
        <span ref={el} style={{ fontVariantNumeric: 'tabular-nums' }}>
            {prefix +
                value.toLocaleString('nl-NL', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals,
                }) +
                suffix}
        </span>
    );
}
