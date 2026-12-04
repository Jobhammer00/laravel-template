import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import SearchField from '@/components/SearchField';

function Field({ count, size }: { count?: string; size?: 'sm' | 'default' }) {
    const [value, setValue] = useState('');

    return (
        <div className="flex max-w-sm">
            <SearchField
                placeholder="Zoek product"
                count={count}
                size={size}
                value={value}
                onChange={setValue}
            />
        </div>
    );
}

const meta = {
    title: 'components/SearchField',
    component: Field,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCount: Story = { args: { count: '12 producten' } };

export const Small: Story = { args: { size: 'sm' } };
