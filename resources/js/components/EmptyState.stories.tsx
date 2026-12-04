import type { Meta, StoryObj } from '@storybook/react-vite';
import { Package, Plus } from 'lucide-react';
import EmptyState from '@/components/EmptyState';
import { Button } from '@/components/ui/button';

const meta = {
    title: 'components/EmptyState',
    component: EmptyState,
    args: { icon: Package, children: 'Nog geen producten toegevoegd.' },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAction: Story = {
    args: {
        actions: (
            <Button size="sm">
                <Plus /> Nieuw product
            </Button>
        ),
    },
};

export const WithoutIcon: Story = { args: { icon: undefined } };
