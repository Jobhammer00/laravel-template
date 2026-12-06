import type { Meta, StoryObj } from '@storybook/react-vite';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import UserMenuContent from '@/components/UserMenuContent';
import type { User } from '@/types';

const meta = {
    title: 'components/UserMenuContent',
    component: UserMenuContent,
    args: {
        user: {
            id: 1,
            name: 'Piet Jansen',
            email: 'piet@example.com',
        } as User,
    },
    render: (args) => (
        <DropdownMenu defaultOpen>
            <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                <UserMenuContent {...args} />
            </DropdownMenuContent>
        </DropdownMenu>
    ),
} satisfies Meta<typeof UserMenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
