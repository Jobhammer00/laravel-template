import type { Meta, StoryObj } from '@storybook/react-vite';
import RoleBadge from '@/components/users/RoleBadge';

const meta = {
    title: 'components/users/RoleBadge',
    component: RoleBadge,
    args: { role: 'admin', label: 'Beheerder' },
} satisfies Meta<typeof RoleBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Admin: Story = {};

export const Employee: Story = {
    args: { role: 'employee', label: 'Medewerker' },
};
