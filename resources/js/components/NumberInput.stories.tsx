import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import NumberInput from '@/components/NumberInput';

function Field({
    decimals,
    initial,
}: {
    decimals: number;
    initial: number | null;
}) {
    const [value, setValue] = useState(initial);

    return (
        <div className="grid max-w-xs gap-2">
            <NumberInput
                decimals={decimals}
                value={value}
                onChange={setValue}
                placeholder="0"
            />
            <span className="text-xs text-muted-foreground">
                Waarde: {String(value)}
            </span>
        </div>
    );
}

const meta = {
    title: 'components/NumberInput',
    component: Field,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Decimal: Story = { args: { decimals: 2, initial: 12.5 } };

/** Typing a comma shows why it is refused. */
export const WholeNumber: Story = { args: { decimals: 0, initial: 12 } };

export const Empty: Story = { args: { decimals: 2, initial: null } };
