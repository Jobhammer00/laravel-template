import type { Meta, StoryObj } from '@storybook/react-vite';
import AppLogoIcon from '@/components/AppLogoIcon';

const meta = {
    title: 'components/AppLogoIcon',
    component: AppLogoIcon,
    args: { className: 'size-10 text-primary' },
} satisfies Meta<typeof AppLogoIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
