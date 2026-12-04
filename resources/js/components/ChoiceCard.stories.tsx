import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import ChoiceCard from '@/components/ChoiceCard';

const meta = {
    title: 'components/ChoiceCard',
    component: ChoiceCard,
    args: {
        name: 'mode',
        title: 'Overschrijven',
        hint: 'De rechten worden gelijk aan de rol.',
        checked: false,
    },
} satisfies Meta<typeof ChoiceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { checked: true } };

function Choice() {
    const [mode, setMode] = useState('overwrite');

    return (
        <div className="grid max-w-md grid-cols-2 gap-2">
            <ChoiceCard
                name="mode"
                title="Overschrijven"
                hint="De rechten worden gelijk aan de rol."
                checked={mode === 'overwrite'}
                onSelect={() => setMode('overwrite')}
            />
            <ChoiceCard
                name="mode"
                title="Aanvullen"
                hint="Afwijkingen blijven staan."
                checked={mode === 'merge'}
                onSelect={() => setMode('merge')}
            />
        </div>
    );
}

export const Group: Story = { render: () => <Choice /> };
