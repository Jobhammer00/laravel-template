import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import DeleteUserDialog from '@/components/users/DeleteUserDialog';

const meta = {
    title: 'components/users/DeleteUserDialog',
    component: DeleteUserDialog,
    args: {
        user: { id: 5, name: 'Jan Jansen' },
        open: true,
        onOpenChange: fn(),
    },
} satisfies Meta<typeof DeleteUserDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
