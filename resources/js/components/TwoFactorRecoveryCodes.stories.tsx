import type { Meta, StoryObj } from '@storybook/react-vite';
import TwoFactorRecoveryCodes from '@/components/TwoFactorRecoveryCodes';

const meta = {
    title: 'components/TwoFactorRecoveryCodes',
    component: TwoFactorRecoveryCodes,
    args: {
        recoveryCodesList: [
            'a1b2c-d3e4f',
            'g5h6i-j7k8l',
            'm9n0o-p1q2r',
            's3t4u-v5w6x',
            'y7z8a-b9c0d',
            'e1f2g-h3i4j',
            'k5l6m-n7o8p',
            'q9r0s-t1u2v',
        ],
        fetchRecoveryCodes: async () => {},
        errors: [],
    },
} satisfies Meta<typeof TwoFactorRecoveryCodes>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FailedToLoad: Story = {
    args: {
        recoveryCodesList: [],
        errors: ['Failed to fetch recovery codes'],
    },
};
