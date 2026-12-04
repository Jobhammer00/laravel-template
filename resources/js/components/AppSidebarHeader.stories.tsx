import type { Meta, StoryObj } from '@storybook/react-vite';
import AppSidebarHeader from '@/components/AppSidebarHeader';
import { SidebarProvider } from '@/components/ui/sidebar';

const meta = {
    title: 'components/AppSidebarHeader',
    component: AppSidebarHeader,
    parameters: { layout: 'fullscreen' },
    decorators: [
        (Story) => (
            <SidebarProvider className="min-h-0">
                <div className="w-full">
                    <Story />
                </div>
            </SidebarProvider>
        ),
    ],
} satisfies Meta<typeof AppSidebarHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TopLevel: Story = {
    args: { breadcrumbs: [{ title: 'Producten', href: '/products' }] },
};

export const WithBackLink: Story = {
    args: {
        breadcrumbs: [
            { title: 'Producten', href: '/products' },
            { title: 'Rolluik', href: '/products/1' },
            { title: 'Bewerken', href: '/products/1/edit' },
        ],
    },
};
