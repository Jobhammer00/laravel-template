import type { Meta, StoryObj } from '@storybook/react-vite';
import ManagePasskeys from '@/components/ManagePasskeys';

const meta = {
    title: 'components/ManagePasskeys',
    component: ManagePasskeys,
    args: { canManagePasskeys: true },
    decorators: [
        (Story) => (
            <div className="flex flex-col rounded-xl border bg-card px-6">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ManagePasskeys>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithPasskeys: Story = {
    args: {
        passkeys: [
            {
                id: 1,
                name: 'MacBook Pro',
                authenticator: 'iCloud Keychain',
                created_at_diff: '2 dagen geleden',
                last_used_at_diff: '1 uur geleden',
            },
            {
                id: 2,
                name: 'YubiKey',
                authenticator: null,
                created_at_diff: '3 weken geleden',
                last_used_at_diff: null,
            },
        ],
    },
};
