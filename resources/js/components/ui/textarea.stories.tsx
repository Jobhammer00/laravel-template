import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from '@/components/ui/textarea';

const meta = {
    title: 'ui/Textarea',
    component: Textarea,
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: { placeholder: 'Schrijf een toelichting…' },
};

export const Disabled: Story = {
    args: { defaultValue: 'Niet te wijzigen.', disabled: true },
};
