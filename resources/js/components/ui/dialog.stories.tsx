import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

const meta = {
    title: 'ui/Dialog',
    component: Dialog,
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">Naam wijzigen</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Naam wijzigen</DialogTitle>
                    <DialogDescription>
                        De nieuwe naam is direct zichtbaar voor iedereen.
                    </DialogDescription>
                </DialogHeader>
                <Input defaultValue="Jane Doe" />
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Annuleren</Button>
                    </DialogClose>
                    <Button>Opslaan</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};
