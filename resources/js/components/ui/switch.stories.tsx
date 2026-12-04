import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

const meta = {
    title: 'ui/Switch',
    component: Switch,
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: (args) => (
        <Label className="flex items-center gap-2">
            <Switch {...args} />
            Meldingen per e-mail
        </Label>
    ),
};

export const On: Story = { ...Default, args: { defaultChecked: true } };
