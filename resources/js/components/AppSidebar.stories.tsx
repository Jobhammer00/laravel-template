import type { Meta, StoryObj } from '@storybook/react-vite';
import AppSidebar from '@/components/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

const meta = {
    title: 'components/AppSidebar',
    component: AppSidebar,
    parameters: { layout: 'fullscreen' },
    decorators: [
        (Story) => (
            <SidebarProvider>
                <Story />
            </SidebarProvider>
        ),
    ],
} satisfies Meta<typeof AppSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithUserManagement: Story = {
    parameters: {
        page: {
            url: '/users',
            props: {
                auth: {
                    user: {
                        id: 1,
                        name: 'Jane Doe',
                        email: 'jane@example.com',
                    },
                    roleLabel: 'Beheerder',
                    permissions: ['manage_users'],
                },
            },
        },
    },
};
