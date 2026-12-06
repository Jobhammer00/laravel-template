import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

const meta = {
    title: 'ui/Card',
    component: Card,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Card className="max-w-sm">
            <CardHeader>
                <CardTitle>Profiel</CardTitle>
                <CardDescription>Je naam en e-mailadres.</CardDescription>
            </CardHeader>
            <CardContent>Jane Doe · jane@example.com</CardContent>
            <CardFooter>
                <Button size="sm">Opslaan</Button>
            </CardFooter>
        </Card>
    ),
};
