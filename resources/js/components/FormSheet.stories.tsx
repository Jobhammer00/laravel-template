import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import FormSheet from '@/components/FormSheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function Sheet({ dirty, processing }: { dirty: boolean; processing: boolean }) {
    const [open, setOpen] = useState(true);

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}>
                Openen
            </button>
            <FormSheet
                title="Variabele bewerken"
                description="Pas de variabele aan"
                dirty={dirty}
                processing={processing}
                open={open}
                onOpenChange={setOpen}
                onSubmit={() => setOpen(false)}
            >
                <div className="grid gap-2">
                    <Label htmlFor="name">Naam</Label>
                    <Input id="name" defaultValue="Uurtarief" />
                </div>
            </FormSheet>
        </>
    );
}

const meta = {
    title: 'components/FormSheet',
    component: Sheet,
    args: { dirty: false, processing: false },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Closing asks first. */
export const Dirty: Story = { args: { dirty: true } };

export const Processing: Story = { args: { processing: true } };
