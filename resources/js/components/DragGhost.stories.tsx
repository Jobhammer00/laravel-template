import type { Meta, StoryObj } from '@storybook/react-vite';
import DragGhost from '@/components/DragGhost';
import DragHandle from '@/components/DragHandle';

const meta = {
    title: 'components/DragGhost',
    component: DragGhost,
    args: {
        ghost: { x: 40, y: 40, width: 320 },
        className: 'rounded-lg px-3 py-2.5',
        children: (
            <>
                <DragHandle grip="step-1" label="Stap 1" />
                <span className="text-sm font-medium">Stap 1: Intake</span>
            </>
        ),
    },
} satisfies Meta<typeof DragGhost>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
