import type { Meta, StoryObj } from '@storybook/react-vite';
import StatusBadge from '@/components/users/StatusBadge';

const meta = {
    title: 'components/users/StatusBadge',
    component: StatusBadge,
    args: { active: true },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {};

export const Inactive: Story = { args: { active: false } };
