// Stand-in for @inertiajs/react inside Storybook: everything is the real
// package, except usePage, which returns the page of the current story.
import type { Page } from '@inertiajs/core';

export * from 'inertia-actual';

let current: Partial<Page> = {};

export function setStoryPage(page: Partial<Page>): void {
    current = page;
}

export function usePage() {
    return current as Page;
}
