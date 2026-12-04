import type { Meta, StoryObj } from '@storybook/react-vite';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const meta = {
    title: 'ui/Select',
    component: Select,
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Select>
            <SelectTrigger className="w-56">
                <SelectValue placeholder="Kies een rol" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="admin">Beheerder</SelectItem>
                <SelectItem value="employee">Medewerker</SelectItem>
                <SelectItem value="viewer">Alleen lezen</SelectItem>
            </SelectContent>
        </Select>
    ),
};
