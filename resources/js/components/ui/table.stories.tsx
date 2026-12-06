import type { Meta, StoryObj } from '@storybook/react-vite';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

const meta = {
    title: 'ui/Table',
    component: Table,
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const users = [
    { name: 'Jane Doe', email: 'jane@example.com', role: 'Beheerder' },
    { name: 'Piet Jansen', email: 'piet@example.com', role: 'Medewerker' },
];

export const Default: Story = {
    render: () => (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Gebruiker</TableHead>
                    <TableHead>E-mailadres</TableHead>
                    <TableHead>Rol</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {users.map((user) => (
                    <TableRow key={user.email}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.role}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    ),
};
