import type { Meta, StoryObj } from '@storybook/react-vite';
import BrandLogo from '@/components/BrandLogo';

const meta = {
    title: 'components/BrandLogo',
    component: BrandLogo,
} satisfies Meta<typeof BrandLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shows the client's logo from --logo, or the placeholder mark without one. */
export const Default: Story = {};

export const Placeholder: Story = {
    decorators: [
        (Story) => (
            <div
                style={{ '--logo-placeholder': 'flex' } as React.CSSProperties}
            >
                <Story />
            </div>
        ),
    ],
};
