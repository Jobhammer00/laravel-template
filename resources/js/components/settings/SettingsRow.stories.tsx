import type { Meta, StoryObj } from '@storybook/react-vite';
import SettingsRow from '@/components/settings/SettingsRow';
import { Button } from '@/components/ui/button';

const meta = {
    title: 'components/settings/SettingsRow',
    component: SettingsRow,
    args: {
        title: 'Thema',
        description: 'Kies hoe het eruitziet.',
        children: (
            <div className="flex gap-2">
                <Button variant="outline">Licht</Button>
                <Button variant="outline">Donker</Button>
            </div>
        ),
    },
} satisfies Meta<typeof SettingsRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutDescription: Story = { args: { description: undefined } };
