import type { Meta, StoryObj } from '@storybook/react-vite';
import ManageTwoFactor from '@/components/ManageTwoFactor';

// Turning two-factor on or off and loading codes needs the server; without
// one the recovery codes show their error state.
const meta = {
    title: 'components/ManageTwoFactor',
    component: ManageTwoFactor,
    args: { canManageTwoFactor: true, requiresConfirmation: true },
    decorators: [
        (Story) => (
            <div className="flex flex-col rounded-xl border bg-card px-6">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ManageTwoFactor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};

export const On: Story = { args: { twoFactorEnabled: true } };
