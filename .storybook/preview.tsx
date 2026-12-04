import type { Decorator, Preview } from '@storybook/react-vite';
import { TooltipProvider } from '@/components/ui/tooltip';
import '../resources/css/app.css';
import { setStoryPage } from './inertia';

/** The shared props every page gets from HandleInertiaRequests. */
export const defaultPage = {
    url: '/dashboard',
    component: 'Dashboard',
    props: {
        name: 'Laravel',
        sidebarOpen: true,
        auth: {
            user: {
                id: 1,
                name: 'Jane Doe',
                email: 'jane@example.com',
                email_verified_at: '2026-01-01T00:00:00Z',
                created_at: '2026-01-01T00:00:00Z',
                updated_at: '2026-01-01T00:00:00Z',
            },
            roleLabel: 'Beheerder',
            permissions: [],
        },
        errors: {},
    },
};

const withPage: Decorator = (Story, { parameters }) => {
    const page = parameters.page ?? {};
    setStoryPage({
        ...defaultPage,
        ...page,
        props: { ...defaultPage.props, ...page.props },
    });

    return <Story />;
};

const withTheme: Decorator = (Story, { globals }) => {
    document.documentElement.classList.toggle('dark', globals.theme === 'dark');

    return (
        <TooltipProvider delayDuration={0}>
            <Story />
        </TooltipProvider>
    );
};

const preview: Preview = {
    decorators: [withPage, withTheme],
    globalTypes: {
        theme: {
            description: 'Light or dark',
            toolbar: {
                icon: 'mirror',
                items: ['light', 'dark'],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: { theme: 'light' },
    parameters: {
        layout: 'padded',
    },
};

export default preview;
