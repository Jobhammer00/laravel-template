import type { Meta, StoryObj } from '@storybook/react-vite';
import UserAvatar from '@/components/UserAvatar';

const meta = {
    title: 'components/UserAvatar',
    component: UserAvatar,
    args: { name: 'Piet Jansen' },
} satisfies Meta<typeof UserAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = { args: { size: 64 } };

export const SingleName: Story = { args: { name: 'Piet' } };
