import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AppShell from '@/components/AppShell';
import { useSidebar } from '@/components/ui/sidebar';

const props = vi.hoisted(() => ({ sidebarOpen: false }));

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    usePage: () => ({ props }),
}));

function SidebarState() {
    return <span>{useSidebar().state}</span>;
}

describe('AppShell', () => {
    it('opens the sidebar as the user last left it', () => {
        props.sidebarOpen = false;
        const closed = render(
            <AppShell>
                <SidebarState />
            </AppShell>,
        );
        expect(closed.container.textContent).toBe('collapsed');
        closed.unmount();

        props.sidebarOpen = true;
        const open = render(
            <AppShell>
                <SidebarState />
            </AppShell>,
        );
        expect(open.container.textContent).toBe('expanded');
    });

    it('renders a plain column without sidebar for the header variant', () => {
        const { container } = render(
            <AppShell variant="header">Inhoud</AppShell>,
        );
        const root = container.firstElementChild!;

        expect(
            container.querySelector('[data-slot=sidebar-wrapper]'),
        ).toBeNull();
        expect(root.classList).toContain('flex-col');
        expect(root.textContent).toBe('Inhoud');
    });
});
