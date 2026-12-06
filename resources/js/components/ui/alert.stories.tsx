import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlert, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const meta = {
    title: 'ui/Alert',
    component: Alert,
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Alert>
            <Info />
            <AlertTitle>Let op</AlertTitle>
            <AlertDescription>
                De gegevens worden elke nacht opnieuw opgehaald.
            </AlertDescription>
        </Alert>
    ),
};

export const Destructive: Story = {
    render: () => (
        <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Opslaan mislukt</AlertTitle>
            <AlertDescription>Controleer de velden en probeer het opnieuw.</AlertDescription>
        </Alert>
    ),
};
