import type { Meta, StoryObj } from '@storybook/react-vite';
import InputError from '@/components/InputError';

const meta = {
    title: 'components/InputError',
    component: InputError,
    args: { message: 'Vul een geldig e-mailadres in.' },
} satisfies Meta<typeof InputError>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { message: undefined } };
