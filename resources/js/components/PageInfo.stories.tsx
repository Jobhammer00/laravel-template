import type { Meta, StoryObj } from '@storybook/react-vite';
import PageInfo from '@/components/PageInfo';

const meta = {
    title: 'components/PageInfo',
    component: PageInfo,
    args: {
        label: 'Uitleg over acties',
        children: (
            <p>Een actie geeft korting op de producten die erin staan.</p>
        ),
    },
    decorators: [
        (Story) => (
            <div className="flex justify-end">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof PageInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
