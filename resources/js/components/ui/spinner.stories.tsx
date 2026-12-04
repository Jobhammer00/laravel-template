import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

const meta = {
    title: 'ui/Spinner',
    component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InButton: Story = {
    render: () => (
        <Button disabled>
            <Spinner /> Opslaan…
        </Button>
    ),
};
