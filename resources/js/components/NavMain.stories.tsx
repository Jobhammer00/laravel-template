import type { Meta, StoryObj } from '@storybook/react-vite';
import { LayoutDashboard, Package, Users } from 'lucide-react';
import NavMain from '@/components/NavMain';
import { SidebarProvider } from '@/components/ui/sidebar';

const meta = {
    title: 'components/NavMain',
    component: NavMain,
    parameters: { page: { url: '/users/5/edit' } },
    decorators: [
        (Story) => (
            <SidebarProvider className="min-h-0">
                <div className="w-64">
                    <Story />
                </div>
            </SidebarProvider>
        ),
    ],
    args: {
        groups: [
            {
                title: 'Algemeen',
                items: [
                    {
                        title: 'Dashboard',
                        href: '/dashboard',
                        icon: LayoutDashboard,
                    },
                    { title: 'Gebruikers', href: '/users', icon: Users },
                    {
                        title: 'Producten',
                        href: '/products',
                        icon: Package,
                        alert: 3,
                    },
                ],
            },
        ],
    },
} satisfies Meta<typeof NavMain>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
