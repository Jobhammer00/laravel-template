import { createInertiaApp, router } from '@inertiajs/react';
import type { ComponentType } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/AppLayout';
import AuthLayout from '@/layouts/AuthLayout';
import SettingsLayout from '@/layouts/settings/Layout';
import { initializeFlashToast } from '@/lib/flashToast';
import { initializeSentry } from '@/lib/sentry';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

initializeSentry();

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    // Own resolver instead of the plugin's default: that one globs every .tsx
    // in pages/, so the page tests would end up in the build.
    resolve: (name) => {
        const pages = import.meta.glob<{ default: ComponentType }>([
            './pages/**/*.tsx',
            '!./pages/**/*.test.tsx',
        ]);

        return pages[`./pages/${name}.tsx`]().then((module) => module.default);
    },
    layout: (name) => {
        switch (true) {
            case name === 'Welcome':
            case name === 'ErrorPage':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp: (app) => (
        <TooltipProvider delayDuration={0}>{app}</TooltipProvider>
    ),
    progress: {
        color: '#10a068',
    },
});

// This will set light / dark mode on page load...
initializeTheme();

// This will listen for flash toast data from the server...
initializeFlashToast();

// Back/forward restores props from history; fetch them again so edits show.
// A null state is no Inertia page, so nothing is restored then.
let restoring = false;
window.addEventListener(
    'popstate',
    (event) => (restoring = event.state !== null),
);
router.on('navigate', () => {
    if (restoring) {
        restoring = false;
        router.visit(window.location.href, {
            replace: true,
            preserveScroll: true,
        });
    }
});
