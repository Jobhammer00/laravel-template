import type { Meta, StoryObj } from '@storybook/react-vite';
import Parallax from './Parallax';

const meta = { title: 'Route14/Parallax', component: Parallax } satisfies Meta<
    typeof Parallax
>;
export default meta;
type Story = StoryObj<typeof meta>;

const block = (
    <div className="bg-muted grid h-40 place-items-center rounded-xl">
        Scroll mee
    </div>
);

export const Achterlopend: Story = {
    args: { speed: 0.2, children: block },
    render: (args) => (
        <div className="py-[60vh]">
            <Parallax {...args} />
        </div>
    ),
};
export const Voorlopend: Story = {
    args: { speed: -0.2, children: block },
    render: (args) => (
        <div className="py-[60vh]">
            <Parallax {...args} />
        </div>
    ),
};
