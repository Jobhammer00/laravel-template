import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from '@/components/ui/separator';

const meta = {
    title: 'ui/Separator',
    component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
    render: () => (
        <div className="max-w-sm text-sm">
            <p>Gegevens</p>
            <Separator className="my-3" />
            <p>Rechten</p>
        </div>
    ),
};

export const Vertical: Story = {
    render: () => (
        <div className="flex h-5 items-center gap-3 text-sm">
            <span>Profiel</span>
            <Separator orientation="vertical" />
            <span>Beveiliging</span>
        </div>
    ),
};
