import { createElement } from 'react';
import { useReveal } from '@/hooks/use-reveal';
import type { RevealVariant } from '@/lib/reveal';

// A headline that comes in word by word or letter by letter when it scrolls into view.
export default function SplitText({
    text,
    by = 'word',
    variant = 'up',
    tag = 'span',
}: {
    text: string;
    by?: 'word' | 'char';
    variant?: RevealVariant;
    /** The tag, such as h1 or p. */
    tag?: string;
}) {
    const ref = useReveal<HTMLSpanElement>(variant, { stagger: true });
    const parts = by === 'word' ? text.split(/\s+/) : Array.from(text);

    return createElement(
        tag,
        { 'aria-label': text },
        <span ref={ref} aria-hidden="true">
            {parts.map((part, i) => (
                <span
                    key={i}
                    style={{ display: 'inline-block', whiteSpace: 'pre' }}
                >
                    {part}
                    {by === 'word' && i < parts.length - 1 ? ' ' : ''}
                </span>
            ))}
        </span>,
    );
}
