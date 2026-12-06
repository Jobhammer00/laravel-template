import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** Renders its children in the page header's action slot (AppSidebarHeader). */
export default function PageActions({ children }: { children?: ReactNode }) {
    // The target exists only once the layout has mounted, so look it up after render.
    const [target, setTarget] = useState<HTMLElement | null>(null);

    useEffect(() => setTarget(document.getElementById('page-actions')), []);

    return target ? createPortal(children, target) : null;
}
