import type { Meta, StoryObj } from '@storybook/react-vite';
import PasskeyItem from '@/components/PasskeyItem';

const meta = {
    title: 'components/PasskeyItem',
    component: PasskeyItem,
    args: {
        passkey: {
            id: 1,
            name: 'MacBook Pro',
            authenticator: 'iCloud Keychain',
            created_at_diff: '2 dagen geleden',
            last_used_at_diff: '1 uur geleden',
        },
    },
    decorators: [
        (Story) => (
            <div className="max-w-xl overflow-hidden rounded-lg border">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof PasskeyItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NeverUsed: Story = {
    args: {
        passkey: {
            id: 2,
            name: 'YubiKey',
            authenticator: null,
            created_at_diff: '5 minuten geleden',
            last_used_at_diff: null,
        },
    },
};
