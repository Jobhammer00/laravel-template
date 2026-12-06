import type { Meta, StoryObj } from '@storybook/react-vite';
import AppContent from '@/components/AppContent';
import { SidebarProvider } from '@/components/ui/sidebar';

const meta = {
    title: 'components/AppContent',
    component: AppContent,
    parameters: { layout: 'fullscreen' },
    args: { children: <p className="p-6">Pagina-inhoud</p> },
} satisfies Meta<typeof AppContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sidebar: Story = {
    decorators: [
        (Story) => (
            <SidebarProvider>
                <Story />
            </SidebarProvider>
        ),
    ],
};

export const Header: Story = { args: { variant: 'header' } };
