import type { Meta, StoryObj } from '@storybook/react-vite';
import FactGrid from '@/components/FactGrid';

const meta = {
    title: 'components/FactGrid',
    component: FactGrid,
    args: {
        facts: [
            { label: 'Plan', value: 'Basis' },
            { label: 'Project', value: 'Webshop' },
            { label: 'Wachttijd', value: '3 dagen' },
            { label: 'Kosten', value: '€ 1.250,00', mono: true },
        ],
    },
} satisfies Meta<typeof FactGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
