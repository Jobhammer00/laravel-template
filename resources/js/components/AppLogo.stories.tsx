import type { Meta, StoryObj } from '@storybook/react-vite';
import AppLogo from '@/components/AppLogo';

const meta = {
    title: 'components/AppLogo',
    component: AppLogo,
    decorators: [
        (Story) => (
            <div className="flex w-60 items-center gap-2.5">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof AppLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
