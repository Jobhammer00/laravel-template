import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const meta = {
    title: 'ui/Button',
    component: Button,
    args: { children: 'Opslaan' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
    render: (args) => (
        <div className="flex flex-wrap gap-2">
            <Button {...args} />
            <Button {...args} variant="secondary" />
            <Button {...args} variant="outline" />
            <Button {...args} variant="ghost" />
            <Button {...args} variant="destructive" />
            <Button {...args} variant="link" />
        </div>
    ),
};

export const WithIcon: Story = {
    args: {
        children: (
            <>
                <Plus /> Nieuwe gebruiker
            </>
        ),
    },
};
