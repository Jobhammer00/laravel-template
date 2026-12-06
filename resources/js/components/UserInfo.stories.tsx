import type { Meta, StoryObj } from '@storybook/react-vite';
import UserInfo from '@/components/UserInfo';
import type { User } from '@/types';

const user = { id: 1, name: 'Piet Jansen', email: 'piet@example.com' } as User;

const meta = {
    title: 'components/UserInfo',
    component: UserInfo,
    decorators: [
        (Story) => (
            <div className="flex w-64 items-center gap-2">
                <Story />
            </div>
        ),
    ],
    args: { user, subtitle: 'Beheerder' },
} satisfies Meta<typeof UserInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutSubtitle: Story = { args: { subtitle: undefined } };
