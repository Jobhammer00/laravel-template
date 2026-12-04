import type { Meta, StoryObj } from '@storybook/react-vite';
import AppHeader from '@/components/AppHeader';

const meta = {
    title: 'components/AppHeader',
    component: AppHeader,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TopLevel: Story = {
    args: { breadcrumbs: [{ title: 'Dashboard', href: '/dashboard' }] },
};

export const WithBreadcrumbs: Story = {
    args: {
        breadcrumbs: [
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Rapport', href: '/dashboard/report' },
        ],
    },
};
