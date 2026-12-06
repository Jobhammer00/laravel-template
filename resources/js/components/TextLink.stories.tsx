import type { Meta, StoryObj } from '@storybook/react-vite';
import TextLink from '@/components/TextLink';

const meta = {
    title: 'components/TextLink',
    component: TextLink,
    args: { href: '/login', children: 'inloggen' },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
