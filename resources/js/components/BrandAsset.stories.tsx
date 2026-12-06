import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { setAssets } from '@/lib/assets';
import BrandAsset from './BrandAsset';

const dot =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="%23178f6e"/><circle cx="40" cy="40" r="22" fill="white"/></svg>';

const meta = {
    title: 'Route14/BrandAsset',
    component: BrandAsset,
    decorators: [
        (Story) => {
            useEffect(() => setAssets({ 'logo.svg': dot }), []);

            return <Story />;
        },
    ],
} satisfies Meta<typeof BrandAsset>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gevuld: Story = {
    args: { name: 'logo.svg', alt: 'Logo', className: 'size-20 rounded-lg' },
};
export const Ontbrekend: Story = {
    args: {
        name: 'bestaat-niet.jpg',
        className: 'size-20 rounded-lg bg-muted',
    },
};
