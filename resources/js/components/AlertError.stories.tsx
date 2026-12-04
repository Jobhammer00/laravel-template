import type { Meta, StoryObj } from '@storybook/react-vite';
import AlertError from '@/components/AlertError';

const meta = {
    title: 'components/AlertError',
    component: AlertError,
    args: { errors: ['Mislukt', 'Te laat'] },
} satisfies Meta<typeof AlertError>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTitle: Story = { args: { title: 'Opslaan mislukt' } };
