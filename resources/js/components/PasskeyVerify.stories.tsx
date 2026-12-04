import type { Meta, StoryObj } from '@storybook/react-vite';
import PasskeyVerify from '@/components/PasskeyVerify';

const meta = {
    title: 'components/PasskeyVerify',
    component: PasskeyVerify,
    decorators: [
        (Story) => (
            <div className="max-w-sm rounded-xl border bg-card p-6">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof PasskeyVerify>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Login: Story = {};

export const ConfirmPassword: Story = {
    args: {
        label: 'Bevestig met passkey',
        loadingLabel: 'Bevestigen…',
        separator: 'Of met je wachtwoord',
    },
};
