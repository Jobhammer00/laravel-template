import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

const meta = {
    title: 'ui/Sheet',
    component: Sheet,
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline">Bewerken</Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Gebruiker bewerken</SheetTitle>
                    <SheetDescription>Wijzig de naam van de gebruiker.</SheetDescription>
                </SheetHeader>
                <div className="px-4">
                    <Input defaultValue="Jane Doe" />
                </div>
                <SheetFooter>
                    <Button>Opslaan</Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    ),
};
