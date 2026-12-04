import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ColorPicker } from '@/components/ui/color-picker';

function Picker({ initial }: { initial: string }) {
    const [value, setValue] = useState(initial);

    return (
        <div className="flex items-center gap-3">
            <ColorPicker label="Kleur van Antraciet" value={value} onChange={setValue} />
            <code className="text-sm">{value}</code>
        </div>
    );
}

const meta = {
    title: 'ui/ColorPicker',
    component: Picker,
    args: { initial: '#383E42' },
} satisfies Meta<typeof Picker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
