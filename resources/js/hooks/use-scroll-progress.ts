import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { measureScrollProgress } from '@/lib/reveal';

/** How far the element has scrolled through the screen, 0 to 1; without an element, how far the page has scrolled. */
export function useScrollProgress(target?: RefObject<HTMLElement | null>) {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        let frame = 0;
        const measure = () => {
            frame = 0;
            setProgress(
                measureScrollProgress(target ? target.current : undefined),
            );
        };
        const schedule = () => (frame ||= requestAnimationFrame(measure));
        measure();
        addEventListener('scroll', schedule, { passive: true });
        addEventListener('resize', schedule);

        return () => {
            removeEventListener('scroll', schedule);
            removeEventListener('resize', schedule);
            cancelAnimationFrame(frame);
        };
    }, [target]);

    return progress;
}
