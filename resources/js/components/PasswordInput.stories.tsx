import type { Meta, StoryObj } from '@storybook/react-vite';
import PasswordInput from '@/components/PasswordInput';

const meta = {
    title: 'components/PasswordInput',
    component: PasswordInput,
    args: { name: 'password', placeholder: 'Wachtwoord' },
    decorators: [
        (Story) => (
            <div className="max-w-xs">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: 'geheim123' } };

export const Invalid: Story = { args: { 'aria-invalid': true } };
