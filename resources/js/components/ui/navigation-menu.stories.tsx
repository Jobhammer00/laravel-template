import type { Meta, StoryObj } from '@storybook/react-vite';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';

const meta = {
    title: 'ui/NavigationMenu',
    component: NavigationMenu,
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                {['Dashboard', 'Gebruikers', 'Instellingen'].map((item) => (
                    <NavigationMenuItem key={item}>
                        <NavigationMenuLink
                            href="#"
                            className={navigationMenuTriggerStyle()}
                        >
                            {item}
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    ),
};
