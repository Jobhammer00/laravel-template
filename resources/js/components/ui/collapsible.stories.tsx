import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';

const meta = {
    title: 'ui/Collapsible',
    component: Collapsible,
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Collapsible className="w-72 space-y-2">
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Meer details</span>
                <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <ChevronsUpDown />
                    </Button>
                </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="rounded-md border px-3 py-2 text-sm">
                Aangemaakt op 1 januari 2026.
            </CollapsibleContent>
        </Collapsible>
    ),
};
