import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import ConfirmDeleteDialog from '@/components/ConfirmDeleteDialog';

const meta = {
    title: 'components/ConfirmDeleteDialog',
    component: ConfirmDeleteDialog,
    args: {
        title: 'Variabele verwijderen?',
        open: true,
        onOpenChange: fn(),
        onConfirm: fn(),
        children: <p>Dit kan niet ongedaan worden gemaakt.</p>,
    },
} satisfies Meta<typeof ConfirmDeleteDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OtherAction: Story = {
    args: {
        title: 'Wijzigingen weggooien?',
        confirmLabel: 'Weggooien',
        confirmVariant: 'default',
        children: (
            <p>Je hebt wijzigingen gemaakt die nog niet zijn opgeslagen.</p>
        ),
    },
};

export const Disabled: Story = { args: { disabled: true } };
