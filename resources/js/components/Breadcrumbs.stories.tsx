import type { Meta, StoryObj } from '@storybook/react-vite';
import Breadcrumbs from '@/components/Breadcrumbs';

const meta = {
    title: 'components/Breadcrumbs',
    component: Breadcrumbs,
    args: {
        breadcrumbs: [
            { title: 'Producten', href: '/products' },
            { title: 'Rolluik', href: '/products/1' },
            { title: 'Bewerken', href: '/products/1/edit' },
        ],
    },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Single: Story = {
    args: { breadcrumbs: [{ title: 'Producten', href: '/products' }] },
};
