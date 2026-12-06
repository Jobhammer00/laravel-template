import type { Meta, StoryObj } from '@storybook/react-vite';
import PageActions from '@/components/PageActions';
import { Button } from '@/components/ui/button';

const meta = {
    title: 'components/PageActions',
    component: PageActions,
    args: { children: <Button>Opslaan</Button> },
    render: (args) => (
        <>
            <div
                id="page-actions"
                className="flex justify-end gap-2 border-b p-2"
            />
            <PageActions {...args} />
            <p className="p-2 text-sm text-muted-foreground">
                De knop staat in de kop, niet hier.
            </p>
        </>
    ),
} satisfies Meta<typeof PageActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
