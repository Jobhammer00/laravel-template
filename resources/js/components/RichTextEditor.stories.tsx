import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import RichTextEditor from '@/components/RichTextEditor';

function Editor({ initial }: { initial: string | null }) {
    const [value, setValue] = useState(initial);

    return (
        <div className="grid max-w-lg gap-2">
            <RichTextEditor
                id="intro"
                label="Introductie"
                value={value}
                onChange={setValue}
            />
            <code className="text-xs text-muted-foreground">
                {String(value)}
            </code>
        </div>
    );
}

const meta = {
    title: 'components/RichTextEditor',
    component: Editor,
} satisfies Meta<typeof Editor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { initial: null } };

export const WithText: Story = {
    args: {
        initial:
            '<h3>Welkom</h3><p>Een korte <strong>introductie</strong>.</p><ul><li><p>Punt één</p></li><li><p>Punt twee</p></li></ul>',
    },
};
