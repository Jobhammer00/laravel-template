import type { Meta, StoryObj } from '@storybook/react-vite';
import Marquee from './Marquee';

const meta = { title: 'Route14/Marquee', component: Marquee } satisfies Meta<
    typeof Marquee
>;
export default meta;
type Story = StoryObj<typeof meta>;

const items = [
    'Maatwerksoftware',
    'Laravel',
    'Koppelingen',
    'Portalen',
    'Automatisering',
].map((t) => (
    <span key={t} className="text-lg font-medium whitespace-nowrap">
        {t}
    </span>
));

export const Standaard: Story = { args: { children: items } };
export const Omgekeerd: Story = {
    args: { reverse: true, duration: 20, children: items },
};
export const ZonderPauze: Story = {
    args: { pauseOnHover: false, gap: '1.5rem', children: items },
};
