// The kit's motion helpers (#280): a screen gets an entrance on scroll, a staggered row or the scroll position in one
// line, instead of sixty of its own. The looks are in resources/css/motion.css ([data-reveal]). B219: the design-system
// export copies this file into the client app as it is, so it stays free of any framework: the React hooks are in
// hooks/use-reveal.ts and hooks/use-scroll-progress.ts.

export type RevealVariant =
    | 'up'
    | 'down'
    | 'left'
    | 'right'
    | 'fade'
    | 'scale'
    | 'blur'
    | 'mask';

let observer: IntersectionObserver | undefined;
function observe(el: Element): void {
    observer ??= new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    (entry.target as HTMLElement).dataset.shown = '';
                    observer?.unobserve(entry.target);
                }
            }
        },
        { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);
}

/**
 * Shows the element when it scrolls into view; a delay (ms) waits that long; `stagger` reveals the children one after
 * the other.
 */
export function reveal(
    el: HTMLElement,
    variant: RevealVariant = 'up',
    { delay = 0, stagger = false }: { delay?: number; stagger?: boolean } = {},
): void {
    const targets = stagger ? ([...el.children] as HTMLElement[]) : [el];
    targets.forEach((target, i) => {
        target.dataset.reveal = variant;
        target.style.setProperty(
            '--reveal-delay',
            `${delay + (stagger ? i * 90 : 0)}ms`,
        );
        observe(target);
    });
}

/**
 * How far an element has scrolled through the screen, from 0 (its top at the bottom of the screen) to 1 (its bottom
 * at the top); without an element, how far the page has scrolled.
 */
export function measureScrollProgress(el?: HTMLElement | null): number {
    const screen = window.innerHeight;
    if (el !== undefined) {
        const box = el?.getBoundingClientRect();

        return box
            ? Math.min(
                  1,
                  Math.max(0, (screen - box.top) / (screen + box.height)),
              )
            : 0;
    }
    const room = document.documentElement.scrollHeight - screen;

    return room > 0 ? Math.min(1, scrollY / room) : 0;
}

/** Whether the person asked their system for less motion. */
export function prefersLessMotion(): boolean {
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
