import type { Meta, StoryObj } from '@storybook/react-vite';
import CountUp from './CountUp';

const meta = { title: 'Route14/CountUp', component: CountUp } satisfies Meta<
    typeof CountUp
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Aantal: Story = {
    args: { to: 12480 },
    render: (args) => (
        <p className="text-4xl font-semibold">
            <CountUp {...args} />
        </p>
    ),
};
export const Bedrag: Story = {
    args: { to: 1234.5, decimals: 2, prefix: '€ ' },
    render: (args) => (
        <p className="text-4xl font-semibold">
            <CountUp {...args} />
        </p>
    ),
};
export const Percentage: Story = {
    args: { to: 98, suffix: '%', duration: 800 },
    render: (args) => (
        <p className="text-4xl font-semibold">
            <CountUp {...args} />
        </p>
    ),
};
