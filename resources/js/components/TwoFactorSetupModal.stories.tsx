import type { Meta, StoryObj } from '@storybook/react-vite';
import TwoFactorSetupModal from '@/components/TwoFactorSetupModal';

const qrCodeSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21"><path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0zM9 9h3v3H9z"/></svg>';

const meta = {
    title: 'components/TwoFactorSetupModal',
    component: TwoFactorSetupModal,
    args: {
        isOpen: true,
        onIsOpenChange: () => {},
        requiresConfirmation: true,
        twoFactorEnabled: false,
        qrCodeSvg,
        manualSetupKey: 'JBSWY3DPEHPK3PXP',
        clearSetupData: () => {},
        fetchSetupData: async () => {},
        errors: [],
    },
} satisfies Meta<typeof TwoFactorSetupModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Setup: Story = {};

export const Loading: Story = {
    args: { qrCodeSvg: null, manualSetupKey: null },
};

export const Enabled: Story = { args: { twoFactorEnabled: true } };

export const FailedToLoad: Story = {
    args: { errors: ['Failed to fetch QR code'] },
};
