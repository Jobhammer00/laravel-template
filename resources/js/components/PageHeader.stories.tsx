import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';

const meta = {
    title: 'components/PageHeader',
    component: PageHeader,
    args: { title: 'Producten' },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithActions: Story = {
    args: {
        children: (
            <Button>
                <Plus /> Nieuw product
            </Button>
        ),
    },
};
