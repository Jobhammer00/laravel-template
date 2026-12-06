import type { Meta, StoryObj } from '@storybook/react-vite';
import SplitText from './SplitText';

const meta = {
    title: 'Route14/SplitText',
    component: SplitText,
} satisfies Meta<typeof SplitText>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PerWoord: Story = {
    args: { text: 'Software die het werk uit handen neemt', tag: 'h1' },
    render: (args) => <SplitText {...args} />,
};
export const PerLetter: Story = {
    args: {
        text: 'Welkom bij Route14',
        by: 'char',
        variant: 'blur',
        tag: 'h1',
    },
};
