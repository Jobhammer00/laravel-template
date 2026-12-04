import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import DatePicker from '@/components/DatePicker';

function Picker({ initial }: { initial: string }) {
    const [value, setValue] = useState(initial);

    return (
        <div className="max-w-xs">
            <DatePicker id="starts_at" value={value} onChange={setValue} />
        </div>
    );
}

const meta = {
    title: 'components/DatePicker',
    component: Picker,
} satisfies Meta<typeof Picker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { initial: '' } };

export const WithDate: Story = { args: { initial: '2026-11-06' } };
