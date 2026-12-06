import type { Meta, StoryObj } from '@storybook/react-vite';
import PasskeyRegister from '@/components/PasskeyRegister';

// Registering itself needs the server; the story shows the button and form.
const meta = {
    title: 'components/PasskeyRegister',
    component: PasskeyRegister,
} satisfies Meta<typeof PasskeyRegister>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
