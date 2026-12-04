import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const meta = {
    title: 'ui/Label',
    component: Label,
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="grid max-w-sm gap-1.5">
            <Label htmlFor="name">Naam</Label>
            <Input id="name" placeholder="Voor- en achternaam" />
        </div>
    ),
};
