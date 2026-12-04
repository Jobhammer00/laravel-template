import type { Meta, StoryObj } from '@storybook/react-vite';
import Pagination from '@/components/Pagination';

const meta = {
    title: 'components/Pagination',
    component: Pagination,
    args: {
        paginator: {
            data: [],
            current_page: 2,
            last_page: 3,
            from: 1001,
            to: 2000,
            total: 2500,
            prev_page_url: '/users?page=1',
            next_page_url: '/users?page=3',
        },
    },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Middle: Story = {};

export const SinglePage: Story = {
    args: {
        paginator: {
            data: [],
            current_page: 1,
            last_page: 1,
            from: 1,
            to: 3,
            total: 3,
            prev_page_url: null,
            next_page_url: null,
        },
    },
};
