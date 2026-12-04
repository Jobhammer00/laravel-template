import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const meta = {
    title: 'ui/Tabs',
    component: Tabs,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Tabs defaultValue="profile" className="max-w-md">
            <TabsList>
                <TabsTrigger value="profile">Profiel</TabsTrigger>
                <TabsTrigger value="security">Beveiliging</TabsTrigger>
            </TabsList>
            <TabsContent value="profile" className="text-sm">
                Je naam en e-mailadres.
            </TabsContent>
            <TabsContent value="security" className="text-sm">
                Wachtwoord, passkeys en tweestapsverificatie.
            </TabsContent>
        </Tabs>
    ),
};
