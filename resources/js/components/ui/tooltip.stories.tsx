import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';

const meta = {
    title: 'ui/Tooltip',
    component: Tooltip,
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="outline">Hover mij</Button>
            </TooltipTrigger>
            <TooltipContent>Wijkt af van de standaardrechten van de rol</TooltipContent>
        </Tooltip>
    ),
};
