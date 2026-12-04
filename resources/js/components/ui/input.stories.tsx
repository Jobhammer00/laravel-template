import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '@/components/ui/input';

const meta = {
    title: 'ui/Input',
    component: Input,
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: { placeholder: 'naam@example.com', type: 'email' },
};

export const Invalid: Story = {
    args: { defaultValue: 'geen-adres', 'aria-invalid': true },
};

export const Disabled: Story = {
    args: { defaultValue: 'Jane Doe', disabled: true },
};
