import type { Meta, StoryObj } from '@storybook/react-vite';
import NavUser from '@/components/NavUser';
import { SidebarProvider } from '@/components/ui/sidebar';

const meta = {
    title: 'components/NavUser',
    component: NavUser,
    decorators: [
        (Story) => (
            <SidebarProvider className="min-h-0">
                <div className="w-64 pt-40">
                    <Story />
                </div>
            </SidebarProvider>
        ),
    ],
} satisfies Meta<typeof NavUser>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
