import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import DragHandle from '@/components/DragHandle';

const meta = {
    title: 'components/DragHandle',
    component: DragHandle,
    args: { grip: 'step-3', label: 'Stap 3', onStart: fn(), onMove: fn() },
} satisfies Meta<typeof DragHandle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InACard: Story = {
    render: (args) => (
        <div className="flex max-w-sm items-center gap-2.5 rounded-lg border bg-card px-3 py-2.5">
            <DragHandle {...args} />
            <span className="text-sm font-medium">Stap 3: Oplevering</span>
        </div>
    ),
};
