import type { Meta, StoryObj } from '@storybook/react-vite';
import Heading from '@/components/Heading';

const meta = {
    title: 'components/Heading',
    component: Heading,
    args: { title: 'Profiel', description: 'Naam en e-mailadres' },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = {
    args: { variant: 'small', description: undefined },
};
