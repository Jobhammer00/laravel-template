import type { Meta, StoryObj } from '@storybook/react-vite';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';

const meta = {
    title: 'ui/Toaster',
    component: Toaster,
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: (args) => (
        <div className="flex flex-wrap gap-2">
            <Toaster {...args} />
            <Button onClick={() => toast.success('Gebruiker opgeslagen.')}>
                Gelukt
            </Button>
            <Button variant="outline" onClick={() => toast.info('Er staat een update klaar.')}>
                Info
            </Button>
            <Button variant="outline" onClick={() => toast.warning('Je sessie verloopt bijna.')}>
                Waarschuwing
            </Button>
            <Button variant="destructive" onClick={() => toast.error('Opslaan mislukt.')}>
                Fout
            </Button>
        </div>
    ),
};
