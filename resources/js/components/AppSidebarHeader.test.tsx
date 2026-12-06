import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AppSidebarHeader from '@/components/AppSidebarHeader';
import { SidebarProvider } from '@/components/ui/sidebar';
import type { BreadcrumbItem } from '@/types';

const header = (breadcrumbs?: BreadcrumbItem[]) =>
    render(
        <SidebarProvider>
            <AppSidebarHeader breadcrumbs={breadcrumbs} />
        </SidebarProvider>,
    ).container.querySelector('header')!;

describe('AppSidebarHeader', () => {
    it('links back to the page one level up', () => {
        const element = header([
            { title: 'Producten', href: '/products' },
            { title: 'Rolluik', href: '/products/1' },
            { title: 'Bewerken', href: '/products/1/edit' },
        ]);

        expect(
            element.querySelector('a[aria-label=Terug]')?.getAttribute('href'),
        ).toBe('/products/1');
        expect(element.textContent).toContain('Bewerken');
    });

    it('has no back link for a top level page', () => {
        const element = header([{ title: 'Producten', href: '/products' }]);

        expect(element.querySelector('[aria-label=Terug]')).toBeNull();
        expect(element.textContent).toContain('Producten');
        expect(element.classList).not.toContain('md:hidden');
    });

    it('hides on desktop without breadcrumbs', () => {
        expect(header().classList).toContain('md:hidden');
    });
});
