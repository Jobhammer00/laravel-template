import { useEffect, useRef } from 'react';
import { reveal } from '@/lib/reveal';
import type { RevealVariant } from '@/lib/reveal';

/** The element shows when it scrolls into view; `delay` in ms, `stagger` reveals the children one after the other. */
export function useReveal<T extends HTMLElement = HTMLElement>(
    variant: RevealVariant = 'up',
    options: { delay?: number; stagger?: boolean } = {},
) {
    const ref = useRef<T>(null);
    const { delay, stagger } = options;
    useEffect(() => {
        if (ref.current) {
            reveal(ref.current, variant, { delay, stagger });
        }
    }, [variant, delay, stagger]);

    return ref;
}
