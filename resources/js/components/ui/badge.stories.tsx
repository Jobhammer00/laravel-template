import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/ui/badge';

const meta = {
    title: 'ui/Badge',
    component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Actief' } };

export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge>Actief</Badge>
            <Badge variant="secondary">Concept</Badge>
            <Badge variant="outline">Wijkt af</Badge>
            <Badge variant="destructive">Inactief</Badge>
        </div>
    ),
};
