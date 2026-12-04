import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { Calendar } from '@/components/ui/calendar';

const meta = {
    title: 'ui/Calendar',
    component: Calendar,
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
    render: () => {
        const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 4));

        return (
            <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                defaultMonth={new Date(2026, 11)}
                className="rounded-md border"
            />
        );
    },
};

export const Range: Story = {
    render: () => {
        const [range, setRange] = useState<DateRange | undefined>({
            from: new Date(2026, 11, 4),
            to: new Date(2026, 11, 10),
        });

        return (
            <Calendar
                mode="range"
                selected={range}
                onSelect={setRange}
                defaultMonth={new Date(2026, 11)}
                className="rounded-md border"
            />
        );
    },
};
