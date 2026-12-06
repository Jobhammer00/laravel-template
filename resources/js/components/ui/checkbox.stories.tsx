import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const meta = {
    title: 'ui/Checkbox',
    component: Checkbox,
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: (args) => (
        <Label className="flex items-center gap-2">
            <Checkbox {...args} />
            Account is actief
        </Label>
    ),
};

export const Checked: Story = { ...Default, args: { defaultChecked: true } };

export const Disabled: Story = { ...Default, args: { disabled: true } };
