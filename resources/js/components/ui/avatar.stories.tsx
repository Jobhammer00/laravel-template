import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const meta = {
    title: 'ui/Avatar',
    component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fallback: Story = {
    render: () => (
        <Avatar>
            <AvatarFallback>JD</AvatarFallback>
        </Avatar>
    ),
};

export const WithImage: Story = {
    render: () => (
        <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="Jane Doe" />
            <AvatarFallback>JD</AvatarFallback>
        </Avatar>
    ),
};
