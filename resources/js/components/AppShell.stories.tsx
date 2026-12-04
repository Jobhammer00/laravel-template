import type { Meta, StoryObj } from '@storybook/react-vite';
import AppShell from '@/components/AppShell';

const meta = {
    title: 'components/AppShell',
    component: AppShell,
    parameters: { layout: 'fullscreen' },
    args: { children: <p className="p-6">Pagina-inhoud</p> },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sidebar: Story = {};

export const Header: Story = { args: { variant: 'header' } };
