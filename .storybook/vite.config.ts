import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { lang } from '../resources/js/lib/lang-plugin';

const path = (relative: string) =>
    fileURLToPath(new URL(relative, import.meta.url));

// Storybook builds with this config instead of vite.config.ts: the Laravel
// and Wayfinder plugins want a backend, stories need none. Run
// `php artisan wayfinder:generate --with-form` (or `npm run build`) once so
// the route helpers exist.
export default defineConfig({
    plugins: [react(), tailwindcss(), lang()],
    resolve: {
        alias: [
            // Stories render without a server: usePage returns the page a
            // story sets through `parameters.page` (see preview.tsx).
            { find: /^@inertiajs\/react$/, replacement: path('./inertia.tsx') },
            {
                find: /^inertia-actual$/,
                replacement: path(
                    '../node_modules/@inertiajs/react/dist/index.js',
                ),
            },
            { find: '@', replacement: path('../resources/js') },
        ],
    },
});
